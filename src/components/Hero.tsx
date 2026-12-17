"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { stickers } from "@/content";
import type { SceneApi } from "./LaptopScene";

const LaptopScene = dynamic(() => import("./LaptopScene"), { ssr: false });

function useCoarsePointer() {
  const [coarse, setCoarse] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(pointer: coarse)");
    setCoarse(mq.matches);
    const on = () => setCoarse(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return coarse;
}

function IntroVideo({ onDone }: { onDone: () => void }) {
  const [leaving, setLeaving] = useState(false);
  const finish = useCallback(() => {
    setLeaving(true);
    try {
      sessionStorage.setItem("ej-intro-seen", "1");
    } catch {}
    setTimeout(onDone, 700);
  }, [onDone]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && finish();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [finish]);

  return (
    <div className={`intro ${leaving ? "is-leaving" : ""}`} aria-label="Intro animation">
      <video src="/intro.mp4" poster="/intro-end.jpg" autoPlay muted playsInline onEnded={finish} onError={finish} />
      <button className="intro-skip" onClick={finish}>
        Skip intro
      </button>
    </div>
  );
}

export default function Hero() {
  const wrap = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const api = useRef<SceneApi | null>(null);
  const [p, setP] = useState(0);
  const [intro, setIntro] = useState<"pending" | "playing" | "done">("pending");
  const [picked, setPicked] = useState<string | null>(null);
  const [exploring, setExploring] = useState(false);
  const coarse = useCoarsePointer();

  // Play the intro once per visit; skip it for people who prefer less motion.
  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("ej-intro-seen") === "1";
    } catch {}
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setIntro(seen || reduce || window.scrollY > 10 ? "done" : "playing");
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = intro === "playing" || exploring ? "hidden" : "";
  }, [intro, exploring]);

  // Scroll progress through the tall hero wrapper drives the lid and camera.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = wrap.current;
      if (!el) return;
      const total = el.offsetHeight - window.innerHeight;
      const v = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / total));
      progress.current = v;
      setP(v);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (p > 0.02) setPicked(null);
  }, [p]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPicked(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const sticker = stickers.find((s) => s.id === picked);
  const interactive = p < 0.015 && (!coarse || exploring);
  const stickersClickable = p < 0.015;

  const openLaptop = () => {
    const el = wrap.current;
    if (!el) return;
    setExploring(false);
    window.scrollTo({ top: el.offsetTop + (el.offsetHeight - window.innerHeight), behavior: "smooth" });
  };

  return (
    <>
      {intro === "playing" && <IntroVideo onDone={() => setIntro("done")} />}
      <div ref={wrap} className="hero3d" aria-label="Interactive laptop">
        <div className="hero3d-stage">
          {intro !== "pending" && (
            <LaptopScene
              progress={progress}
              interactive={interactive || (coarse && stickersClickable)}
              onPick={setPicked}
              apiRef={api}
            />
          )}

          <div className={`hero3d-ui ${p > 0.02 ? "is-hidden" : ""}`}>
            <p className="hero3d-hint">
              {coarse
                ? exploring
                  ? "Drag to turn, pinch with two fingers to move. Tap a sticker."
                  : "Tap a sticker, or scroll to open the laptop."
                : "Drag to turn, right-drag to move, click a sticker. Scroll to open."}
            </p>
            <div className="hero3d-tools">
              {coarse && (
                <button onClick={() => setExploring((v) => !v)} aria-pressed={exploring}>
                  {exploring ? "Done" : "Turn it around"}
                </button>
              )}
              <button onClick={() => api.current?.zoom(0.8)} aria-label="Zoom in">
                +
              </button>
              <button onClick={() => api.current?.zoom(1.25)} aria-label="Zoom out">
                −
              </button>
              <button onClick={() => api.current?.reset()}>Reset view</button>
              <button className="primary" onClick={openLaptop}>
                Open laptop
              </button>
            </div>
          </div>

          {sticker && (
            <div className="sticker-card" role="dialog" aria-labelledby="sticker-card-title">
              <button className="sticker-close" onClick={() => setPicked(null)} aria-label="Close">
                ×
              </button>
              <h2 id="sticker-card-title">{sticker.title}</h2>
              <p className="sticker-sub">{sticker.subtitle}</p>
              <ul>
                {sticker.lines.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
              {sticker.link && (
                <Link href={sticker.link.href} className="sticker-link" onClick={() => setPicked(null)}>
                  {sticker.link.label}
                </Link>
              )}
            </div>
          )}

          <div className="hero3d-fade" style={{ opacity: Math.max(0, (p - 0.82) / 0.18) }} aria-hidden="true" />
        </div>
      </div>
    </>
  );
}
