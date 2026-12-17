"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Country } from "@/travel";

export type MapShape = { id: string; d: string };
export type MapPin = { name: string; x: number; y: number };

type Props = {
  width: number;
  height: number;
  shapes: MapShape[];
  visited: string[];
  pins: MapPin[];
  countries: Country[];
  regions: Record<string, [number, number, number, number]>;
};

export default function TravelMap({ width, height, shapes, visited, pins, countries, regions }: Props) {
  const [region, setRegion] = useState("World");
  const vb = regions[region] ?? [0, 0, width, height];
  const k = vb[2] / width; // pin size follows the zoom
  const [active, setActive] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  const current = countries.find((c) => c.name === (pinned ?? active));

  return (
    <div className="travel">
      <div className="travel-map">
        <div className="travel-regions" role="group" aria-label="Zoom the map">
          {Object.keys(regions).map((r) => (
            <button key={r} className={r === region ? "is-on" : ""} aria-pressed={r === region} onClick={() => setRegion(r)}>
              {r}
            </button>
          ))}
        </div>
        <svg viewBox={vb.join(" ")} style={{ aspectRatio: `${width} / ${height}` }} preserveAspectRatio="xMidYMid meet" role="img" aria-label="World map with a pin on each country I have visited">
          <g>
            {shapes.map((s) => (
              <path key={s.id} d={s.d} className={visited.includes(s.id) ? "land visited" : "land"} />
            ))}
          </g>
          {pins.map((p) => {
            const on = (pinned ?? active) === p.name;
            return (
              <g
                key={p.name}
                className={`pin ${on ? "is-on" : ""}`}
                transform={`translate(${p.x} ${p.y}) scale(${Math.max(0.25, k)})`}
                tabIndex={0}
                role="button"
                aria-label={`${p.name}: show photos`}
                aria-pressed={pinned === p.name}
                onMouseEnter={() => setActive(p.name)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(p.name)}
                onBlur={() => setActive(null)}
                onClick={() => setPinned((cur) => (cur === p.name ? null : p.name))}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setPinned((cur) => (cur === p.name ? null : p.name));
                  }
                }}
              >
                <path d="M0 0 C-9 -11 -9 -24 0 -24 C9 -24 9 -11 0 0Z" />
                <circle cy="-16" r="3.4" className="pin-dot" />
              </g>
            );
          })}
        </svg>
      </div>

      <aside className="travel-panel" aria-live="polite">
        {current ? (
          <>
            <h2>{current.name}</h2>
            {current.note && <p className="muted">{current.note}</p>}
            {current.photos.length > 0 ? (
              <ul className="travel-thumbs">
                {current.photos.map((ph) => (
                  <li key={ph.src}>
                    <Image src={ph.src} alt={ph.caption ?? `${ph.place}, ${current.name}`} width={400} height={300} sizes="160px" />
                    <span>
                      {ph.place}, {ph.date}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="travel-empty">Photos from {current.name} are coming soon.</p>
            )}
            {pinned && (
              <button className="travel-clear" onClick={() => setPinned(null)}>
                Close
              </button>
            )}
          </>
        ) : (
          <>
            <h2>
              {countries.length} countries so far
            </h2>
            <p className="muted">Hover over a pin to see photos from that country. Click a pin to keep it open.</p>
            <ul className="travel-list">
              {countries.map((c) => (
                <li key={c.name}>
                  <button onClick={() => setPinned(c.name)}>
                    {c.name}
                    <span>{c.photos.length} photos</span>
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
        <Link href="/travel/gallery" className="travel-gallery-link">
          See every photo
        </Link>
      </aside>
    </div>
  );
}
