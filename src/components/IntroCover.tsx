"use client";

import { useLayoutEffect, useState } from "react";

/** Arriving from the laptop: the screen starts solid black, then the black closes down
 *  onto the video's frame and the film plays. Visiting /work directly skips this. */
export default function IntroCover() {
  const [inset, setInset] = useState<string | null>(null);
  const [show, setShow] = useState(false);

  useLayoutEffect(() => {
    let flag = false;
    try {
      flag = sessionStorage.getItem("ej-intro") === "1";
      sessionStorage.removeItem("ej-intro");
    } catch {}
    if (!flag) return;
    window.__ejIntroPending = true;
    window.scrollTo(0, 0);
    setShow(true);
    const ids: number[] = [];
    ids.push(
      window.setTimeout(() => {
        const v = document.querySelector("[data-hero-video]");
        if (!v) return;
        const r = v.getBoundingClientRect();
        setInset(`${r.top}px ${window.innerWidth - r.right}px ${window.innerHeight - r.bottom}px ${r.left}px`);
      }, 250),
      window.setTimeout(() => {
        window.__ejIntroPending = false;
        window.dispatchEvent(new Event("ej:intro-play"));
        setShow(false);
      }, 1150),
    );
    return () => ids.forEach(clearTimeout);
  }, []);

  if (!show) return null;
  return (
    <div
      className={`intro-cover ${inset ? "is-shrinking" : ""}`}
      style={{ clipPath: `inset(${inset ?? "0px 0px 0px 0px"})` }}
      aria-hidden="true"
    />
  );
}
