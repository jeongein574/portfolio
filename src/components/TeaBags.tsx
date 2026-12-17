"use client";

import { useEffect, useRef } from "react";

/** Three pyramid tea bags hanging on strings. Clicking a bag swings it and
 *  shakes the loose tea inside; the leaves fall back under gravity. */

type Leaf = { x: number; y: number; vx: number; vy: number; r: number; a: number; c: string };
type Bag = {
  name: string;
  px: number; // pivot x as a fraction of the width
  len: number; // string length
  th: number; // swing angle
  om: number; // angular speed
  leaves: Leaf[];
  colors: string[];
};

const BW = 150; // bag width
const BH = 132; // bag height
const M = 9; // leaves keep this far from the seams

const TEAS = [
  { name: "Green", colors: ["#5f8a3a", "#7da24a", "#46692a", "#93b45c"] },
  { name: "Earl Grey", colors: ["#3a281d", "#55392a", "#2a1c14", "#6b4a35", "#4b64c4"] },
  { name: "Chamomile", colors: ["#e9c34a", "#f2d77a", "#f6efd8", "#c99a2e"] },
];

// Inside the triangle (apex at 0,0; base from (-BW/2, BH) to (BW/2, BH)), shrunk by d.
function edges(d: number) {
  const s = Math.hypot(BH, BW / 2);
  // normals pointing inward
  return [
    { nx: BH / s, ny: BW / 2 / s, c: d }, // left edge: from apex down-left
    { nx: -BH / s, ny: BW / 2 / s, c: d }, // right edge
    { nx: 0, ny: -1, c: d - BH }, // base
  ];
}
const E = edges(M);
const inside = (x: number, y: number, pad = 0) =>
  edges(-pad).every((e) => e.nx * x + e.ny * y - e.c >= 0);

function makeLeaves(colors: string[]): Leaf[] {
  const out: Leaf[] = [];
  while (out.length < 85) {
    const x = (Math.random() - 0.5) * BW;
    const y = BH * (0.45 + Math.random() * 0.55);
    if (!inside(x, y, -M - 2)) continue;
    out.push({ x, y, vx: 0, vy: 0, r: 2.6 + Math.random() * 2.2, a: Math.random() * Math.PI, c: colors[(Math.random() * colors.length) | 0] });
  }
  return out;
}

export default function TeaBags() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = canvas.current!;
    const ctx = c.getContext("2d")!;
    const bags: Bag[] = TEAS.map((t, i) => ({
      name: t.name,
      px: (i + 0.5) / TEAS.length,
      len: [70, 105, 85][i],
      th: [0.04, -0.03, 0.02][i],
      om: 0,
      leaves: makeLeaves(t.colors),
      colors: t.colors,
    }));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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
      scale = Math.max(0.72, Math.min(1.12, W / 600));
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(c);

    // where a point on the canvas lands in a bag's own coordinates
    const toLocal = (b: Bag, x: number, y: number) => {
      const px = b.px * W;
      const dx = (x - px) / scale;
      const dy = y / scale;
      const cs = Math.cos(-b.th);
      const sn = Math.sin(-b.th);
      return { x: dx * cs - dy * sn, y: dx * sn + dy * cs - b.len };
    };
    const hit = (x: number, y: number) => bags.find((b) => {
      const p = toLocal(b, x, y);
      return inside(p.x, p.y, 10);
    });

    const onDown = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const b = hit(x, y);
      if (!b) return;
      const p = toLocal(b, x, y);
      b.om += (p.x < 0 ? 1 : -1) * (1.1 + Math.random() * 0.5);
      for (const l of b.leaves) {
        l.vx += (Math.random() - 0.5) * 620 - p.x * 2;
        l.vy -= 260 + Math.random() * 520;
      }
    };
    const onMove = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      c.style.cursor = hit(e.clientX - r.left, e.clientY - r.top) ? "pointer" : "default";
    };
    c.addEventListener("pointerdown", onDown);
    c.addEventListener("pointermove", onMove);

    const step = (dt: number) => {
      for (const b of bags) {
        // pendulum
        const k = 9.81 / (b.len / 100 + 0.8);
        b.om += (-k * Math.sin(b.th) - 0.9 * b.om) * dt;
        b.th += b.om * dt;
        // gravity seen from inside the swinging bag
        const g = 1100;
        const gx = Math.sin(b.th) * g; // tilt pulls the leaves to the low side
        const gy = Math.cos(b.th) * g;
        const L = b.leaves;
        for (const l of L) {
          l.vx += gx * dt;
          l.vy += gy * dt;
          l.vx *= 0.985;
          l.vy *= 0.985;
          l.x += l.vx * dt;
          l.y += l.vy * dt;
          l.a += l.vx * dt * 0.05;
        }
        // leaves push each other apart
        for (let i = 0; i < L.length; i++) {
          for (let j = i + 1; j < L.length; j++) {
            const a = L[i];
            const o = L[j];
            const dx = o.x - a.x;
            const dy = o.y - a.y;
            const min = a.r + o.r;
            const d2 = dx * dx + dy * dy;
            if (d2 > 0 && d2 < min * min) {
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
                const imp = rv * 0.5;
                a.vx += ux * imp;
                a.vy += uy * imp;
                o.vx -= ux * imp;
                o.vy -= uy * imp;
              }
            }
          }
        }
        // the mesh walls
        for (const l of L) {
          for (const e of E) {
            const d = e.nx * l.x + e.ny * l.y - e.c - l.r;
            if (d < 0) {
              l.x -= e.nx * d;
              l.y -= e.ny * d;
              const vn = l.vx * e.nx + l.vy * e.ny;
              if (vn < 0) {
                l.vx -= 1.35 * vn * e.nx;
                l.vy -= 1.35 * vn * e.ny;
                l.vx *= 0.8;
                l.vy *= 0.8;
              }
            }
          }
        }
      }
    };

    const drawBag = (b: Bag) => {
      ctx.save();
      ctx.translate(b.px * W, 0);
      ctx.scale(scale, scale);
      ctx.rotate(b.th);
      // string
      ctx.strokeStyle = "#cfc6b3";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, b.len);
      ctx.stroke();
      // paper tag on the string
      ctx.save();
      ctx.translate(0, 26);
      ctx.fillStyle = "#fbf8f1";
      ctx.strokeStyle = "#e2dccd";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(-30, 0, 60, 34, 3);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#555";
      ctx.font = "500 11px var(--font-sans), system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(b.name, 0, 17);
      ctx.restore();

      ctx.translate(0, b.len);
      const tri = () => {
        ctx.beginPath();
        ctx.moveTo(0, -4);
        ctx.quadraticCurveTo(4, 0, BW / 2 - 4, BH - 4);
        ctx.quadraticCurveTo(BW / 2, BH, BW / 2 - 8, BH + 1);
        ctx.lineTo(-BW / 2 + 8, BH + 1);
        ctx.quadraticCurveTo(-BW / 2, BH, -BW / 2 + 4, BH - 4);
        ctx.quadraticCurveTo(-4, 0, 0, -4);
        ctx.closePath();
      };
      // back of the bag
      tri();
      ctx.fillStyle = "rgba(245, 238, 222, 0.92)";
      ctx.fill();
      // tea leaves
      for (const l of b.leaves) {
        ctx.save();
        ctx.translate(l.x, l.y);
        ctx.rotate(l.a);
        ctx.fillStyle = l.c;
        ctx.beginPath();
        ctx.ellipse(0, 0, l.r * 1.35, l.r * 0.75, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      // the mesh over the top
      ctx.save();
      tri();
      ctx.clip();
      ctx.fillStyle = "rgba(255, 252, 244, 0.28)";
      ctx.fillRect(-BW, -10, BW * 2, BH + 20);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.45)";
      ctx.lineWidth = 0.6;
      for (let i = -BW; i < BW * 1.5; i += 5) {
        ctx.beginPath();
        ctx.moveTo(i, -10);
        ctx.lineTo(i - BH, BH + 10);
        ctx.moveTo(i - BW, -10);
        ctx.lineTo(i - BW + BH, BH + 10);
        ctx.stroke();
      }
      // a soft highlight and the middle fold of the pyramid
      const g = ctx.createLinearGradient(-BW / 2, 0, BW / 2, BH);
      g.addColorStop(0, "rgba(255,255,255,0.35)");
      g.addColorStop(0.5, "rgba(255,255,255,0)");
      g.addColorStop(1, "rgba(0,0,0,0.06)");
      ctx.fillStyle = g;
      ctx.fillRect(-BW, -10, BW * 2, BH + 20);
      ctx.strokeStyle = "rgba(200, 190, 170, 0.5)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(8, BH);
      ctx.stroke();
      ctx.restore();
      // seams
      tri();
      ctx.strokeStyle = "#ddd3bd";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = "#e9e1cf";
      ctx.fillRect(-BW / 2 + 6, BH - 3, BW - 12, 5);
      ctx.restore();
    };

    let raf = 0;
    let last = performance.now();
    let visible = true;
    const io = new IntersectionObserver(([en]) => (visible = en.isIntersecting));
    io.observe(c);
    // settle the leaves before the first frame
    for (let i = 0; i < 90; i++) step(1 / 60);
    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(0.033, (t - last) / 1000);
      last = t;
      if (!visible) return;
      if (!reduce) {
        step(dt / 2);
        step(dt / 2);
      } else {
        for (const b of bags) {
          b.th = 0;
          b.om = 0;
        }
        step(dt);
      }
      ctx.clearRect(0, 0, W, H);
      for (const b of bags) drawBag(b);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      c.removeEventListener("pointerdown", onDown);
      c.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={canvas} className="teabags" aria-label="Three tea bags. Click one to shake the tea leaves inside." role="img" />;
}
