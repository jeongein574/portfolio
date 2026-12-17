"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import type { Photo } from "@/photos";

/** The photos wrapped around a slowly turning cylinder, seen a little from above,
 *  so their tops and bottoms curve with it. Drag to spin; click a photo to open it. */

const H = 1; // photo height in scene units
const GAP = 0.06;

function Ring({ photos, onHover }: { photos: Photo[]; onHover: (i: number | null) => void }) {
  const group = useRef<THREE.Group>(null!);
  const textures = useTexture(photos.map((p) => `/photos/${p.file}`));
  const { gl } = useThree();

  const layout = useMemo(() => {
    const widths = photos.map((p) => (p.w / p.h) * H);
    const total = widths.reduce((a, w) => a + w + GAP, 0);
    const R = total / (2 * Math.PI);
    let acc = 0;
    const segs = widths.map((w) => {
      const start = (acc / total) * Math.PI * 2;
      const len = (w / total) * Math.PI * 2;
      acc += w + GAP;
      return { start, len };
    });
    return { R, segs };
  }, [photos]);

  useEffect(() => {
    textures.forEach((t) => {
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = gl.capabilities.getMaxAnisotropy();
      t.needsUpdate = true;
    });
  }, [textures, gl]);

  // spin: slow cruise right to left, drag to throw it, slows to a stop on hover
  const state = useRef({ vel: -0.12, dragging: false, lastX: 0, hover: false, moved: 0 });
  useEffect(() => {
    const el = gl.domElement;
    const s = state.current;
    const down = (e: PointerEvent) => {
      s.dragging = true;
      s.lastX = e.clientX;
      s.moved = 0;
    };
    const move = (e: PointerEvent) => {
      if (!s.dragging) return;
      const dx = e.clientX - s.lastX;
      s.lastX = e.clientX;
      s.moved += Math.abs(dx);
      const d = (dx / el.clientWidth) * 3.2;
      group.current.rotation.y += d;
      s.vel = d * 60;
    };
    const up = () => (s.dragging = false);
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => {
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, [gl]);

  const reduce = useMemo(() => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches, []);
  useFrame((_, dt) => {
    const s = state.current;
    if (s.dragging) return;
    const target = s.hover || reduce ? 0 : -0.12;
    s.vel += (target - s.vel) * Math.min(1, dt * 1.2);
    group.current.rotation.y += s.vel * dt;
  });

  return (
    <group ref={group} rotation={[0, 0, 0]}>
      {photos.map((p, i) => {
        const { start, len } = layout.segs[i];
        return (
          <group key={`${p.file}-${i}`}>
            {/* outside: the photo */}
            <mesh
              onPointerOver={(e) => {
                e.stopPropagation();
                state.current.hover = true;
                onHover(i);
                document.body.style.cursor = "pointer";
              }}
              onPointerOut={() => {
                state.current.hover = false;
                onHover(null);
                document.body.style.cursor = "";
              }}
              onClick={(e) => {
                e.stopPropagation();
                if (state.current.moved < 6) window.open(p.href, "_blank", "noopener");
              }}
            >
              <cylinderGeometry args={[layout.R, layout.R, H, 48, 1, true, start, len]} />
              <meshBasicMaterial map={textures[i]} side={THREE.FrontSide} toneMapped={false} />
            </mesh>
            {/* inside, seen through the gaps on the far side: dimmed */}
            <mesh raycast={() => null}>
              <cylinderGeometry args={[layout.R * 0.999, layout.R * 0.999, H, 48, 1, true, start, len]} />
              <meshBasicMaterial map={textures[i]} side={THREE.BackSide} color="#3a3a3a" toneMapped={false} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function Rig({ R }: { R: number }) {
  const { camera, size } = useThree();
  useEffect(() => {
    // close enough that the drum is wider than the frame, so its ends never show
    const cam = camera as THREE.PerspectiveCamera;
    const aspect = size.width / size.height;
    cam.fov = aspect < 1.4 ? 46 : 30;
    const tanH = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)) * aspect;
    const dist = R / (tanH * 1.1);
    cam.position.set(0, dist * 0.12, dist);
    cam.lookAt(0, -1.25, 0);
    cam.updateProjectionMatrix();
  }, [camera, size, R]);
  return null;
}

export default function PhotoStrip({ photos: list }: { photos: Photo[] }) {
  const [hover, setHover] = useState<number | null>(null);
  const [inView, setInView] = useState(false);
  const [wide, setWide] = useState(true);
  const wrap = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const fit = () => setWide(window.innerWidth >= 760);
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);
  // on wide screens every photo goes around three times, which makes the drum much bigger
  const photos = useMemo(() => (wide ? [...list, ...list, ...list] : list), [list, wide]);
  const R = useMemo(() => photos.reduce((a, p) => a + (p.w / p.h) * H + GAP, 0) / (2 * Math.PI), [photos]);

  useEffect(() => {
    const io = new IntersectionObserver(([en]) => setInView(en.isIntersecting), { rootMargin: "200px" });
    if (wrap.current) io.observe(wrap.current);
    return () => io.disconnect();
  }, []);

  return (
    <div className="cyl" ref={wrap}>
      <Canvas
        frameloop={inView ? "always" : "never"}
        dpr={[1, 2]}
        camera={{ fov: 30, near: 0.1, far: 100 }}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <Ring photos={photos} onHover={setHover} />
        </Suspense>
        <Rig R={R} />
      </Canvas>
      <p className="cyl-label" aria-live="polite">
        {hover !== null ? `${String((hover % list.length) + 1).padStart(2, "0")} ${photos[hover].label}` : "Drag to spin"}
      </p>
      <ul className="sr-only">
        {list.map((p) => (
          <li key={p.file}>
            <a href={p.href}>{p.label}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
