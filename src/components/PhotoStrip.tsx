import Image from "next/image";
import type { Photo } from "@/photos";

/** A row of photos drifting slowly from right to left. The list is drawn twice
 *  so the loop has no seam; hovering pauses it. */
export default function PhotoStrip({ photos }: { photos: Photo[] }) {
  const row = (copy: number) =>
    photos.map((p, i) => (
      <li key={`${copy}-${p.file}`} aria-hidden={copy === 1 || undefined}>
        <a href={p.href} target="_blank" rel="noreferrer" tabIndex={copy === 1 ? -1 : undefined}>
          <Image src={`/photos/${p.file}`} alt={p.label} width={p.w} height={p.h} sizes="320px" />
          <span>{String(i + 1).padStart(2, "0")} {p.label}</span>
        </a>
      </li>
    ));
  return (
    <div className="strip" style={{ "--strip-time": `${Math.max(40, photos.length * 7)}s` } as React.CSSProperties}>
      <ul className="strip-track">
        {row(0)}
        {row(1)}
      </ul>
    </div>
  );
}
