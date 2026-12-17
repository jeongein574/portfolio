"use client";

import { useEffect, useRef } from "react";

/** Film grain: low-resolution noise redrawn ~14 times a second, like old film.
 *  Shared by the logo flicker and the intro cover so the grain carries through. */
export default function Grain({ className, style }: { className?: string; style?: React.CSSProperties }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    c.width = 220;
    c.height = Math.round((220 * window.innerHeight) / window.innerWidth);
    const img = ctx.createImageData(c.width, c.height);
    let raf = 0;
    let last = 0;
    const draw = (t: number) => {
      raf = requestAnimationFrame(draw);
      if (t - last < 70) return;
      last = t;
      const d = img.data;
      for (let i = 0; i < d.length; i += 4) {
        const v = Math.random() * 255;
        d[i] = d[i + 1] = d[i + 2] = v;
        d[i + 3] = 255;
      }
      ctx.putImageData(img, 0, 0);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);
  return <canvas ref={ref} className={`grain ${className ?? ""}`} style={style} aria-hidden="true" />;
}
