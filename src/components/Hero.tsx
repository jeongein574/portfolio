"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { stickers } from "@/content";
import type { SceneApi } from "./LaptopScene";
import { LogoFlicker } from "./Motion";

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

type Anchor = { id: string; x: number; y: number };

const GAP = 22; // distance between the cursor and the bubble
const EDGE = 12; // keep this far from the window edges

/** A speech bubble next to the cursor that flips sides to stay on screen. */
function StickerBubble({ anchor, pinned, onClose }: { anchor: Anchor; pinned: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [place, setPlace] = useState<{ left: number; top: number; side: "left" | "right"; tailY: number } | null>(null);
  const s = stickers.find((x) => x.id === anchor.id)!;

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const w = el.offsetWidth;
    const h = el.offsetHeight;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    // Prefer the right of the cursor; flip left when it would run off screen.
    const side: "left" | "right" = anchor.x + GAP + w + EDGE > vw ? "left" : "right";
    let left = side === "right" ? anchor.x + GAP : anchor.x - GAP - w;
    left = Math.max(EDGE, Math.min(vw - w - EDGE, left));
    // Centre vertically on the cursor, clamped to the window.
    let top = anchor.y - h / 2;
    top = Math.max(EDGE + 56, Math.min(vh - h - EDGE, top));
    const tailY = Math.max(22, Math.min(h - 22, anchor.y - top));
    setPlace({ left, top, side, tailY });
  }, [anchor.x, anchor.y, anchor.id]);

  return (
    <div
      ref={ref}
      className={`bubble ${pinned ? "is-pinned" : ""} ${place ? "is-placed" : ""} tail-${place?.side ?? "right"}`}
      style={{ left: place?.left ?? -9999, top: place?.top ?? -9999, ["--tail-y" as string]: `${place?.tailY ?? 40}px` }}
      role={pinned ? "dialog" : "tooltip"}
      aria-labelledby="bubble-title"
    >
      {pinned && (
        <button className="bubble-close" onClick={onClose} aria-label="Close">
          ×
        </button>
      )}
      <h2 id="bubble-title">{s.title}</h2>
      <p className="bubble-sub">{s.subtitle}</p>
      <ul>
        {s.lines.map((l) => (
          <li key={l}>{l}</li>
        ))}
      </ul>
      {s.link &&
        (pinned ? (
          <Link href={s.link.href} className="bubble-link" onClick={onClose}>
            {s.link.label}
          </Link>
        ) : (
          <p className="bubble-hint">Click the sticker to keep this open</p>
        ))}
    </div>
  );
}

export default function Hero() {
  const wrap = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const api = useRef<SceneApi | null>(null);
  const [p, setP] = useState(0);
  const [hovered, setHovered] = useState<Anchor | null>(null);
  const [pinned, setPinned] = useState<Anchor | null>(null);
  const coarse = useCoarsePointer();
  const router = useRouter();
  useEffect(() => {
    router.prefetch("/work");
  }, [router]);
  const [flicker, setFlicker] = useState<"idle" | "locked" | "playing">("idle");

  useEffect(() => {
    document.documentElement.style.overflow = flicker !== "idle" ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [flicker]);

  // Scrolling only opens the lid (the first half of the animation). Once it is fully open,
  // the page holds for a moment, then zooms into the screen by itself, flickers and opens the site.
  const auto = useRef(false);
  const startAuto = useCallback(() => {
    if (auto.current) return;
    auto.current = true;
    setPinned(null);
    setHovered(null);
    setFlicker("locked");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      router.push("/work");
      return;
    }
    const HOLD = 550;
    const ZOOM = 1500;
    const t0 = performance.now() + HOLD;
    const from = progress.current;
    const easeInOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
    const step = (now: number) => {
      const k = Math.min(1, Math.max(0, (now - t0) / ZOOM));
      const v = from + (1 - from) * easeInOut(k);
      progress.current = v;
      setP(v);
      if (k < 1) requestAnimationFrame(step);
      else setFlicker("playing");
    };
    requestAnimationFrame(step);
  }, [router]);

  // After the flicker the screen is black: go to the Work page, which closes the black onto the video.
  const finishFlicker = useCallback(() => {
    try {
      sessionStorage.setItem("ej-intro", "1");
    } catch {}
    router.push("/work");
  }, [router]);

  // Scroll position through the tall hero wrapper opens the lid.
  useEffect(() => {
    // Coming back to this page always starts with the laptop closed.
    window.scrollTo(0, 0);
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = wrap.current;
      if (!el || auto.current) return;
      const total = el.offsetHeight - window.innerHeight;
      const s = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / total));
      const v = s * 0.5;
      progress.current = v;
      setP(v);
      if (s >= 0.97) startAuto();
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
  }, [startAuto]);

  useEffect(() => {
    if (p > 0.02) {
      setPinned(null);
      setHovered(null);
    }
  }, [p]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPinned(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const onHover = useCallback((id: string | null, x?: number, y?: number) => {
    setHovered(id && x !== undefined && y !== undefined ? { id, x, y } : null);
  }, []);
  const onPick = useCallback((id: string, x: number, y: number) => {
    setPinned((cur) => (cur?.id === id ? null : { id, x, y }));
  }, []);

  const interactive = p < 0.015 && !coarse;
  const stickersClickable = p < 0.015;
  // A pinned bubble wins; otherwise show the one under the cursor.
  const bubble = pinned ?? hovered;

  const openLaptop = () => {
    const el = wrap.current;
    if (!el) return;
    window.scrollTo({ top: el.offsetTop + (el.offsetHeight - window.innerHeight), behavior: "smooth" });
  };

  return (
    <div ref={wrap} className="hero3d" aria-label="Interactive laptop">
      <div className="hero3d-stage" onClick={(e) => e.target === e.currentTarget && setPinned(null)}>
        <LaptopScene
          progress={progress}
          interactive={interactive || (coarse && stickersClickable)}
          onPick={onPick}
          onHover={coarse ? () => {} : onHover}
          apiRef={api}
        />

        <div className={`hero3d-ui ${p > 0.02 ? "is-hidden" : ""}`}>
          <p className="hero3d-hint">
            {coarse ? "Tap a sticker, or scroll to open the laptop." : "Hover over a sticker. Drag to turn, right-drag to move. Scroll to open."}
          </p>
          <div className="hero3d-tools">
            {!coarse && (
              <>
                <button onClick={() => api.current?.zoom(0.8)} aria-label="Zoom in">
                  +
                </button>
                <button onClick={() => api.current?.zoom(1.25)} aria-label="Zoom out">
                  −
                </button>
                <button onClick={() => api.current?.reset()}>Reset view</button>
              </>
            )}
            <button className="primary" onClick={openLaptop}>
              Open laptop
            </button>
          </div>
        </div>

        {bubble && <StickerBubble key={bubble.id + (pinned ? "-pin" : "")} anchor={bubble} pinned={!!pinned} onClose={() => setPinned(null)} />}

        <div className="hero3d-fade" style={{ opacity: Math.max(0, (p - 0.86) / 0.12) }} aria-hidden="true" />
        {flicker === "playing" && <LogoFlicker onDone={finishFlicker} />}
      </div>
    </div>
  );
}
