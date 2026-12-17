"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Shared screen-space halftone figure with cursor scrub.
 * Brand colours: paper highlights → red mid → coal shadow (StackSide-style on ink).
 */

export const halftoneVert = /* glsl */ `
uniform float uTime;
uniform float uIntro;
uniform vec3 uIntroCenter;
varying vec3 vNormal;
varying float vVis;
varying float vLocalY;
varying float vRand;

float hash(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}

void main(){
  vec3 p = position;
  p += normal * (0.003 * sin(uTime * 0.9 + p.y * 8.0));
  float dist = length(p - uIntroCenter);
  vVis = 1.0 - smoothstep(uIntro * 1.35 - 0.05, uIntro * 1.35 + 0.45, dist);
  vNormal = normalize(normalMatrix * normal);
  vLocalY = p.y;
  vRand = hash(position * 17.0);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
`;

export const halftoneFrag = /* glsl */ `
uniform float uOpacity;
uniform float uTime;
uniform vec2 uMouse;
uniform float uCell;
uniform float uScrub;
uniform vec2 uYClip;

varying vec3 vNormal;
varying float vVis;
varying float vLocalY;
varying float vRand;

void main(){
  float lambert = max(0.0, dot(normalize(vNormal), normalize(vec3(0.55, 0.4, 0.9))));
  float fill = max(0.0, dot(normalize(vNormal), normalize(vec3(-0.4, 0.15, 0.35)))) * 0.2;
  float tone = clamp(0.06 + 0.84 * lambert + fill, 0.0, 1.0);
  tone = pow(tone, 1.08);

  // soft top fade; sharper bottom cut so busts read as a passport-style crop
  float mask = smoothstep(uYClip.x - 0.02, uYClip.x + 0.04, vLocalY);
  mask *= smoothstep(uYClip.y + 0.08, uYClip.y - 0.04, vLocalY);
  if (mask < 0.02) discard;

  vec2 px = gl_FragCoord.xy;
  float cell = uCell;
  vec2 grid = floor(px / cell);
  vec2 center = (grid + 0.5) * cell;

  vec2 toMouse = px - uMouse;
  float scrubR = cell * 9.5;
  float scrub = exp(-dot(toMouse, toMouse) / (scrubR * scrubR)) * uScrub;
  vec2 dir = length(center - uMouse) > 0.5 ? normalize(center - uMouse) : vec2(1.0, 0.0);
  float ang = scrub * 1.8 + vRand * 6.2831;
  vec2 spin = vec2(cos(ang), sin(ang));
  center += dir * scrub * cell * 4.4 + spin * scrub * cell * 1.7;

  vec2 d = (px - center) / cell;
  float dist = length(d);

  float radius = mix(0.1, 0.5, tone);
  radius *= mix(1.0, 1.55, scrub);
  radius *= mix(1.0, 0.12, scrub * scrub * (0.35 + 0.65 * vRand));

  // soft circular foam discs (homepage ParticleField falloff)
  float nd = dist / max(radius, 0.001);
  float soft = smoothstep(1.0, 0.36, nd);
  if (soft < 0.004) discard;

  // homepage foam tone — paper white + sparse red accents
  float red = step(0.985, vRand) * (1.0 - scrub * 0.5);
  vec3 col = mix(vec3(0.93), vec3(0.95, 0.12, 0.14), red);
  col = mix(col, vec3(1.0), scrub * 0.2);

  float a = soft * mix(0.28, 0.92, tone) * mask * vVis * uOpacity;
  gl_FragColor = vec4(col, a);
  if (gl_FragColor.a < 0.004) discard;
}
`;

export type HalftoneFigureProps = {
  className?: string;
  reduced?: boolean;
  opacityRef?: React.RefObject<number>;
  build: (ctx: {
    group: THREE.Group;
    material: THREE.ShaderMaterial;
    disposed: () => boolean;
    onReady: () => void;
  }) => void | (() => void);
  framing?: {
    camPos?: [number, number, number];
    lookAt?: [number, number, number];
    fov?: number;
  };
  yClip?: [number, number];
  introCenter?: [number, number, number];
  baseRot?: { x: number; y: number };
};

export function HalftoneFigure({
  className,
  reduced = false,
  opacityRef,
  build,
  framing = {},
  yClip = [-0.2, 0.65],
  introCenter = [0, 0.3, 0],
  baseRot = { x: 0.04, y: -0.12 },
}: HalftoneFigureProps) {
  const host = useRef<HTMLDivElement>(null);
  const buildRef = useRef(build);
  buildRef.current = build;
  const framingRef = useRef(framing);
  framingRef.current = framing;
  const baseRotRef = useRef(baseRot);
  baseRotRef.current = baseRot;
  const yClipKey = `${yClip[0]},${yClip[1]}`;
  const introKey = introCenter.join(",");

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let disposed = false;
    let extraCleanup: void | (() => void);
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);
    el.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";

    const fr0 = framingRef.current;
    const br0 = { ...baseRotRef.current };
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(fr0.fov ?? 30, 1, 0.05, 40);
    const group = new THREE.Group();
    scene.add(group);

    const [yc0, yc1] = yClipKey.split(",").map(Number) as [number, number];
    const intro = introKey.split(",").map(Number) as [number, number, number];

    const uniforms = {
      uTime: { value: 0 },
      uIntro: { value: reduced ? 1 : 0 },
      uIntroCenter: { value: new THREE.Vector3(...intro) },
      uOpacity: { value: 1 },
      uMouse: { value: new THREE.Vector2(-9999, -9999) },
      uCell: { value: 6 * dpr },
      uScrub: { value: 0 },
      uYClip: { value: new THREE.Vector2(yc0, yc1) },
    };
    const mat = new THREE.ShaderMaterial({
      vertexShader: halftoneVert,
      fragmentShader: halftoneFrag,
      uniforms,
      transparent: true,
      depthTest: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.FrontSide,
    });

    const targetRot = { ...br0 };
    const curRot = { ...br0 };
    const mouseTarget = new THREE.Vector2(-9999, -9999);
    let scrubTarget = 0;
    let lastPointer = -1e9;
    const isMobile = () => window.innerWidth < 768;

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const inside =
        e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      if (!inside) {
        scrubTarget = 0;
        return;
      }
      const br = baseRotRef.current;
      const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
      const ny = -((e.clientY - r.top) / r.height) * 2 + 1;
      targetRot.y = THREE.MathUtils.clamp(br.y + nx * 0.35, br.y - 0.4, br.y + 0.4);
      targetRot.x = THREE.MathUtils.clamp(br.x - ny * 0.16, br.x - 0.2, br.x + 0.18);
      mouseTarget.set((e.clientX - r.left) * dpr, (r.bottom - e.clientY) * dpr);
      scrubTarget = 1;
      lastPointer = performance.now();
    };
    if (!isMobile()) window.addEventListener("pointermove", onMove);

    const resize = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      const fr = framingRef.current;
      const camPos = fr.camPos ?? [0.02, 0.28, 1.35];
      const lookAt = fr.lookAt ?? [0, 0.22, 0];
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.fov = fr.fov ?? (w / h < 0.9 ? 34 : 30);
      camera.position.set(...camPos);
      camera.lookAt(...lookAt);
      camera.updateProjectionMatrix();
      uniforms.uCell.value = (w < 700 ? 6.2 : 5.2) * dpr;
    };

    extraCleanup = buildRef.current({
      group,
      material: mat,
      disposed: () => disposed,
      onReady: resize,
    });

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0 });
    io.observe(el);

    const clock = new THREE.Clock();
    const start = performance.now();
    let raf = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;
      const br = baseRotRef.current;
      uniforms.uTime.value = reduced ? 2 : t;
      if (!reduced) uniforms.uIntro.value = Math.min(1, Math.max(0, (performance.now() - start - 140) / 1900));

      if (performance.now() - lastPointer > 1800) {
        targetRot.y = br.y + Math.sin(t * 0.22) * 0.12;
        targetRot.x = br.x + Math.sin(t * 0.18) * 0.03;
        scrubTarget = 0;
      }

      const ease = Math.min(1, dt * 2.2);
      curRot.x += (targetRot.x - curRot.x) * ease;
      curRot.y += (targetRot.y - curRot.y) * ease;
      group.rotation.x = curRot.x;
      group.rotation.y = curRot.y;

      uniforms.uMouse.value.lerp(mouseTarget, Math.min(1, dt * 14));
      uniforms.uScrub.value += (scrubTarget - uniforms.uScrub.value) * Math.min(1, dt * (scrubTarget > 0.5 ? 10 : 2.2));
      uniforms.uOpacity.value = opacityRef?.current ?? 1;
      renderer.render(scene, camera);
    };
    loop();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      ro.disconnect();
      io.disconnect();
      extraCleanup?.();
      mat.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- framing/build via refs; only remount on clip/intro/reduced
  }, [reduced, opacityRef, yClipKey, introKey]);

  return <div ref={host} className={className} aria-hidden />;
}
