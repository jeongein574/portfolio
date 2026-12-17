"use client";

import { useEffect, useRef, useState } from "react";

/** A close-up of an electric guitar: pickups, bridge, end of the fingerboard and six strings.
 *  Click a string, or drag across them to strum. Each string bounces and plays its note. */

const NOTES = [82.41, 110, 146.83, 196, 246.94, 329.63]; // E A D G B E, low to high
const WIDTH = [3.4, 2.9, 2.4, 1.7, 1.3, 1.0];
const WOUND = [true, true, true, false, false, false];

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
      // glossy cherry body
      const body = g.createLinearGradient(0, 0, W, H);
      body.addColorStop(0, "#7a0a10");
      body.addColorStop(0.45, "#c3151f");
      body.addColorStop(1, "#5c070c");
      g.fillStyle = body;
      g.fillRect(0, 0, W, H);
      const shine = g.createLinearGradient(0, 0, 0, H);
      shine.addColorStop(0, "rgba(255,255,255,0.22)");
      shine.addColorStop(0.35, "rgba(255,255,255,0)");
      shine.addColorStop(1, "rgba(0,0,0,0.25)");
      g.fillStyle = shine;
      g.fillRect(0, 0, W, H);
      // pickguard
      const pgx = W * 0.2;
      g.fillStyle = "#f4f1ea";
      g.strokeStyle = "rgba(0,0,0,0.25)";
      g.lineWidth = 1.5;
      g.beginPath();
      g.roundRect(pgx, H * 0.12, W * 0.52, H * 0.76, 26);
      g.fill();
      g.stroke();
      g.fillStyle = "rgba(0,0,0,0.06)";
      g.fillRect(pgx, H * 0.12 + H * 0.76 - 6, W * 0.52, 4);
      // end of a maple fingerboard with frets and dots
      const fy0 = H * 0.2;
      const fy1 = H * 0.8;
      const fb = g.createLinearGradient(0, fy0, 0, fy1);
      fb.addColorStop(0, "#f0d39d");
      fb.addColorStop(0.5, "#f6dfb0");
      fb.addColorStop(1, "#e2c084");
      g.fillStyle = "rgba(0,0,0,0.3)";
      g.fillRect(0, fy0 + 5, W * 0.2 + 4, fy1 - fy0);
      g.fillStyle = fb;
      g.fillRect(0, fy0, W * 0.2, fy1 - fy0);
      for (const fx of [W * 0.045, W * 0.115, W * 0.18]) {
        g.fillStyle = "#b9bdc2";
        g.fillRect(fx, fy0, 3, fy1 - fy0);
        g.fillStyle = "rgba(255,255,255,0.8)";
        g.fillRect(fx, fy0, 1, fy1 - fy0);
      }
      g.fillStyle = "#1c1c1c";
      g.beginPath();
      g.arc(W * 0.08, (fy0 + fy1) / 2, 5.5, 0, Math.PI * 2);
      g.fill();
      // two humbuckers with pole pieces under each string
      const Y = ys();
      const hum = (cx: number) => {
        const hw = Math.max(70, W * 0.085);
        const hh = (Y[5] - Y[0]) + 44;
        const top = Y[0] - 22;
        g.fillStyle = "#1a1a1a";
        g.beginPath();
        g.roundRect(cx - hw / 2 - 6, top - 6, hw + 12, hh + 12, 8);
        g.fill();
        const cover = g.createLinearGradient(cx - hw / 2, 0, cx + hw / 2, 0);
        cover.addColorStop(0, "#8e9399");
        cover.addColorStop(0.35, "#eef1f4");
        cover.addColorStop(0.6, "#b8bdc3");
        cover.addColorStop(1, "#7d8288");
        g.fillStyle = cover;
        g.beginPath();
        g.roundRect(cx - hw / 2, top, hw, hh, 6);
        g.fill();
        for (const off of [-hw * 0.22, hw * 0.22]) {
          for (const y of Y) {
            const pole = g.createRadialGradient(cx + off - 1.5, y - 1.5, 0.5, cx + off, y, 5);
            pole.addColorStop(0, "#ffffff");
            pole.addColorStop(1, "#6e7378");
            g.fillStyle = pole;
            g.beginPath();
            g.arc(cx + off, y, 4.5, 0, Math.PI * 2);
            g.fill();
          }
        }
      };
      hum(W * 0.34);
      hum(W * 0.57);
      // bridge with saddles, and a stop tailpiece
      const chrome = (x: number, w: number) => {
        const c2 = g.createLinearGradient(x, 0, x + w, 0);
        c2.addColorStop(0, "#7c8187");
        c2.addColorStop(0.5, "#f2f4f6");
        c2.addColorStop(1, "#80858b");
        return c2;
      };
      const by0 = Y[0] - 26;
      const by1 = Y[5] + 26;
      g.fillStyle = "rgba(0,0,0,0.35)";
      g.fillRect(W * 0.78 + 4, by0 + 5, 22, by1 - by0);
      g.fillStyle = chrome(W * 0.78, 22);
      g.beginPath();
      g.roundRect(W * 0.78, by0, 22, by1 - by0, 6);
      g.fill();
      for (const y of Y) {
        g.fillStyle = chrome(W * 0.78 + 3, 16);
        g.fillRect(W * 0.78 + 3, y - 5, 16, 10);
      }
      g.fillStyle = chrome(W * 0.88, 26);
      g.beginPath();
      g.roundRect(W * 0.88, by0 + 4, 26, by1 - by0 - 8, 10);
      g.fill();
      // volume and tone knobs
      for (const [kx, ky] of [[W * 0.8, H * 0.9], [W * 0.92, H * 0.86]]) {
        const k = g.createRadialGradient(kx - 5, ky - 5, 2, kx, ky, 18);
        k.addColorStop(0, "#fff4c9");
        k.addColorStop(0.6, "#d4b25c");
        k.addColorStop(1, "#8c6c22");
        g.fillStyle = k;
        g.beginPath();
        g.arc(kx, ky, 17, 0, Math.PI * 2);
        g.fill();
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
      gain.gain.value = 0.22 * (0.6 + strength * 0.4);
      // a little amp: soft clipping and a tone knob
      const drive = ac.createWaveShaper();
      const curve = new Float32Array(1024);
      for (let k = 0; k < 1024; k++) {
        const x = (k / 1023) * 2 - 1;
        curve[k] = Math.tanh(x * 2.6);
      }
      drive.curve = curve;
      const tone = ac.createBiquadFilter();
      tone.type = "lowpass";
      tone.frequency.value = 3200;
      src.connect(drive).connect(tone).connect(gain).connect(ac.destination);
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
      const SL = W * 0.895; // strings end at the tailpiece
      strings.forEach((s, i) => {
        s.t += dt;
        s.amp *= Math.exp(-dt * 1.6);
        if (s.amp < 0.05) s.amp = 0;
        const y0 = Y[i];
        const wob = s.amp * Math.cos(2 * Math.PI * s.f * s.t);
        const wob2 = s.amp * 0.35 * Math.cos(2 * Math.PI * s.f * 2.01 * s.t);
        // shadow on the wood
        ctx.strokeStyle = "rgba(0, 0, 0, 0.28)";
        ctx.lineWidth = WIDTH[i] + 1;
        ctx.beginPath();
        for (let x = 0; x <= SL; x += 6) {
          const u = x / SL;
          const y = y0 + 5 + wob * Math.sin(Math.PI * u) + wob2 * Math.sin(2 * Math.PI * u);
          if (x) ctx.lineTo(x, y);
          else ctx.moveTo(x, y);
        }
        ctx.stroke();
        // the string
        const grad = ctx.createLinearGradient(0, y0 - WIDTH[i], 0, y0 + WIDTH[i]);
        if (WOUND[i]) {
          grad.addColorStop(0, "#ffffff");
          grad.addColorStop(0.5, "#b9bec4");
          grad.addColorStop(1, "#5e6368");
        } else {
          grad.addColorStop(0, "#ffffff");
          grad.addColorStop(0.5, "#d6dade");
          grad.addColorStop(1, "#8a9096");
        }
        ctx.strokeStyle = grad;
        ctx.lineWidth = WIDTH[i];
        ctx.beginPath();
        for (let x = 0; x <= SL; x += 6) {
          const u = x / SL;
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
      <canvas ref={canvas} className="guitar-canvas" role="img" aria-label="Close-up of an electric guitar. Click a string or drag across them to strum." />
      <button type="button" className="guitar-sound" onClick={() => setSound((s) => !s)} aria-pressed={sound}>
        Sound {sound ? "on" : "off"}
      </button>
    </div>
  );
}
