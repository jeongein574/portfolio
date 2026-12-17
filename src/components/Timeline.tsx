"use client";

import { useEffect, useRef, useState } from "react";

type Place = { place: string; country: string; when: string; note: string };

/** Where I've lived. As you scroll, the big name on the left follows the stop you're on. */
export default function Timeline({ places }: { places: Place[] }) {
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

  return (
    <section className="timeline pad" aria-labelledby="tl-h">
      <h2 id="tl-h" className="statement-h tl-h">Where I’ve lived</h2>
      <div className="tl-grid">
        <div className="tl-sticky" aria-hidden="true">
          <span className="tl-count">
            {String(current + 1).padStart(2, "0")} / {String(places.length).padStart(2, "0")}
          </span>
          <span key={current} className="tl-big">{places[current].place}</span>
        </div>
        <ol className="tl-list">
          {places.map((p, i) => (
            <li
              key={p.place}
              data-i={i}
              ref={(el) => {
                refs.current[i] = el;
              }}
              className={i === current ? "is-on" : i < current ? "is-past" : ""}
            >
              <span className="tl-dot" aria-hidden="true" />
              <h3>{p.place}</h3>
              {(p.country || p.when || p.note) && (
                <p className="grey">{[p.country, p.note, p.when].filter(Boolean).join(", ")}</p>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
