"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import type { Photo } from "@/photos";

/** The photos wrapped around a slowly turning cylinder, seen a little from above,
 *  so their tops and bottoms curve with it. Drag to spin; click a photo to open it. */

const H = 1; // photo height in scene units
// how strongly the edges of the frame bend; set per screen shape in Rig
const lens = { value: 0.32 };

// A fish-eye lens, done per vertex: points far from the centre of the frame
// are pulled in, so straight edges bow and the middle of the drum bulges.
function fisheye(m: THREE.Material) {
  m.customProgramCacheKey = () => "fisheye";
  m.onBeforeCompile = (shader) => {
    shader.uniforms.uLens = lens;
    shader.vertexShader = "uniform float uLens;\n" + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace(
      "#include <project_vertex>",
      `#include <project_vertex>
      {
        vec2 ndc = gl_Position.xy / gl_Position.w;
        float r2 = dot(ndc, ndc);
        ndc *= 1.0 / (1.0 + uLens * r2);
        // and squeeze the height toward the sides, so the middle is tall and the ends are short
        ndc.y *= 1.0 / (1.0 + uLens * 1.2 * ndc.x * ndc.x);
        gl_Position.xy = ndc * gl_Position.w;
      }`,
    );
  };
  return m;
}
const GAP = 0.06;

function Ring({ photos, onHover }: { photos: Photo[]; onHover: (i: number | null) => void }) {
  const group = useRef<THREE.Group>(null!);
  const textures = useTexture(photos.map((p) => `/photos/${p.file}`));
  const { gl } = useThree();

  // materials made with the lens built in from the start
  const mats = useMemo(
    () =>
      textures.map((t) => ({
        front: fisheye(new THREE.MeshBasicMaterial({ map: t, side: THREE.FrontSide, toneMapped: false })),
        back: fisheye(new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide, color: "#3a3a3a", toneMapped: false })),
      })),
    [textures],
  );
  useEffect(() => () => mats.forEach((m) => (m.front.dispose(), m.back.dispose())), [mats]);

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
  const state = useRef({ vel: -0.07, dragging: false, lastX: 0, hover: false, moved: 0 });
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
      const d = (dx / el.clientWidth) * 1.3;
      group.current.rotation.y += d;
      s.vel = Math.max(-1.2, Math.min(1.2, d * 40));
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
    const target = s.hover || reduce ? 0 : -0.07;
    s.vel += (target - s.vel) * Math.min(1, dt * 0.9);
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
              <cylinderGeometry args={[layout.R, layout.R, H, 48, 12, true, start, len]} />
              <primitive object={mats[i].front} attach="material" />
            </mesh>
            {/* inside, seen through the gaps on the far side: dimmed */}
            <mesh raycast={() => null}>
              <cylinderGeometry args={[layout.R * 0.999, layout.R * 0.999, H, 48, 12, true, start, len]} />
              <primitive object={mats[i].back} attach="material" />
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
    // eye level with the middle of the drum and a wide lens, so it bulges toward you;
    // close enough that the drum is wider than the frame and its ends never show
    const cam = camera as THREE.PerspectiveCamera;
    const aspect = size.width / size.height;
    // stand back by a set amount, then pick the lens so the drum's ends stay just outside the frame
    lens.value = aspect < 1.4 ? 0.035 : 0.045;
    const dist = R * (aspect < 1.4 ? 1.55 : 1.3);
    const tanH = R / (dist * 1.02 * (1 + lens.value));
    cam.fov = THREE.MathUtils.radToDeg(2 * Math.atan(tanH / aspect));
    cam.position.set(0, 0, dist);
    cam.lookAt(0, 0, 0);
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
  const photos = useMemo(() => (wide ? Array.from({ length: 3 }, () => list).flat() : list), [list, wide]);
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
