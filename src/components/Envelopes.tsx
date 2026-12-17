"use client";

import Image from "next/image";
import { useState } from "react";
import type { Role } from "@/content";

/** At CMU: each role is an envelope. The arrow at the bottom opens it and the
 *  photos slide out as postcards. */
export default function Envelopes({ roles }: { roles: Role[] }) {
  const [open, setOpen] = useState<Record<string, boolean>>({});
  return (
    <ol className="envelopes">
      {roles.map((r, i) => {
        const isOpen = !!open[r.org];
        const n = r.photos?.length ?? 0;
        return (
          <li key={r.org} className={`env k${i} ${isOpen ? "is-open" : ""}`} style={{ ["--n" as string]: n }}>
            <div className="env-body">
              <span className="env-flap" aria-hidden="true" />
              <span className="lab-when">{r.when}</span>
              <h3>{r.org}</h3>
              <p className="env-role">{r.title}</p>
              <ul className="lab-points">
                {r.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
              {n > 0 && (
                <button
                  type="button"
                  className="env-toggle"
                  aria-expanded={isOpen}
                  aria-label={isOpen ? `Put the ${r.org} photos back` : `Open ${r.org} photos`}
                  onClick={() => setOpen((o) => ({ ...o, [r.org]: !o[r.org] }))}
                >
                  <svg viewBox="0 0 14 8" aria-hidden="true">
                    <path d="M1 1l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              )}
            </div>
            {n > 0 && (
              <div className="env-cards" aria-hidden={!isOpen}>
                {r.photos!.map((ph, j) => {
                  const card = (
                    <Image src={ph.src} alt={ph.alt} width={ph.w} height={ph.h} sizes="(max-width: 760px) 70vw, 22vw" />
                  );
                  return (
                    <figure key={ph.src} className="postcard" style={{ ["--j" as string]: j }}>
                      {ph.href ? (
                        <a href={ph.href} target="_blank" rel="noreferrer" tabIndex={isOpen ? 0 : -1}>
                          {card}
                        </a>
                      ) : (
                        card
                      )}
                    </figure>
                  );
                })}
              </div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
