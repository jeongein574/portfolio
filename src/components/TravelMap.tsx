"use client";

import Image from "next/image";
import { site } from "@/content";
import { useState } from "react";
import type { Country } from "@/travel";

export type MapShape = { id: string; d: string };
export type MapPin = { name: string; x: number; y: number; region: string };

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
  const pinScale = (vb[2] / width) * 1.1; // pins shrink with the zoom so neighbours don't overlap
  const regionOf = (name: string) => pins.find((p) => p.name === name)?.region ?? "World";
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
            const world = region === "World";
            // In the world view crowded areas (Europe) are dots that zoom in when clicked.
            const crowded = world && p.region !== "World" && pins.filter((q) => q.region === p.region).length > 3;
            const choose = () => {
              if (crowded) {
                setRegion(p.region);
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
                aria-label={crowded ? `${p.name}: zoom to ${p.region}` : `${p.name}: show photos`}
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
                {world ? (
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
                  <button
                    onClick={() => {
                      setRegion(regionOf(c.name));
                      setPinned(c.name);
                    }}
                  >
                    {c.name}
                    <span>{c.photos.length} photos</span>
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
        <a href={site.instagram} target="_blank" rel="noreferrer" className="travel-gallery-link">
          More photos on Instagram
        </a>
      </aside>
    </div>
  );
}
