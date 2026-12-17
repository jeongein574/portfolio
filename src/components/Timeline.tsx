"use client";

import { useEffect, useRef, useState } from "react";
import type { Outline } from "@/lib/countryOutlines";

type Place = { place: string; country: string; from: number; to: number | null; note: string };

const span = (p: Place) => `${p.from} – ${p.to ?? "now"}`;
const years = (p: Place) => (p.to ? `${p.to - p.from} years` : "Next");

/** Where I've lived. The big name, years and country outline follow the stop you're on. */
export default function Timeline({ places, outlines }: { places: Place[]; outlines: Outline[] }) {
  const [current, setCurrent] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setCurrent(Number((e.target as HTMLElement).dataset.i));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const p = places[current];
  const o = outlines[current];
  const last = places[places.length - 1].from + 2;

  return (
    <section className="timeline pad" aria-labelledby="tl-h">
      <h2 id="tl-h" className="statement-h tl-h">Where I’ve lived</h2>

      {/* stays at the top while you scroll; the lit box follows where you are, and each box jumps there */}
      <nav className="tl-bar" aria-label="Jump to a place">
        {places.map((q, i) => (
          <button
            key={q.place}
            type="button"
            className={i === current ? "is-on" : i < current ? "is-past" : ""}
            style={{ flexGrow: (q.to ?? last) - q.from }}
            onClick={() => refs.current[i]?.scrollIntoView({ block: "center" })}
            aria-current={i === current ? "true" : undefined}
          >
            <span className="tl-bar-label">
              {q.place} <em>{q.from}</em>
            </span>
            <span className="tl-bar-fill" />
          </button>
        ))}
      </nav>

      <div className="tl-grid">
        <div className="tl-sticky" aria-hidden="true">
          <svg key={`map-${current}`} className="tl-outline" viewBox="0 0 400 400">
            <path d={o.d} />
            <circle cx={o.x} cy={o.y} r="7" className="tl-pin" />
            <circle cx={o.x} cy={o.y} r="7" className="tl-pulse" />
          </svg>
          <div key={`txt-${current}`} className="tl-text">
            <span className="tl-count">
              {String(current + 1).padStart(2, "0")} / {String(places.length).padStart(2, "0")}
            </span>
            <span className="tl-big">{p.place}</span>
            <span className="tl-meta">
              {p.country}
              {p.note && <> · {p.note}</>}
            </span>
          </div>
        </div>
        <ol className="tl-list">
          {places.map((q, i) => (
            <li
              key={q.place}
              data-i={i}
              ref={(el) => {
                refs.current[i] = el;
              }}
              className={i === current ? "is-on" : i < current ? "is-past" : ""}
            >
              <span className="tl-dot" aria-hidden="true" />
              <p className="tl-years">{span(q)}</p>
              <h3>{q.place}</h3>
              <p className="grey">
                {q.country}, {years(q)}
                {q.note && `, ${q.note}`}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
