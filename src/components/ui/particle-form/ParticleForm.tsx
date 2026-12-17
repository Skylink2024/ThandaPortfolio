"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import * as THREE from "three";
import { VERT, FRAG } from "./shaders";

export type ParticleShape = "face" | "hand";

export interface ParticleFormProps {
  /** Which sampled form to draw. */
  shape?: ParticleShape;
  /**
   * Point density. 1 = all sampled points (face ≈ 53.5k, hand ≈ 33k on desktop).
   * Values below 1 thin the cloud evenly (0.5 = half the dots); values above 1 are capped at 1
   * because the baked clouds are the maximum. Mobile automatically uses ~45% of this.
   */
  density?: number;
  /** Dot colour (any CSS colour). Default soft white. */
  colour?: string;
  /** Strength of the flowing noise / foam drift. 0 = perfectly still surface. Default 1. */
  noiseAmount?: number;
  /** Dot diameter in CSS px (at the reference distance). Default depends on shape. */
  pointSize?: number;
  /** Slow sway / rotation amplitude in radians. 0 = no rotation. Default depends on shape. */
  rotation?: number;
  /** Pointer reaction (repel + tilt). Default true. */
  interactive?: boolean;
  /** Overall brightness multiplier. Default depends on shape. */
  brightness?: number;
  /** Base pose offset in radians, added to the shape's default pose: [x, y, z]. */
  pose?: [number, number, number];
  /** Multiplier on the fitted size (1 = default framing). */
  zoom?: number;
  /** Screen offset as a fraction of the viewport: [x, y], y positive = up. */
  offset?: [number, number];
  /** Debug / capture: start the animation clock at this time (seconds). */
  startTime?: number;
  /** Base folder that holds face.bin / hand.bin. Default "/models". */
  assetBase?: string;
  /** Fade the dots in when the points have loaded. Default true. */
  intro?: boolean;
  /** Background colour behind the canvas; "transparent" to show the page behind. Default "#000". */
  background?: string;
  className?: string;
  style?: CSSProperties;
  /** Called once the first frame has been drawn. */
  onReady?: () => void;
}

type ShapeConfig = {
  file: string;
  count: number; // desktop point count at density 1
  size: number;
  fit: number; // fraction of the smaller viewport side the form's largest extent fills
  offsetX: number; // in world units (form extent is 2)
  offsetY: number;
  sway: number; // yaw amplitude (rad)
  swaySpeed: number;
  tiltBase: [number, number, number]; // base rotation x,y,z
  camZ: number;
  light: [number, number, number];
  lightSide: number;
  rim: number;
  near: number;
  far: number;
  fadeY: number; // dissolve below this (model y, centred)
  fadeLen: number;
  sizeVar: number;
  contrast: number;
  gain: number;
  aoPow: number;
  edge: number;
};

const SHAPES: Record<ParticleShape, ShapeConfig> = {
  face: {
    file: "face.bin",
    count: 110000,
    size: 2.5,
    fit: 0.92,
    offsetX: 0,
    offsetY: 0,
    sway: 0.42,
    swaySpeed: 0.22,
    tiltBase: [0.0, 3.1416 - 0.42, 0],
    camZ: 4.2,
    light: [-0.6, 0.55, 0.55],
    lightSide: 0.6,
    rim: 0.18,
    near: 0.55,
    far: -0.75,
    fadeY: -0.8,
    fadeLen: 0.2,
    sizeVar: 0.3,
    contrast: 1.1,
    gain: 1.9,
    aoPow: 1.0,
    edge: 0.9,
  },
  hand: {
    file: "hand.bin",
    count: 125000,
    size: 2.7,
    fit: 0.9,
    offsetX: 0,
    offsetY: 0,
    sway: 0.55,
    swaySpeed: 0.2,
    tiltBase: [-0.05, 3.1416 - 0.25, 0.22],
    camZ: 4.2,
    light: [-0.5, 0.7, 0.65],
    lightSide: 0.8,
    rim: 0.6,
    near: 0.2,
    far: -0.12,
    fadeY: -0.98,
    fadeLen: 0.42,
    sizeVar: 0.3,
    contrast: 1.1,
    gain: 1.4,
    aoPow: 1.6,
    edge: 0.45,
  },
};

type Cloud = { data: Float32Array; count: number };

const cache = new Map<string, Promise<Cloud>>();

function loadCloud(url: string): Promise<Cloud> {
  let p = cache.get(url);
  if (!p) {
    p = fetch(url)
      .then((r) => {
        if (!r.ok) throw new Error(`ParticleForm: failed to load ${url} (${r.status})`);
        return r.arrayBuffer();
      })
      .then((buf) => {
        const magic = String.fromCharCode(...new Uint8Array(buf, 0, 4));
        if (magic !== "PFPT") throw new Error(`ParticleForm: bad point file ${url}`);
        const head = new Uint32Array(buf, 4, 2);
        const count = head[1];
        return { data: new Float32Array(buf, 12, count * 7), count };
      });
    cache.set(url, p);
  }
  return p;
}

/** Deterministic shuffle so the first k points are always a uniform subset of the surface. */
function shuffledOrder(n: number, seed = 1234) {
  const idx = new Uint32Array(n);
  for (let i = 0; i < n; i++) idx[i] = i;
  let s = seed >>> 0;
  const rnd = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    const t = idx[i];
    idx[i] = idx[j];
    idx[j] = t;
  }
  return idx;
}

export default function ParticleForm({
  shape = "face",
  density = 1,
  colour = "#f2f2f0",
  noiseAmount = 1,
  pointSize,
  rotation,
  interactive = true,
  assetBase = "/models",
  intro = true,
  brightness,
  pose,
  zoom = 1,
  offset,
  startTime = 0,
  background = "#000000",
  className,
  style,
  onReady,
}: ParticleFormProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const liveRef = useRef({ density, colour, noiseAmount, pointSize, rotation, interactive, brightness, pose, zoom, offset });

  // live-update uniforms without rebuilding the scene
  useEffect(() => {
    liveRef.current = { density, colour, noiseAmount, pointSize, rotation, interactive, brightness, pose, zoom, offset };
  }, [density, colour, noiseAmount, pointSize, rotation, interactive]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const cfg = SHAPES[shape];
    let disposed = false;
    let raf = 0;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const isMobile = () => host.clientWidth < 768 || coarse;

    const renderer = new THREE.WebGLRenderer({
      antialias: false,
      alpha: background === "transparent",
      powerPreference: "high-performance",
      preserveDrawingBuffer: true,
    });
    renderer.setClearColor(new THREE.Color(background === "transparent" ? "#000000" : background), background === "transparent" ? 0 : 1);
    const canvas = renderer.domElement;
    canvas.style.display = "block";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.setAttribute("aria-hidden", "true");
    host.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
    camera.position.set(0, 0, cfg.camZ);

    const group = new THREE.Group();
    scene.add(group);

    const uniforms = {
      uTime: { value: 0 },
      uPixelRatio: { value: 1 },
      uSize: { value: pointSize ?? cfg.size },
      uRefDist: { value: cfg.camZ },
      uNoise: { value: reduceMotion ? 0 : noiseAmount },
      uNoiseScale: { value: shape === "face" ? 2.4 : 3.2 },
      uFoam: { value: 1 },
      uPointer: { value: new THREE.Vector3(99, 99, 0) },
      uPointerOn: { value: 0 },
      uRepelRadius: { value: shape === "face" ? 0.34 : 0.28 },
      uRepelStrength: { value: shape === "face" ? 0.11 : 0.09 },
      uKeep: { value: 1 },
      uLightSide: { value: cfg.lightSide },
      uLightDir: { value: new THREE.Vector3(...cfg.light) },
      uRim: { value: cfg.rim },
      uNear: { value: cfg.near },
      uFar: { value: cfg.far },
      uIntro: { value: intro && !reduceMotion ? 0 : 1 },
      uFadeY: { value: cfg.fadeY },
      uFadeLen: { value: cfg.fadeLen },
      uSizeVar: { value: cfg.sizeVar },
      uContrast: { value: cfg.contrast },
      uGain: { value: brightness ?? cfg.gain },
      uAOPow: { value: cfg.aoPow },
      uEdge: { value: cfg.edge },
      uColour: { value: new THREE.Color(colour) },
      uOpacity: { value: intro && !reduceMotion ? 0 : 1 },
    }

    const material = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      uniforms,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      blending: THREE.NormalBlending,
    });

    let points: THREE.Points | null = null;
    let geometry: THREE.BufferGeometry | null = null;
    let loadedCount = 0;

    const applyDensity = () => {
      if (!loadedCount) return;
      const mobileFactor = isMobile() ? 0.45 : 1;
      const want = cfg.count * liveRef.current.density * mobileFactor;
      uniforms.uKeep.value = Math.min(1, want / loadedCount);
    }

    loadCloud(`${assetBase.replace(/\/$/, "")}/${cfg.file}`)
      .then((cloud) => {
        if (disposed) return;
        const { data, count } = cloud;
        const order = shuffledOrder(count);
        const pos = new Float32Array(count * 3);
        const nor = new Float32Array(count * 3);
        const ao = new Float32Array(count);
        const rnd = new Float32Array(count);
        const keep = new Float32Array(count);
        // vertical recentre
        let minY = Infinity, maxY = -Infinity;
        for (let i = 0; i < count; i++) {
          const y = data[i * 7 + 1];
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
        const cy = (minY + maxY) / 2;
        for (let k = 0; k < count; k++) {
          const i = order[k];
          pos[k * 3] = data[i * 7];
          pos[k * 3 + 1] = data[i * 7 + 1] - cy;
          pos[k * 3 + 2] = data[i * 7 + 2];
          nor[k * 3] = data[i * 7 + 3];
          nor[k * 3 + 1] = data[i * 7 + 4];
          nor[k * 3 + 2] = data[i * 7 + 5];
          ao[k] = data[i * 7 + 6];
          rnd[k] = ((k * 2654435761) % 1000) / 1000;
          keep[k] = (k + 0.5) / count;
        }
        geometry = new THREE.BufferGeometry();
        geometry.setAttribute("position", new THREE.BufferAttribute(pos, 3));
        geometry.setAttribute("aNormal", new THREE.BufferAttribute(nor, 3));
        geometry.setAttribute("aAO", new THREE.BufferAttribute(ao, 1));
        geometry.setAttribute("aRand", new THREE.BufferAttribute(rnd, 1));
        geometry.setAttribute("aKeep", new THREE.BufferAttribute(keep, 1));
        geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 3);
        loadedCount = count;
        points = new THREE.Points(geometry, material);
        points.frustumCulled = false;
        group.add(points);
        applyDensity();
        resize();
        if (reduceMotion) renderStill();
      })
      .catch((err) => console.error(err));

    // ---------- sizing ----------
    let W = 1, H = 1;
    let sizeScale = 1;
    let baseScale = 1;
    let visH0 = 1;
    let visW0 = 1;
    const resize = () => {
      W = Math.max(1, host.clientWidth);
      H = Math.max(1, host.clientHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile() ? 1.75 : 2);
      renderer.setPixelRatio(dpr);
      renderer.setSize(W, H, false);
      uniforms.uPixelRatio.value = dpr;
      camera.aspect = W / H;
      camera.updateProjectionMatrix();
      // world height visible at z=0
      const visH = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * cfg.camZ;
      const visW = visH * camera.aspect;
      // tall, narrow forms (hand) may fill the height on portrait screens; wide forms fit the width
      const portraitAllow = W < H ? (shape === "hand" ? 2.2 : W < 768 ? 1.0 : 1.25) : 1.25;
      const target = cfg.fit * Math.min(visH, visW * portraitAllow);
      const s = target / 2; // largest extent is 2
      baseScale = s;
      visH0 = visH;
      visW0 = visW;
      group.scale.setScalar(s);
      // keep dot size proportional to on-screen form size
      const pxPerUnit = H / visH;
      const refPx = 900 / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * cfg.camZ) * 2; // form px at 900 tall
      const formPx = 2 * s * pxPerUnit;
      sizeScale = formPx / refPx;
      applyDensity();
      if (reduceMotion) renderStill();
    }
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    resize();

    // ---------- pointer ----------
    const pointerNDC = new THREE.Vector2(0, 0);
    const pointerWorld = new THREE.Vector3(99, 99, 0);
    const pointerSmooth = new THREE.Vector3(99, 99, 0);
    let pointerInside = false;
    let tiltX = 0, tiltY = 0;
    const ray = new THREE.Raycaster();
    const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const hit = new THREE.Vector3();

    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      pointerNDC.set(x * 2 - 1, -(y * 2 - 1));
      pointerInside = x >= -0.1 && x <= 1.1 && y >= -0.1 && y <= 1.1;
      ray.setFromCamera(pointerNDC, camera);
      if (ray.ray.intersectPlane(plane, hit)) pointerWorld.copy(hit);
    }
    const onLeave = () => {
      pointerInside = false;
    }
    const listenTarget: HTMLElement | Window = window;
    if (!reduceMotion) {
      listenTarget.addEventListener("pointermove", onMove as EventListener, { passive: true });
      document.addEventListener("pointerleave", onLeave);
      window.addEventListener("blur", onLeave);
    }

    // ---------- loop ----------
    const clock = new THREE.Clock();
    let time = startTime;
    let readyFired = false;
    let visible = true;
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
    });
    io.observe(host);

    const update = (dt: number) => {
      const live = liveRef.current;
      time += dt;
      uniforms.uTime.value = time;
      uniforms.uNoise.value = reduceMotion ? 0 : live.noiseAmount;
      uniforms.uSize.value = (live.pointSize ?? cfg.size) * sizeScale * Math.sqrt(live.zoom ?? 1);
      uniforms.uColour.value.set(live.colour);
      uniforms.uGain.value = live.brightness ?? cfg.gain;
      applyDensity();

      if (uniforms.uIntro.value < 1) uniforms.uIntro.value = Math.min(1, uniforms.uIntro.value + dt / 1.8);
      uniforms.uOpacity.value = Math.min(1, uniforms.uOpacity.value + dt / 1.2);

      const amp = live.rotation ?? cfg.sway;
      const ps = live.pose ?? [0, 0, 0];
      const zm = live.zoom ?? 1;
      group.scale.setScalar(baseScale * zm);
      const off = live.offset ?? [0, 0];
      group.position.set(off[0] * visW0, off[1] * visH0, 0);
      const active = live.interactive && pointerInside;
      const tx = active ? -pointerNDC.y * 0.16 : 0;
      const ty = active ? pointerNDC.x * 0.28 : 0;
      const k = 1 - Math.exp(-dt * 3.2);
      tiltX += (tx - tiltX) * k;
      tiltY += (ty - tiltY) * k;

      const sway = reduceMotion ? 0 : Math.sin(time * cfg.swaySpeed) * amp;
      const swayX = reduceMotion ? 0 : Math.sin(time * cfg.swaySpeed * 0.7 + 1.3) * amp * 0.12;
      group.rotation.set(cfg.tiltBase[0] + ps[0] + swayX + tiltX, cfg.tiltBase[1] + ps[1] + sway + tiltY, cfg.tiltBase[2] + ps[2]);

      // pointer repel (world space, z = 0 plane)
      const on = active ? 1 : 0;
      uniforms.uPointerOn.value += (on - uniforms.uPointerOn.value) * (1 - Math.exp(-dt * 5));
      if (active) {
        if (pointerSmooth.x > 50) pointerSmooth.copy(pointerWorld);
        pointerSmooth.lerp(pointerWorld, 1 - Math.exp(-dt * 12));
        uniforms.uPointer.value.copy(pointerSmooth);
      }
    }

    function renderStill() {
      if (!points) return;
      const ps0 = liveRef.current.pose ?? [0, 0, 0];
      group.rotation.set(cfg.tiltBase[0] + ps0[0], cfg.tiltBase[1] + ps0[1], cfg.tiltBase[2] + ps0[2]);
      group.scale.setScalar(baseScale * (liveRef.current.zoom ?? 1));
      const off0 = liveRef.current.offset ?? [0, 0];
      group.position.set(off0[0] * visW0, off0[1] * visH0, 0);
      uniforms.uTime.value = 3.0;
      renderer.render(scene, camera);
      if (!readyFired) {
        readyFired = true;
        host!.dataset.ready = "true";
        onReady?.();
      }
    }

    const loop = () => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(clock.getDelta(), 1 / 20);
      if (!visible || document.hidden) return;
      update(dt);
      renderer.render(scene, camera);
      if (points && !readyFired) {
        readyFired = true;
        host.dataset.ready = "true";
        onReady?.();
      }
    }

    if (reduceMotion) {
      renderStill();
    } else {
      raf = requestAnimationFrame(loop);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      listenTarget.removeEventListener("pointermove", onMove as EventListener);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      geometry?.dispose();
      material.dispose();
      renderer.dispose();
      canvas.remove();
    }
    // Rebuild only when the shape or asset location / background changes; other props update live.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shape, assetBase, background, intro]);

  return (
    <div
      ref={hostRef}
      className={className}
      style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", ...style }}
      data-particle-form={shape}
    />
  );
}
