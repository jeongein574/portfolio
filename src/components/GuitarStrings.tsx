"use client";

import { useEffect, useRef, useState } from "react";

/** A close-up of an acoustic guitar: soundhole, end of the fingerboard and six strings.
 *  Click a string, or drag across them to strum. Each string bounces and plays its note. */

const NOTES = [82.41, 110, 146.83, 196, 246.94, 329.63]; // E A D G B E, low to high
const WIDTH = [3.4, 2.9, 2.4, 1.7, 1.3, 1.0];
const WOUND = [true, true, true, true, false, false];

type S = { amp: number; t: number; f: number };

// A plucked-string sound (Karplus–Strong), made once per string.
function pluckBuffer(ac: AudioContext, freq: number) {
  const sr = ac.sampleRate;
  const len = Math.floor(sr * 2.4);
  const buf = ac.createBuffer(1, len, sr);
  const d = buf.getChannelData(0);
  const p = Math.round(sr / freq);
  const ring = new Float32Array(p).map(() => Math.random() * 2 - 1);
  let idx = 0;
  for (let i = 0; i < len; i++) {
    const next = (idx + 1) % p;
    const v = 0.4985 * (ring[idx] + ring[next]);
    d[i] = ring[idx];
    ring[idx] = v;
    idx = next;
  }
  return buf;
}

export default function GuitarStrings() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [sound, setSound] = useState(true);
  const soundRef = useRef(true);
  soundRef.current = sound;

  useEffect(() => {
    const c = canvas.current!;
    const ctx = c.getContext("2d")!;
    const strings: S[] = NOTES.map((_, i) => ({ amp: 0, t: 0, f: 13 + i * 2.2 }));
    let ac: AudioContext | null = null;
    let bufs: AudioBuffer[] = [];
    let W = 0;
    let H = 0;
    let bg: HTMLCanvasElement | null = null;

    const ys = () => {
      const top = H * 0.3;
      const gap = (H * 0.4) / 5;
      return NOTES.map((_, i) => top + i * gap);
    };

    const paintBackground = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      bg = document.createElement("canvas");
      bg.width = W * dpr;
      bg.height = H * dpr;
      const g = bg.getContext("2d")!;
      g.scale(dpr, dpr);
      // spruce top
      const wood = g.createLinearGradient(0, 0, 0, H);
      wood.addColorStop(0, "#ecd2a2");
      wood.addColorStop(1, "#d8b07a");
      g.fillStyle = wood;
      g.fillRect(0, 0, W, H);
      // grain
      for (let y = 0; y < H; y += 3 + Math.random() * 5) {
        g.strokeStyle = `rgba(140, 95, 45, ${0.05 + Math.random() * 0.08})`;
        g.lineWidth = 0.6 + Math.random();
        g.beginPath();
        g.moveTo(0, y);
        for (let x = 0; x <= W; x += 40) g.lineTo(x, y + Math.sin(x / 90 + y) * 1.2);
        g.stroke();
      }
      // soundhole with a rosette
      const cx = W * 0.36;
      const cy = H * 0.5;
      const R = H * 0.36;
      const rings: [number, string, number][] = [
        [R + 30, "#3b2414", 3],
        [R + 24, "#f3e6cc", 2],
        [R + 19, "#3b2414", 5],
        [R + 12, "#f3e6cc", 2],
        [R + 7, "#3b2414", 3],
      ];
      for (const [r, col, w] of rings) {
        g.strokeStyle = col;
        g.lineWidth = w;
        g.beginPath();
        g.arc(cx, cy, r, 0, Math.PI * 2);
        g.stroke();
      }
      for (let a = 0; a < Math.PI * 2; a += 0.06) {
        g.fillStyle = Math.round(a / 0.06) % 2 ? "#b4402a" : "#2f6a4b";
        g.beginPath();
        g.arc(cx + Math.cos(a) * (R + 15.5), cy + Math.sin(a) * (R + 15.5), 1.6, 0, Math.PI * 2);
        g.fill();
      }
      const hole = g.createRadialGradient(cx - R * 0.2, cy - R * 0.2, R * 0.2, cx, cy, R);
      hole.addColorStop(0, "#1b120c");
      hole.addColorStop(1, "#050302");
      g.fillStyle = hole;
      g.beginPath();
      g.arc(cx, cy, R, 0, Math.PI * 2);
      g.fill();
      // end of the fingerboard
      const fx = W * 0.66;
      const fy0 = H * 0.2;
      const fy1 = H * 0.8;
      const fb = g.createLinearGradient(0, fy0, 0, fy1);
      fb.addColorStop(0, "#2c1a12");
      fb.addColorStop(0.5, "#3a2418");
      fb.addColorStop(1, "#24150e");
      g.fillStyle = "rgba(0,0,0,0.25)";
      g.fillRect(fx - 2, fy0 + 4, W, fy1 - fy0);
      g.fillStyle = fb;
      g.fillRect(fx, fy0, W, fy1 - fy0);
      let x = fx + 30;
      let step = 92;
      let n = 0;
      while (x < W) {
        g.fillStyle = "#c9ccd0";
        g.fillRect(x, fy0, 3, fy1 - fy0);
        g.fillStyle = "rgba(255,255,255,0.6)";
        g.fillRect(x, fy0, 1, fy1 - fy0);
        n++;
        if (n === 2) {
          g.fillStyle = "#efe9dc";
          g.beginPath();
          g.arc(x + step * 0.47, (fy0 + fy1) / 2, 6, 0, Math.PI * 2);
          g.fill();
        }
        x += step;
        step *= 0.944;
      }
    };

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      W = c.clientWidth;
      H = c.clientHeight;
      c.width = W * dpr;
      c.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      paintBackground();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(c);

    const play = (i: number, strength: number) => {
      strings[i].amp = Math.min(14, strings[i].amp + 6 + strength * 6);
      strings[i].t = 0;
      if (!soundRef.current) return;
      if (!ac) {
        ac = new AudioContext();
        bufs = NOTES.map((f) => pluckBuffer(ac!, f));
      }
      const src = ac.createBufferSource();
      src.buffer = bufs[i];
      const gain = ac.createGain();
      gain.gain.value = 0.32 * (0.6 + strength * 0.4);
      src.connect(gain).connect(ac.destination);
      src.start();
    };

    const nearest = (y: number) => {
      const Y = ys();
      let best = -1;
      let bd = 14;
      Y.forEach((sy, i) => {
        const d = Math.abs(sy - y);
        if (d < bd) {
          bd = d;
          best = i;
        }
      });
      return best;
    };

    let down = false;
    let lastY = 0;
    const pos = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const onDown = (e: PointerEvent) => {
      const p = pos(e);
      down = true;
      lastY = p.y;
      c.setPointerCapture(e.pointerId);
      const i = nearest(p.y);
      if (i >= 0) play(i, 1);
    };
    const onMove = (e: PointerEvent) => {
      const p = pos(e);
      c.style.cursor = nearest(p.y) >= 0 ? "pointer" : "default";
      if (!down) return;
      // strum: play every string the pointer crossed
      const Y = ys();
      const lo = Math.min(lastY, p.y);
      const hi = Math.max(lastY, p.y);
      const speed = Math.min(1, Math.abs(p.y - lastY) / 40);
      Y.forEach((sy, i) => {
        if (sy > lo && sy <= hi) play(i, 0.5 + speed / 2);
      });
      lastY = p.y;
    };
    const onUp = () => (down = false);
    c.addEventListener("pointerdown", onDown);
    c.addEventListener("pointermove", onMove);
    c.addEventListener("pointerup", onUp);
    c.addEventListener("pointercancel", onUp);

    let raf = 0;
    let last = performance.now();
    let visible = true;
    const io = new IntersectionObserver(([en]) => (visible = en.isIntersecting));
    io.observe(c);
    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      if (!visible || !bg) return;
      ctx.clearRect(0, 0, W, H);
      ctx.drawImage(bg, 0, 0, W, H);
      const Y = ys();
      strings.forEach((s, i) => {
        s.t += dt;
        s.amp *= Math.exp(-dt * 1.6);
        if (s.amp < 0.05) s.amp = 0;
        const y0 = Y[i];
        const wob = s.amp * Math.cos(2 * Math.PI * s.f * s.t);
        const wob2 = s.amp * 0.35 * Math.cos(2 * Math.PI * s.f * 2.01 * s.t);
        // shadow on the wood
        ctx.strokeStyle = "rgba(60, 35, 15, 0.22)";
        ctx.lineWidth = WIDTH[i] + 1;
        ctx.beginPath();
        for (let x = 0; x <= W; x += 6) {
          const u = x / W;
          const y = y0 + 5 + wob * Math.sin(Math.PI * u) + wob2 * Math.sin(2 * Math.PI * u);
          if (x) ctx.lineTo(x, y);
          else ctx.moveTo(x, y);
        }
        ctx.stroke();
        // the string
        const grad = ctx.createLinearGradient(0, y0 - WIDTH[i], 0, y0 + WIDTH[i]);
        if (WOUND[i]) {
          grad.addColorStop(0, "#f3dcae");
          grad.addColorStop(0.5, "#c7a066");
          grad.addColorStop(1, "#7d5c30");
        } else {
          grad.addColorStop(0, "#ffffff");
          grad.addColorStop(0.5, "#d6dade");
          grad.addColorStop(1, "#8a9096");
        }
        ctx.strokeStyle = grad;
        ctx.lineWidth = WIDTH[i];
        ctx.beginPath();
        for (let x = 0; x <= W; x += 6) {
          const u = x / W;
          const y = y0 + wob * Math.sin(Math.PI * u) + wob2 * Math.sin(2 * Math.PI * u);
          if (x) ctx.lineTo(x, y);
          else ctx.moveTo(x, y);
        }
        ctx.stroke();
      });
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      c.removeEventListener("pointerdown", onDown);
      c.removeEventListener("pointermove", onMove);
      c.removeEventListener("pointerup", onUp);
      c.removeEventListener("pointercancel", onUp);
      ac?.close();
    };
  }, []);

  return (
    <div className="guitar">
      <canvas ref={canvas} className="guitar-canvas" role="img" aria-label="Close-up of a guitar. Click a string or drag across them to strum." />
      <button type="button" className="guitar-sound" onClick={() => setSound((s) => !s)} aria-pressed={sound}>
        Sound {sound ? "on" : "off"}
      </button>
    </div>
  );
}
