"use client";

import { useEffect, useRef, useState } from "react";
import SoundButton from "./SoundButton";
import { armAudioUnlock, whenAudio } from "@/lib/audio";

/** Three glassine tea bags filled with glass beads (flowers, leaves, stars, crystals).
 *  The beads drop into place once; after that nothing moves until a bag is clicked,
 *  which swings it and shakes the beads around. */

type Kind = "round" | "frost" | "flower" | "leaf" | "star" | "bicone" | "pearl";
type Bead = { x: number; y: number; vx: number; vy: number; r: number; a: number; va: number; kind: Kind; c: string; c2: string };
type Bag = { name: string; px: number; len: number; th: number; om: number; beads: Bead[]; awake: number; left: number };

const BW = 150;
const BH = 200;
const CH = 26; // cut corners at the top
const M = 7;

const SETS: { name: string; palette: [string, string][]; mix: Kind[] }[] = [
  {
    name: "Green tea",
    palette: [["#6f9a46", "#b9d68a"], ["#3f7a4e", "#8cc49b"], ["#9cc96d", "#e1f0c4"], ["#2f6b3d", "#6fae7f"], ["#f4f6ef", "#ffffff"], ["#cfe6d2", "#ffffff"]],
    mix: ["round", "round", "frost", "leaf", "leaf", "leaf", "flower", "star", "bicone", "pearl"],
  },
  {
    name: "Cotton candy",
    palette: [["#f2a7c3", "#ffe1ec"], ["#9cc3ee", "#e3f0ff"], ["#f7d9e6", "#ffffff"], ["#c9a08f", "#f3dcd2"], ["#eef1f6", "#ffffff"], ["#b9d3f4", "#ffffff"]],
    mix: ["round", "frost", "flower", "flower", "flower", "star", "star", "bicone", "pearl", "pearl"],
  },
  {
    name: "Cherry tomato",
    palette: [["#d8261f", "#ff8a7a"], ["#b5d43a", "#e9f7a6"], ["#7f9f78", "#c8dcc2"], ["#1f8a43", "#7fd39a"], ["#f3f3ee", "#ffffff"], ["#e23a2f", "#ffb0a6"]],
    mix: ["round", "round", "round", "frost", "leaf", "leaf", "bicone", "bicone", "star", "pearl"],
  },
];

// inside of the bag: a rectangle with the two top corners cut off (inward normals)
const s2 = Math.SQRT1_2;
const WALLS = [
  { nx: 1, ny: 0, c: -BW / 2 + M },
  { nx: -1, ny: 0, c: -BW / 2 + M },
  { nx: 0, ny: -1, c: -BH + M },
  { nx: 0, ny: 1, c: M + 8 },
  { nx: s2, ny: s2, c: (-BW / 2 + CH) * s2 + M },
  { nx: -s2, ny: s2, c: (-BW / 2 + CH) * s2 + M },
];
const inBag = (x: number, y: number, pad = 0) =>
  x > -BW / 2 - pad && x < BW / 2 + pad && y > -pad && y < BH + pad;

function makeBeads(set: (typeof SETS)[number]): Bead[] {
  const out: Bead[] = [];
  for (let i = 0; i < 78; i++) {
    const kind = set.mix[(Math.random() * set.mix.length) | 0];
    const [c, c2] = kind === "pearl" ? ["#f1efe8", "#ffffff"] : kind === "bicone" ? ["#dfe7ec", "#ffffff"] : set.palette[(Math.random() * set.palette.length) | 0];
    const r = kind === "pearl" ? 5 : kind === "star" ? 7.5 : kind === "bicone" ? 8 : kind === "flower" ? 12 : kind === "leaf" ? 11 : 6.5 + Math.random() * 4.5;
    out.push({
      x: (Math.random() - 0.5) * (BW - 30),
      y: 26 + Math.random() * 140,
      vx: (Math.random() - 0.5) * 40,
      vy: 0,
      r,
      a: Math.random() * Math.PI * 2,
      va: 0,
      kind,
      c,
      c2,
    });
  }
  return out;
}

function drawBead(ctx: CanvasRenderingContext2D, b: Bead) {
  // flat shapes with one small highlight, to match the minimal guitar
  ctx.save();
  ctx.translate(b.x, b.y);
  ctx.rotate(b.a);
  const r = b.r;
  ctx.fillStyle = b.c;
  ctx.globalAlpha = b.kind === "frost" || b.kind === "bicone" ? 0.8 : 1;
  ctx.beginPath();
  if (b.kind === "flower") {
    for (let i = 0; i < 5; i++) {
      const a = (i * Math.PI * 2) / 5;
      ctx.moveTo(Math.cos(a) * r * 0.55, Math.sin(a) * r * 0.55);
      ctx.arc(Math.cos(a) * r * 0.55, Math.sin(a) * r * 0.55, r * 0.45, 0, Math.PI * 2);
    }
  } else if (b.kind === "leaf") {
    ctx.moveTo(0, -r * 1.1);
    ctx.quadraticCurveTo(r * 0.8, 0, 0, r * 1.1);
    ctx.quadraticCurveTo(-r * 0.8, 0, 0, -r * 1.1);
  } else if (b.kind === "star") {
    for (let i = 0; i < 10; i++) {
      const rr = i % 2 ? r * 0.48 : r;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
    }
    ctx.closePath();
  } else if (b.kind === "bicone") {
    ctx.moveTo(0, -r * 1.15);
    ctx.lineTo(r * 0.8, 0);
    ctx.lineTo(0, r * 1.15);
    ctx.lineTo(-r * 0.8, 0);
    ctx.closePath();
  } else {
    ctx.arc(0, 0, r, 0, Math.PI * 2);
  }
  ctx.fill();
  if (b.kind === "flower") {
    ctx.fillStyle = "#fffdf6";
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.22, 0, Math.PI * 2);
    ctx.fill();
  } else if (b.kind !== "star") {
    ctx.globalAlpha = 0.7;
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.arc(-r * 0.32, -r * 0.34, r * 0.18, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export default function TeaBags() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [sound, setSound] = useState(true);
  const soundRef = useRef(true);
  soundRef.current = sound;

  useEffect(() => {
    const c = canvas.current!;
    const ctx = c.getContext("2d")!;
    const bags: Bag[] = SETS.map((set, i) => ({
      name: set.name,
      px: (i + 0.5) / SETS.length,
      len: [44, 70, 54][i],
      th: 0,
      om: 0,
      beads: makeBeads(set),
      awake: 1,
      left: 2.2,
    }));
    let W = 0;
    let H = 0;
    let scale = 1;
    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      W = c.clientWidth;
      H = c.clientHeight;
      c.width = W * dpr;
      c.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      scale = Math.max(0.62, Math.min(1.08, W / 640));
      draw();
    };

    const toLocal = (b: Bag, x: number, y: number) => {
      const dx = (x - b.px * W) / scale;
      const dy = y / scale;
      const cs = Math.cos(-b.th);
      const sn = Math.sin(-b.th);
      return { x: dx * cs - dy * sn, y: dx * sn + dy * cs - b.len };
    };
    const hit = (x: number, y: number) => bags.find((b) => {
      const p = toLocal(b, x, y);
      return inBag(p.x, p.y, 6);
    });

    // a few glassy notes, like a wind chime
    const disarm = armAudioUnlock();
    // each bag rings in its own register
    const SCALES = [
      [880, 987.8, 1174.7, 1318.5, 1480],
      [1318.5, 1568, 1760, 2093, 2349.3],
      [2093, 2349.3, 2637, 3136, 3520],
    ];
    const chime = (bag: number) => {
      if (!soundRef.current) return;
      whenAudio((ac) => ring(ac, bag));
    };
    const ring = (ac: AudioContext, bag: number) => {
      const scale = SCALES[bag];
      const n = 3 + ((Math.random() * 3) | 0);
      for (let k = 0; k < n; k++) {
        const t0 = ac.currentTime + k * (0.05 + Math.random() * 0.09);
        const f = scale[(Math.random() * scale.length) | 0];
        for (const [ratio, amp, decay] of [[1, 0.08, 1.4], [2.76, 0.03, 0.6], [5.4, 0.015, 0.3]]) {
          const o = ac.createOscillator();
          const g = ac.createGain();
          o.type = "sine";
          o.frequency.value = f * ratio;
          g.gain.setValueAtTime(0, t0);
          g.gain.linearRampToValueAtTime(amp, t0 + 0.004);
          g.gain.exponentialRampToValueAtTime(0.0001, t0 + decay);
          o.connect(g).connect(ac.destination);
          o.start(t0);
          o.stop(t0 + decay + 0.05);
        }
      }
    };

    const onDown = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const b = hit(x, y);
      if (!b) return;
      const p = toLocal(b, x, y);
      b.om += (p.x < 0 ? 1 : -1) * (0.45 + Math.random() * 0.25);
      for (const d of b.beads) {
        d.vx += (Math.random() - 0.5) * 520;
        d.vy -= 260 + Math.random() * 460;
        d.va += (Math.random() - 0.5) * 9;
      }
      chime(bags.indexOf(b));
      b.awake = 1;
      b.left = 2.8;
      wake();
    };
    const onMove = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      c.style.cursor = hit(e.clientX - r.left, e.clientY - r.top) ? "pointer" : "default";
    };
    c.addEventListener("pointerdown", onDown);
    c.addEventListener("pointermove", onMove);

    const step = (b: Bag, dt: number) => {
      const k = 9.81 / (b.len / 100 + 0.9);
      b.om += (-k * Math.sin(b.th) - 1.1 * b.om) * dt;
      b.th += b.om * dt;
      const g = 700;
      const gx = Math.sin(b.th) * g;
      const gy = Math.cos(b.th) * g;
      const L = b.beads;
      let energy = Math.abs(b.om) * 50 + Math.abs(b.th) * 50;
      for (const d of L) {
        // lively right after a click, then heavier damping so the fall is soft
        const damp = b.left > 2.1 ? 0.99 : b.left > 1.4 ? 0.96 : 0.92;
        d.vx = (d.vx + gx * dt) * damp;
        d.vy = (d.vy + gy * dt) * damp;
        d.va *= 0.96;
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        d.a += d.va * dt;
      }
      for (let i = 0; i < L.length; i++) {
        for (let j = i + 1; j < L.length; j++) {
          const a = L[i];
          const o = L[j];
          const dx = o.x - a.x;
          const dy = o.y - a.y;
          const min = (a.r + o.r) * 0.92;
          const d2 = dx * dx + dy * dy;
          if (d2 > 0.0001 && d2 < min * min) {
            const d = Math.sqrt(d2);
            const push = (min - d) / 2;
            const ux = dx / d;
            const uy = dy / d;
            a.x -= ux * push;
            a.y -= uy * push;
            o.x += ux * push;
            o.y += uy * push;
            const rv = (o.vx - a.vx) * ux + (o.vy - a.vy) * uy;
            if (rv < 0) {
              const imp = rv * 0.6;
              a.vx += ux * imp;
              a.vy += uy * imp;
              o.vx -= ux * imp;
              o.vy -= uy * imp;
            }
          }
        }
      }
      for (const d of L) {
        for (const w of WALLS) {
          const dist = w.nx * d.x + w.ny * d.y - w.c - d.r * 0.9;
          if (dist < 0) {
            d.x -= w.nx * dist;
            d.y -= w.ny * dist;
            const vn = d.vx * w.nx + d.vy * w.ny;
            if (vn < 0) {
              const bounce = b.left > 2.1 ? 1.45 : 1.05;
              d.vx -= bounce * vn * w.nx;
              d.vy -= bounce * vn * w.ny;
              d.vx *= 0.7;
              d.vy *= 0.7;
              d.va += d.vx * 0.01;
            }
          }
        }
        energy += Math.abs(d.vx) + Math.abs(d.vy);
      }
      // each shake (and the first fall) gets a few seconds; in the last second
      // everything is damped to a stop, and then the bag is frozen until clicked
      b.left -= dt;
      if (b.left < 1) {
        b.om *= 0.92;
        b.th *= 0.94;
        for (const d of L) {
          d.vx *= 0.9;
          d.vy *= 0.9;
          d.va *= 0.8;
        }
      }
      if (b.left <= 0) {
        b.awake = 0;
        b.th = b.om = 0;
        for (const d of L) d.vx = d.vy = d.va = 0;
      }
      void energy;
    };

    const bagPath = () => {
      ctx.beginPath();
      ctx.moveTo(-BW / 2 + CH, 0);
      ctx.lineTo(BW / 2 - CH, 0);
      ctx.lineTo(BW / 2, CH);
      ctx.lineTo(BW / 2, BH - 3);
      ctx.quadraticCurveTo(BW / 2, BH, BW / 2 - 4, BH);
      ctx.lineTo(-BW / 2 + 4, BH);
      ctx.quadraticCurveTo(-BW / 2, BH, -BW / 2, BH - 3);
      ctx.lineTo(-BW / 2, CH);
      ctx.closePath();
    };

    const drawBag = (b: Bag) => {
      ctx.save();
      ctx.translate(b.px * W, 0);
      ctx.scale(scale, scale);
      ctx.rotate(b.th);
      // string from above
      ctx.strokeStyle = "#e4e0d6";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, b.len);
      ctx.stroke();
      ctx.translate(0, b.len);
      // shadow and back of the bag
      ctx.save();
      ctx.shadowColor = "rgba(0,0,0,0.06)";
      ctx.shadowBlur = 10;
      ctx.shadowOffsetY = 4;
      bagPath();
      ctx.fillStyle = "rgba(250, 250, 246, 0.95)";
      ctx.fill();
      ctx.restore();
      // beads
      ctx.save();
      bagPath();
      ctx.clip();
      for (const d of b.beads) drawBead(ctx, d);
      // a light veil of paper over the beads, with a folded flap at the top
      ctx.fillStyle = "rgba(250, 249, 245, 0.16)";
      ctx.fillRect(-BW, 0, BW * 2, BH);
      ctx.fillStyle = "rgba(255, 255, 252, 0.7)";
      ctx.fillRect(-BW, 0, BW * 2, 22);
      ctx.strokeStyle = "rgba(210, 208, 200, 0.6)";
      ctx.beginPath();
      ctx.moveTo(-BW / 2, 22);
      ctx.lineTo(BW / 2, 22);
      ctx.stroke();
      ctx.restore();
      bagPath();
      ctx.strokeStyle = "rgba(220, 218, 210, 0.9)";
      ctx.lineWidth = 1;
      ctx.stroke();
      // the string runs down the front, with a tag and a bow
      ctx.strokeStyle = "#f3f1ea";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, BH + 2);
      ctx.quadraticCurveTo(10, BH + 30, BW * 0.55, BH + 14);
      ctx.stroke();
      ctx.strokeStyle = "#d9d5ca";
      ctx.lineWidth = 0.6;
      ctx.stroke();
      // tag (cut corners at the bottom)
      const tw = 62;
      const th = 84;
      const ty = 14;
      ctx.fillStyle = "#f6f2e6";
      ctx.strokeStyle = "#e4ddc9";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-tw / 2 + 6, ty);
      ctx.lineTo(tw / 2 - 6, ty);
      ctx.lineTo(tw / 2, ty + 6);
      ctx.lineTo(tw / 2, ty + th - 12);
      ctx.lineTo(tw / 2 - 12, ty + th);
      ctx.lineTo(-tw / 2 + 12, ty + th);
      ctx.lineTo(-tw / 2, ty + th - 12);
      ctx.lineTo(-tw / 2, ty + 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#dcd5c2";
      ctx.beginPath();
      ctx.arc(0, ty + 9, 2.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#f3f1ea";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, ty + 9);
      ctx.lineTo(0, ty + th);
      ctx.stroke();
      ctx.restore();
    };

    function draw() {
      ctx.clearRect(0, 0, W, H);
      for (const b of bags) drawBag(b);
    }

    let raf = 0;
    let last = performance.now();
    let visible = true;
    const loop = (t: number) => {
      raf = 0;
      const dt = Math.min(0.033, (t - last) / 1000);
      last = t;
      let any = false;
      for (const b of bags) {
        if (!b.awake) continue;
        any = true;
        step(b, dt / 2);
        step(b, dt / 2);
      }
      draw();
      if (any && visible) raf = requestAnimationFrame(loop);
    };
    function wake() {
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    }
    // the first fall happens when the bags come into view
    let started = false;
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible && (!started || bags.some((b) => b.awake))) {
        started = true;
        wake();
      }
    });
    io.observe(c);
    const ro = new ResizeObserver(resize);
    ro.observe(c);
    resize();
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      disarm();
      c.removeEventListener("pointerdown", onDown);
      c.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div className="teabags-wrap">
      <canvas ref={canvas} className="teabags" aria-label="Three tea bags filled with glass beads. Click one to shake it." role="img" />
      <SoundButton on={sound} onClick={() => setSound((v) => !v)} />
    </div>
  );
}
