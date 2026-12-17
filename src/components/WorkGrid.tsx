"use client";

import Image from "next/image";
import { useState } from "react";
import type { Project } from "@/content";
import { HashRing, RaftLogs, MapPins } from "./visuals";
import { Reveal } from "./Motion";

const FOCUS = ["All", "Systems", "AI", "Product", "Operations", "Web"];

// what goes on top of each background colour (from the palette card)
const ON: Record<string, string> = {
  "#df653f": "#95dada", // lagoon on coral
  "#3a2f2b": "#f9f6bd", // butter on espresso
  "#95dada": "#3a2f2b", // espresso on lagoon
  "#f9f6bd": "#cfd78c", // citron on butter
  "#cfd78c": "#700143", // purple on citron
  "#700143": "#f9f6bd", // butter on purple
};

export default function WorkGrid({ projects }: { projects: Project[] }) {
  const [focus, setFocus] = useState("All");
  const shown = projects.filter((p) => focus === "All" || p.tags.some((t) => t.includes(focus)));
  return (
    <>
      <div className="work-head">
        <h2 className="statement-h">Selected<br />work</h2>
        <a className="grey work-all" href="#experience">Experience below</a>
        <div className="work-filter">
          <span>Focus</span>
          <ul>
            {FOCUS.map((f) => (
              <li key={f}>
                <button className={f === focus ? "is-on" : ""} aria-pressed={f === focus} onClick={() => setFocus(f)}>
                  {f}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="work-grid">
        {shown.map((p, i) => (
          <article key={p.slug} className={`work-item w${i % 4}`}>
            <Reveal className="work-media" >
              <div className={`work-tile ${typeof p.visual === "object" ? "is-shot" : ""}`} style={{ backgroundColor: p.color, color: ON[p.color.toLowerCase()] ?? "#fff", ["--tile" as string]: p.color, ["--dot" as string]: p.dot }}>
                {p.visual === "ring" && <HashRing />}
                {p.visual === "raft" && <RaftLogs />}
                {!p.visual && <MapPins />}
                {typeof p.visual === "object" && (
                  <Image src={p.visual.src} alt={p.visual.alt} width={1400} height={760} sizes="(max-width: 760px) 100vw, 50vw" />
                )}
              </div>
            </Reveal>
            <div className="work-cap">
              <h3>{p.name}</h3>
              <p>{p.what}</p>
              <ul className="pills">
                {p.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <details className="work-more">
                <summary>Details</summary>
                {p.context && <p className="grey">{p.context}</p>}
                <p>{p.body}</p>
                {p.links && (
                  <p className="work-links">
                    {p.links.map((l) => (
                      <a key={l.href} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
                    ))}
                  </p>
                )}
              </details>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
