"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, OrbitControls, RoundedBox, useTexture } from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { stickers, type Sticker } from "@/content";

// Laptop dimensions in scene units
const W = 3.2; // width
const D = 2.2; // depth of base and lid
const BASE_H = 0.12;
const LID_T = 0.07;
const OPEN_ANGLE = THREE.MathUtils.degToRad(108);

const ALUMINUM = "#d6d5d2";
const CLOSED_CAM = new THREE.Vector3(0.4, 4.6, 3.9);
const CLOSED_TARGET = new THREE.Vector3(0, 0.15, 0.15);

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export type SceneApi = { zoom: (factor: number) => void; reset: () => void };

type Props = {
  progress: MutableRefObject<number>;
  interactive: boolean;
  onPick: (id: string, x: number, y: number) => void;
  onHover: (id: string | null, x?: number, y?: number) => void;
  apiRef: MutableRefObject<SceneApi | null>;
};

type StickerProps = {
  s: Sticker;
  enabled: boolean;
  onPick: Props["onPick"];
  onHover: Props["onHover"];
};

function StickerMesh({ s, enabled, onPick, onHover }: StickerProps) {
  const tex = useTexture(s.image);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  const ref = useRef<THREE.Mesh>(null!);
  const [hover, setHover] = useState(false);
  const baseY = LID_T + 0.003;

  useFrame(() => {
    const m = ref.current;
    m.position.y = THREE.MathUtils.lerp(m.position.y, baseY + (hover ? 0.05 : 0), 0.2);
    const sc = THREE.MathUtils.lerp(m.scale.x, hover ? 1.07 : 1, 0.2);
    m.scale.setScalar(sc);
  });

  return (
    <mesh
      ref={ref}
      position={[s.x, baseY, s.z]}
      rotation={[-Math.PI / 2, 0, THREE.MathUtils.degToRad(s.rot)]}
      onPointerOver={(e) => {
        if (!enabled) return;
        e.stopPropagation();
        setHover(true);
        document.body.style.cursor = "pointer";
        onHover(s.id, e.clientX, e.clientY);
      }}
      onPointerMove={(e) => {
        if (!enabled) return;
        e.stopPropagation();
        onHover(s.id, e.clientX, e.clientY);
      }}
      onPointerOut={() => {
        setHover(false);
        document.body.style.cursor = "";
        onHover(null);
      }}
      onClick={(e) => {
        if (!enabled) return;
        e.stopPropagation();
        onPick(s.id, e.clientX, e.clientY);
      }}
    >
      <planeGeometry args={[s.size, s.size * s.aspect]} />
      <meshStandardMaterial map={tex} transparent alphaTest={0.4} roughness={0.55} />
    </mesh>
  );
}

// The laptop screen shows the white EJ mark on black, ready for the logo flicker.
const SCREEN_W = W - 0.24;
const SCREEN_H = D - 0.3;

function useScreenTexture() {
  return useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 1600;
    c.height = Math.round((1600 * SCREEN_H) / SCREEN_W);
    const ctx = c.getContext("2d")!;
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, c.width, c.height);
    const img = new Image();
    img.onload = () => {
      const h = 150;
      const w = (img.width / img.height) * h;
      // draw the mark in white
      const off = document.createElement("canvas");
      off.width = w;
      off.height = h;
      const o = off.getContext("2d")!;
      o.drawImage(img, 0, 0, w, h);
      o.globalCompositeOperation = "source-in";
      o.fillStyle = "#fff";
      o.fillRect(0, 0, w, h);
      ctx.drawImage(off, (c.width - w) / 2, (c.height - h) / 2);
      tex.needsUpdate = true;
    };
    img.src = "/brand/EJ.svg";
    return tex;
  }, []);
}

function Keyboard() {
  const keys = useMemo(() => {
    const out: [number, number, number][] = [];
    const cols = 14;
    const rows = 5;
    const kw = 0.17;
    const gap = 0.025;
    const totalW = cols * kw + (cols - 1) * gap;
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++)
        out.push([-totalW / 2 + kw / 2 + c * (kw + gap), BASE_H + 0.012, -0.95 + 0.12 + r * (kw + gap)]);
    return out;
  }, []);
  const ref = useRef<THREE.InstancedMesh>(null!);
  useEffect(() => {
    const m = new THREE.Matrix4();
    keys.forEach((p, i) => {
      m.makeTranslation(p[0], p[1], p[2]);
      ref.current.setMatrixAt(i, m);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  }, [keys]);
  return (
    <>
      <mesh position={[0, BASE_H + 0.001, -0.42]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[W - 0.36, 1.06]} />
        <meshStandardMaterial color="#b9b8b4" roughness={0.6} />
      </mesh>
      <instancedMesh ref={ref} args={[undefined, undefined, keys.length]}>
        <boxGeometry args={[0.17, 0.02, 0.17]} />
        <meshStandardMaterial color="#232323" roughness={0.7} />
      </instancedMesh>
      <mesh position={[0, BASE_H + 0.001, 0.62]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.25, 0.72]} />
        <meshStandardMaterial color="#c8c7c3" roughness={0.35} />
      </mesh>
    </>
  );
}

function Laptop({ progress, interactive, onPick, onHover }: Pick<Props, "progress" | "interactive" | "onPick" | "onHover">) {
  const lid = useRef<THREE.Group>(null!);
  const screenTex = useScreenTexture();

  useFrame(() => {
    const t = ease(clamp01(progress.current / 0.5));
    lid.current.rotation.x = THREE.MathUtils.lerp(lid.current.rotation.x, -t * OPEN_ANGLE, 0.18);
  });

  return (
    <group position={[0, 0, 0]}>
      {/* base */}
      <RoundedBox args={[W, BASE_H, D]} radius={0.045} smoothness={4} position={[0, BASE_H / 2, 0]} castShadow>
        <meshStandardMaterial color={ALUMINUM} metalness={0.25} roughness={0.4} />
      </RoundedBox>
      <Keyboard />
      {/* hinge */}
      <mesh position={[0, BASE_H, -D / 2 + 0.02]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.045, 0.045, W - 0.5, 24]} />
        <meshStandardMaterial color="#9d9c98" metalness={0.3} roughness={0.4} />
      </mesh>
      {/* lid, pivoting at the hinge */}
      <group ref={lid} position={[0, BASE_H, -D / 2]}>
        <RoundedBox args={[W, LID_T, D]} radius={0.028} smoothness={4} position={[0, LID_T / 2, D / 2]} castShadow>
          <meshStandardMaterial color={ALUMINUM} metalness={0.25} roughness={0.4} />
        </RoundedBox>
        {/* screen bezel and display on the inside face */}
        <mesh position={[0, -0.001, D / 2]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[W - 0.06, D - 0.06]} />
          <meshStandardMaterial color="#141414" roughness={0.3} />
        </mesh>
        <mesh position={[0, -0.003, D / 2 + 0.02]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[SCREEN_W, SCREEN_H]} />
          <meshBasicMaterial map={screenTex} toneMapped={false} color="#ffffff" />
        </mesh>
        <Suspense fallback={null}>
          {stickers.map((s) => (
            <StickerMesh key={s.id} s={s} onPick={onPick} onHover={onHover} enabled={interactive} />
          ))}
        </Suspense>
      </group>
    </group>
  );
}

function CameraRig({ progress, interactive, apiRef }: Pick<Props, "progress" | "interactive" | "apiRef">) {
  const controls = useRef<OrbitControlsImpl>(null!);
  const { camera, size } = useThree();
  // Pull the camera back on tall (phone) screens so the whole laptop fits.
  const fit = Math.max(1, 0.95 / (size.width / size.height));
  const closedCam = useMemo(
    () => {
      const v = CLOSED_TARGET.clone().add(CLOSED_CAM.clone().sub(CLOSED_TARGET).multiplyScalar(fit));
      v.x = CLOSED_CAM.x / fit; // keep the laptop centred on narrow screens
      return v;
    },
    [fit],
  );
  useEffect(() => {
    if (progress.current < 0.015) {
      camera.position.copy(closedCam);
      controls.current?.update();
    }
  }, [closedCam, camera, progress]);
  const tmpPos = useMemo(() => new THREE.Vector3(), []);
  const tmpTarget = useMemo(() => new THREE.Vector3(), []);
  const [userMoved, setUserMoved] = useState(false);

  useEffect(() => {
    apiRef.current = {
      zoom: (f) => {
        const c = controls.current;
        const dir = camera.position.clone().sub(c.target);
        const len = THREE.MathUtils.clamp(dir.length() * f, 2.4, 14);
        camera.position.copy(c.target).add(dir.setLength(len));
        c.update();
        setUserMoved(true);
      },
      reset: () => {
        camera.position.copy(closedCam);
        controls.current.target.copy(CLOSED_TARGET);
        controls.current.update();
        setUserMoved(false);
      },
    };
  }, [apiRef, camera, closedCam]);

  useFrame(() => {
    const p = progress.current;
    const c = controls.current;
    if (!c) return;
    if (p < 0.015) {
      c.enabled = interactive;
      c.autoRotate = !userMoved && interactive;
      return;
    }
    c.enabled = false;
    c.autoRotate = false;
    // Screen centre (follows the lid) and where the camera ends up (fully open lid)
    const t = ease(clamp01(p / 0.5));
    const ang = t * OPEN_ANGLE;
    const center = new THREE.Vector3(0, BASE_H + (D / 2) * Math.sin(ang), -D / 2 + (D / 2) * Math.cos(ang));
    const openCenter = new THREE.Vector3(0, BASE_H + (D / 2) * Math.sin(OPEN_ANGLE), -D / 2 + (D / 2) * Math.cos(OPEN_ANGLE));
    const openNormal = new THREE.Vector3(0, -Math.cos(OPEN_ANGLE), Math.sin(OPEN_ANGLE)).normalize();
    const front = openCenter.clone().add(openNormal.clone().multiplyScalar(5.4 * fit));
    const close = openCenter.clone().add(openNormal.clone().multiplyScalar(1.7));
    if (p <= 0.5) {
      const k = ease(p / 0.5);
      tmpPos.lerpVectors(closedCam, front, k);
      tmpTarget.lerpVectors(CLOSED_TARGET, center, k);
    } else {
      const k = ease(clamp01((p - 0.5) / 0.4));
      tmpPos.lerpVectors(front, close, k);
      tmpTarget.copy(openCenter);
    }
    camera.position.lerp(tmpPos, 0.15);
    c.target.lerp(tmpTarget, 0.15);
    camera.lookAt(c.target);
  });

  return (
    <OrbitControls
      ref={controls}
      makeDefault
      target={CLOSED_TARGET}
      enableZoom={false}
      enablePan
      autoRotateSpeed={0.7}
      minPolarAngle={0.15}
      maxPolarAngle={Math.PI / 2.05}
      onStart={() => setUserMoved(true)}
    />
  );
}

export default function LaptopScene({ progress, interactive, onPick, onHover, apiRef }: Props) {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: CLOSED_CAM.toArray(), fov: 38, near: 0.1, far: 100 }}
      gl={{ antialias: true, alpha: true }}
      style={{ touchAction: interactive ? "none" : "pan-y" }}
    >
      <hemisphereLight args={["#ffffff", "#bdbdb8", 0.9]} />
      <ambientLight intensity={0.35} />
      <directionalLight position={[3, 7, 5]} intensity={1.7} />
      <directionalLight position={[-4, 3, -3]} intensity={0.5} />
      <Laptop progress={progress} interactive={interactive} onPick={onPick} onHover={onHover} />
      <ContactShadows position={[0, -0.001, 0]} opacity={0.45} scale={9} blur={2.6} far={3} color="#2b2b2b" />
      <CameraRig progress={progress} interactive={interactive} apiRef={apiRef} />
    </Canvas>
  );
}
