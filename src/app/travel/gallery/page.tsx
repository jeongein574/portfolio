import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { countries } from "@/travel";

export const metadata: Metadata = { title: "Travel photos | Ein Jeong" };

export default function GalleryPage() {
  const withPhotos = countries.filter((c) => c.photos.length > 0);
  return (
    <main className="page pad">
      <h1 className="statement page-title">
        Photos. <span className="grey">Everything from the travel log, by country, with where and when.</span>
      </h1>
      <p className="page-back"><Link href="/travel">Back to the map</Link></p>

      {withPhotos.length > 0 && (
        <nav className="gallery-jump" aria-label="Countries">
          {withPhotos.map((c) => (
            <a key={c.name} href={`#${c.iso}`}>{c.name}</a>
          ))}
        </nav>
      )}

      {withPhotos.length === 0 && (
        <p className="travel-empty gallery-empty">
          No photos yet. Add them in src/travel.ts and they’ll show up here with their date and location.
        </p>
      )}

      {withPhotos.map((c) => (
        <section key={c.name} id={c.iso} className="gallery-country" aria-labelledby={`h-${c.iso}`}>
          <h2 id={`h-${c.iso}`} className="group-h">{c.name}</h2>
          <ul className="gallery-grid">
            {c.photos.map((p) => (
              <li key={p.src}>
                <figure>
                  <Image src={p.src} alt={p.caption ?? `${p.place}, ${c.name}`} width={900} height={1100} sizes="(max-width: 760px) 50vw, 25vw" />
                  <figcaption>
                    <span>{p.place}, {c.name}</span>
                    <time>{p.date}</time>
                    {p.caption && <span className="muted">{p.caption}</span>}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
