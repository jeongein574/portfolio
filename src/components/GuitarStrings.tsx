"use client";

import { useEffect, useRef, useState } from "react";
import SoundButton from "./SoundButton";
import { armAudioUnlock, whenAudio } from "@/lib/audio";

/** A close-up of an electric guitar: pickups, bridge, end of the fingerboard and six strings.
 *  Click a string, or drag across them to strum. Each string bounces and plays its note. */

const NOTES = [82.41, 110, 146.83, 196, 246.94, 329.63]; // E A D G B E, low to high
const WIDTH = [2.2, 1.9, 1.6, 1.25, 1.0, 0.8];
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
    const disarm = armAudioUnlock();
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
      // a plain, matte grey body
      g.fillStyle = "#ebe8e1";
      g.fillRect(0, 0, W, H);
      const soft = g.createRadialGradient(W * 0.55, H * 0.45, 0, W * 0.55, H * 0.45, W * 0.7);
      soft.addColorStop(0, "rgba(255,255,255,0.55)");
      soft.addColorStop(1, "rgba(0,0,0,0.04)");
      g.fillStyle = soft;
      g.fillRect(0, 0, W, H);
      const Y = ys();
      // end of the neck: a dark strip with two thin frets
      const fy0 = Y[0] - 30;
      const fy1 = Y[5] + 30;
      g.fillStyle = "#1c1c1c";
      g.fillRect(0, fy0, W * 0.16, fy1 - fy0);
      g.fillStyle = "#8d8d8d";
      for (const fx of [W * 0.05, W * 0.12]) g.fillRect(fx, fy0, 1.5, fy1 - fy0);
      // two slim pickups
      const pick = (cx: number) => {
        const pw = 16;
        g.fillStyle = "#151515";
        g.beginPath();
        g.roundRect(cx - pw / 2, Y[0] - 22, pw, Y[5] - Y[0] + 44, pw / 2);
        g.fill();
        g.fillStyle = "#6b6b6b";
        for (const y of Y) {
          g.beginPath();
          g.arc(cx, y, 2.2, 0, Math.PI * 2);
          g.fill();
        }
      };
      pick(W * 0.42);
      pick(W * 0.6);
      // a thin bridge
      g.fillStyle = "#b7b4ad";
      g.beginPath();
      g.roundRect(W * 0.8, Y[0] - 18, 6, Y[5] - Y[0] + 36, 3);
      g.fill();
      // one small volume knob
      g.strokeStyle = "#151515";
      g.lineWidth = 1.5;
      g.beginPath();
      g.arc(W * 0.9, H * 0.82, 11, 0, Math.PI * 2);
      g.stroke();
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
      whenAudio((ac) => pluck(ac, i, strength));
    };
    const pluck = (ac: AudioContext, i: number, strength: number) => {
      if (!bufs.length) bufs = NOTES.map((f) => pluckBuffer(ac, f));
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
      const SL = W * 0.805; // strings end at the bridge
      strings.forEach((s, i) => {
        s.t += dt;
        s.amp *= Math.exp(-dt * 1.6);
        if (s.amp < 0.05) s.amp = 0;
        const y0 = Y[i];
        const wob = s.amp * Math.cos(2 * Math.PI * s.f * s.t);
        const wob2 = s.amp * 0.35 * Math.cos(2 * Math.PI * s.f * 2.01 * s.t);
        // shadow on the wood
        ctx.strokeStyle = "rgba(0, 0, 0, 0.08)";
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
          grad.addColorStop(0, "#9a9a9a");
          grad.addColorStop(1, "#4a4a4a");
        } else {
          grad.addColorStop(0, "#a8a8a8");
          grad.addColorStop(1, "#5c5c5c");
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
      disarm();
      c.removeEventListener("pointerdown", onDown);
      c.removeEventListener("pointermove", onMove);
      c.removeEventListener("pointerup", onUp);
      c.removeEventListener("pointercancel", onUp);
    };
  }, []);

  return (
    <div className="guitar">
      <canvas ref={canvas} className="guitar-canvas" role="img" aria-label="Close-up of an electric guitar. Click a string or drag across them to strum." />
      <SoundButton on={sound} onClick={() => setSound((s) => !s)} />
    </div>
  );
}
