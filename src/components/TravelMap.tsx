"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Country } from "@/travel";

export type MapShape = { id: string; d: string };
export type MapPin = { name: string; x: number; y: number; region: string };
type Box = [number, number, number, number];

type Props = {
  width: number;
  height: number;
  shapes: MapShape[];
  visited: string[];
  pins: MapPin[];
  countries: Country[];
  regions: Record<string, Box>;
};

const MIN_W = 70; // most zoomed-in view width, in map units

export default function TravelMap({ width, height, shapes, visited, pins, countries, regions }: Props) {
  const aspect = width / height;
  const world: Box = [0, 0, width, height];

  // keep every view the map's shape, centred on the requested box, inside the map
  const fit = useCallback(
    (b: Box): Box => {
      let [x, y, w, h] = b;
      if (w / h > aspect) h = w / aspect;
      else w = h * aspect;
      w = Math.min(width, Math.max(MIN_W, w));
      h = w / aspect;
      const cx = b[0] + b[2] / 2;
      const cy = b[1] + b[3] / 2;
      x = Math.min(width - w, Math.max(0, cx - w / 2));
      y = Math.min(height - h, Math.max(0, cy - h / 2));
      return [x, y, w, h];
    },
    [aspect, width, height],
  );

  const [vb, setVb] = useState<Box>(world);
  const vbRef = useRef<Box>(world);
  const anim = useRef(0);
  const svg = useRef<SVGSVGElement>(null);

  const show = useCallback((b: Box, animate = true) => {
    cancelAnimationFrame(anim.current);
    const from = vbRef.current;
    if (!animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      vbRef.current = b;
      setVb(b);
      return;
    }
    const t0 = performance.now();
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / 550);
      const e = 1 - Math.pow(1 - k, 3);
      const cur = from.map((v, i) => v + (b[i] - v) * e) as Box;
      vbRef.current = cur;
      setVb(cur);
      if (k < 1) anim.current = requestAnimationFrame(step);
    };
    anim.current = requestAnimationFrame(step);
  }, []);

  const zoomAt = useCallback(
    (factor: number, px?: number, py?: number, animate = true) => {
      const [x, y, w, h] = vbRef.current;
      const cx = px ?? x + w / 2;
      const cy = py ?? y + h / 2;
      const nw = Math.min(width, Math.max(MIN_W, w * factor));
      const nh = nw / aspect;
      // keep the point under the cursor in place
      const nx = cx - ((cx - x) / w) * nw;
      const ny = cy - ((cy - y) / h) * nh;
      show(fit([nx, ny, nw, nh]), animate);
    },
    [aspect, width, fit, show],
  );

  const toMap = (clientX: number, clientY: number) => {
    const el = svg.current!;
    const r = el.getBoundingClientRect();
    const [x, y, w, h] = vbRef.current;
    return [x + ((clientX - r.left) / r.width) * w, y + ((clientY - r.top) / r.height) * h];
  };

  // pinch on a trackpad (ctrl + wheel) or ctrl/cmd + scroll zooms; plain scrolling still scrolls the page
  useEffect(() => {
    const el = svg.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      const [mx, my] = toMap(e.clientX, e.clientY);
      zoomAt(Math.exp(e.deltaY * 0.01), mx, my, false);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  });

  // drag to move
  const drag = useRef<{ x: number; y: number; vb: Box; moved: boolean } | null>(null);
  const onPointerDown = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, y: e.clientY, vb: vbRef.current, moved: false };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || !svg.current) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (!d.moved && Math.hypot(dx, dy) < 4) return;
    if (!d.moved) svg.current.setPointerCapture(e.pointerId);
    d.moved = true;
    const r = svg.current.getBoundingClientRect();
    const [x, y, w, h] = d.vb;
    const nb = fit([x - (dx / r.width) * w, y - (dy / r.height) * h, w, h]);
    cancelAnimationFrame(anim.current);
    vbRef.current = nb;
    setVb(nb);
  };
  const onPointerUp = () => {
    setTimeout(() => (drag.current = null), 0);
  };

  const zoomed = vb[2] < width * 0.7;
  const regionNow =
    Object.keys(regions).find((r) => {
      const t = fit(regions[r]);
      return Math.abs(t[0] - vb[0]) < 2 && Math.abs(t[2] - vb[2]) < 2;
    }) ?? null;
  const pinScale = (vb[2] / width) * 1.1;

  const [active, setActive] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  const [open, setOpen] = useState<(Country["photos"][number] & { country: string }) | null>(null);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);
  const current = countries.find((c) => c.name === (pinned ?? active));
  const focus = (name: string) => {
    const p = pins.find((q) => q.name === name);
    if (p) show(fit([p.x - 60, p.y - 30, 120, 60]));
    setPinned(name);
  };

  return (
    <div className="travel">
      <div className="travel-map">
        <div className="travel-tools">
          <div className="travel-regions" role="group" aria-label="Jump to a region">
            {Object.keys(regions).map((r) => (
              <button key={r} className={r === regionNow ? "is-on" : ""} aria-pressed={r === regionNow} onClick={() => show(fit(regions[r]))}>
                {r}
              </button>
            ))}
          </div>
          <div className="travel-zoom" role="group" aria-label="Zoom">
            <button onClick={() => zoomAt(0.6)} aria-label="Zoom in">+</button>
            <button onClick={() => zoomAt(1 / 0.6)} aria-label="Zoom out">−</button>
          </div>
        </div>
        <svg
          ref={svg}
          viewBox={vb.join(" ")}
          style={{ aspectRatio: `${width} / ${height}` }}
          role="img"
          aria-label="World map with a pin on each country I have visited"
          className="travel-svg"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onDoubleClick={(e) => {
            const [mx, my] = toMap(e.clientX, e.clientY);
            zoomAt(0.5, mx, my);
          }}
        >
          <g>
            {shapes.map((s) => (
              <path key={s.id} d={s.d} className={visited.includes(s.id) ? "land visited" : "land"} />
            ))}
          </g>
          {pins.map((p) => {
            const on = (pinned ?? active) === p.name;
            // zoomed out, crowded areas (Europe) are dots that zoom in when clicked
            const crowded = !zoomed && p.region !== "World" && pins.filter((q) => q.region === p.region).length > 3;
            const choose = () => {
              if (drag.current?.moved) return;
              if (crowded) {
                show(fit(regions[p.region]));
                setPinned(p.name);
              } else setPinned((cur) => (cur === p.name ? null : p.name));
            };
            return (
              <g
                key={p.name}
                className={`pin ${on ? "is-on" : ""}`}
                transform={`translate(${p.x} ${p.y})`}
                tabIndex={0}
                role="button"
                aria-label={p.name}
                aria-pressed={pinned === p.name}
                onMouseEnter={() => setActive(p.name)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(p.name)}
                onBlur={() => setActive(null)}
                onClick={choose}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    choose();
                  }
                }}
              >
                {!zoomed ? (
                  <>
                    <circle r={8} className="pin-hit" />
                    <circle r={on ? 4.2 : 3.2} className="pin-dot-world" />
                  </>
                ) : (
                  <g transform={`scale(${pinScale})`}>
                    <circle cy={-14} r={14} className="pin-hit" />
                    <path d="M0 0 C-9 -11 -9 -24 0 -24 C9 -24 9 -11 0 0Z" />
                    <circle cy="-16" r="3.4" className="pin-dot" />
                  </g>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      <aside className="travel-panel" aria-live="polite">
        {current ? (
          <>
            <h2>{current.name}</h2>
            {current.photos.length > 0 && (
              <ul className="travel-thumbs">
                {current.photos.map((ph) => (
                  <li key={ph.src}>
                    <button className="travel-thumb" onClick={() => setOpen({ ...ph, country: current.name })} aria-label={`Open photo: ${ph.caption ?? ph.place}`}>
                      <Image src={ph.src} alt={ph.caption ?? `${ph.place}, ${current.name}`} width={400} height={300} sizes="200px" style={ph.focus ? { objectPosition: ph.focus } : undefined} />
                    </button>
                    <span>{[ph.place, ph.date].filter(Boolean).join(", ")}</span>
                  </li>
                ))}
              </ul>
            )}
            {pinned && (
              <button className="travel-clear" onClick={() => setPinned(null)}>
                All countries
              </button>
            )}
          </>
        ) : (
          <ul className="travel-chips">
            {countries.map((c) => (
              <li key={c.name}>
                <button onClick={() => focus(c.name)}>{c.name}</button>
              </li>
            ))}
          </ul>
        )}
      </aside>

      {open && (
        <div className="travel-lightbox" role="dialog" aria-modal="true" aria-label={open.caption ?? open.place} onClick={() => setOpen(null)}>
          <figure onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={open.src} alt={open.caption ?? `${open.place}, ${open.country}`} />
            <figcaption>
              {[open.caption, [open.place, open.country].filter((v, i, a) => a.indexOf(v) === i).join(", "), open.date].filter(Boolean).join(". ")}
            </figcaption>
            <button className="travel-lightbox-close" onClick={() => setOpen(null)} aria-label="Close photo">×</button>
          </figure>
        </div>
      )}
    </div>
  );
}
