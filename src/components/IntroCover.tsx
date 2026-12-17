"use client";

import { useLayoutEffect, useState } from "react";
import Grain from "./Grain";

/** Arriving from the laptop: the screen starts solid black, then the black closes down
 *  onto the video's frame and the film plays. Visiting /work directly skips this. */
export default function IntroCover() {
  const [inset, setInset] = useState<string | null>(null);
  const [show, setShow] = useState(false);
  const [grain, setGrain] = useState<"on" | "fading" | "off">("off");

  useLayoutEffect(() => {
    let flag = false;
    try {
      // Cleared only when the intro finishes: in development React runs this effect
      // twice, and clearing it here left the black cover stuck on screen.
      flag = sessionStorage.getItem("ej-intro") === "1";
    } catch {}
    if (!flag) return;
    window.__ejIntroPending = true;
    document.documentElement.style.overflow = "";
    window.scrollTo(0, 0);
    setShow(true);
    setGrain("on");
    const ids: number[] = [];
    ids.push(
      window.setTimeout(() => {
        const v = document.querySelector("[data-hero-video]");
        if (!v) return;
        const r = v.getBoundingClientRect();
        setInset(`${r.top}px ${window.innerWidth - r.right}px ${window.innerHeight - r.bottom}px ${r.left}px`);
      }, 120),
      window.setTimeout(() => {
        try {
          sessionStorage.removeItem("ej-intro");
        } catch {}
        window.__ejIntroPending = false;
        window.dispatchEvent(new Event("ej:intro-play"));
        setShow(false);
        setGrain("fading");
      }, 760),
      // the grain lingers over the video while 정아인 flickers on, then fades away
      window.setTimeout(() => setGrain("off"), 2600),
    );
    // Safety net: never leave the cover up.
    ids.push(window.setTimeout(() => setShow(false), 3000));
    return () => ids.forEach(clearTimeout);
  }, []);

  const clip = { clipPath: `inset(${inset ?? "0px 0px 0px 0px"})` };
  return (
    <>
      {show && <div className={`intro-cover ${inset ? "is-shrinking" : ""}`} style={clip} aria-hidden="true" />}
      {grain !== "off" && (
        <Grain className={`grain-intro ${inset ? "is-shrinking" : ""} ${grain === "fading" ? "is-fading" : ""}`} style={clip} />
      )}
    </>
  );
}
