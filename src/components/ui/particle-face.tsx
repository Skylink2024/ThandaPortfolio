"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

/**
 * Big dotted face (bottom-right hero).
 * Classic screen-space halftone redraws the bust lighting as soft dots;
 * the cursor scrubs those dots aside — they scatter then settle back.
 */

const vert = /* glsl */ `
uniform float uTime;
uniform float uIntro;
varying vec3 vNormal;
varying float vVis;
varying float vLocalY;
varying float vRand;

float hash(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}

void main(){
  vec3 p = position;
  p.y += 0.0283;
  // tiny idle breathe
  p += normal * (0.003 * sin(uTime * 0.9 + p.y * 8.0));

  float dist = length(p - vec3(0.0, 0.34, 0.0));
  vVis = 1.0 - smoothstep(uIntro * 1.2 - 0.05, uIntro * 1.2 + 0.4, dist);
  vNormal = normalize(normalMatrix * normal);
  vLocalY = p.y;
  vRand = hash(position * 17.0);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
`;

const frag = /* glsl */ `
uniform float uOpacity;
uniform float uTime;
uniform vec2 uMouse;   // screen px (device)
uniform vec2 uRes;     // canvas size (device)
uniform float uCell;   // halftone cell size in px
uniform float uScrub;  // 0..1 scrub strength

varying vec3 vNormal;
varying float vVis;
varying float vLocalY;
varying float vRand;

void main(){
  // —— lighting → tone for classic halftone ——
  float lambert = max(0.0, dot(normalize(vNormal), normalize(vec3(0.5, 0.45, 0.95))));
  float fill = max(0.0, dot(normalize(vNormal), normalize(vec3(-0.35, 0.1, 0.4)))) * 0.18;
  float tone = clamp(0.08 + 0.82 * lambert + fill, 0.0, 1.0);
  tone = pow(tone, 1.05);

  // crop to the face
  float faceMask = smoothstep(0.1, 0.22, vLocalY) * smoothstep(0.62, 0.52, vLocalY);
  if (faceMask < 0.02) discard;

  // —— screen-space halftone grid ——
  vec2 px = gl_FragCoord.xy;
  float cell = uCell;
  vec2 grid = floor(px / cell);
  vec2 center = (grid + 0.5) * cell;

  // cursor scrub: push cell centres away from the pointer, then they ease back via JS
  vec2 toMouse = px - uMouse;
  float scrubR = cell * 9.0;
  float scrub = exp(-dot(toMouse, toMouse) / (scrubR * scrubR)) * uScrub;
  vec2 dir = length(center - uMouse) > 0.5 ? normalize(center - uMouse) : vec2(1.0, 0.0);
  // scatter + swirl
  float ang = scrub * 1.8 + vRand * 6.2831;
  vec2 spin = vec2(cos(ang), sin(ang));
  center += dir * scrub * cell * 4.2 + spin * scrub * cell * 1.6;

  vec2 d = (px - center) / cell;
  float dist = length(d);

  // tone → dot radius (bright = bigger); scrub enlarges then breaks dots open
  float radius = mix(0.12, 0.48, tone);
  radius *= mix(1.0, 1.55, scrub);
  // holes open in the scrub wake
  radius *= mix(1.0, 0.15, scrub * scrub * (0.4 + 0.6 * vRand));

  float soft = smoothstep(radius, radius * 0.55, dist);
  if (soft < 0.02) discard;

  float a = soft * mix(0.35, 0.95, tone) * faceMask * vVis * uOpacity;
  // sparse red accents
  float red = step(0.992, vRand);
  vec3 col = mix(vec3(0.93), vec3(0.95, 0.12, 0.14), red);
  // scrub flashes a little brighter
  col = mix(col, vec3(1.0), scrub * 0.25);

  gl_FragColor = vec4(col, a);
  if (gl_FragColor.a < 0.02) discard;
}
`;

type Props = { className?: string; reduced?: boolean; opacityRef?: React.RefObject<number> };

export function ParticleFace({ className, reduced = false, opacityRef }: Props) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let disposed = false;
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

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.05, 40);
    const group = new THREE.Group();
    scene.add(group);

    const uniforms = {
      uTime: { value: 0 },
      uIntro: { value: reduced ? 1 : 0 },
      uOpacity: { value: 1 },
      uMouse: { value: new THREE.Vector2(-9999, -9999) },
      uRes: { value: new THREE.Vector2(1, 1) },
      uCell: { value: 7 * dpr },
      uScrub: { value: 0 },
    };
    const mat = new THREE.ShaderMaterial({
      vertexShader: vert,
      fragmentShader: frag,
      uniforms,
      transparent: true,
      depthTest: true,
      depthWrite: false,
      side: THREE.FrontSide,
    });

    const targetRot = { x: 0.04, y: -0.12 };
    const curRot = { x: 0.04, y: -0.12 };
    const mouseTarget = new THREE.Vector2(-9999, -9999);
    let scrubTarget = 0;
    let lastPointer = -1e9;
    const isMobile = () => window.innerWidth < 768;

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      // only scrub when the pointer is over this face canvas
      const inside =
        e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      if (!inside) {
        scrubTarget = 0;
        return;
      }
      const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
      const ny = -((e.clientY - r.top) / r.height) * 2 + 1;
      targetRot.y = THREE.MathUtils.clamp(-0.12 + nx * 0.35, -0.5, 0.3);
      targetRot.x = THREE.MathUtils.clamp(0.04 - ny * 0.16, -0.18, 0.2);
      // device-pixel mouse for screen-space halftone scrub
      mouseTarget.set((e.clientX - r.left) * dpr, (r.bottom - e.clientY) * dpr);
      scrubTarget = 1;
      lastPointer = performance.now();
    };
    if (!isMobile()) window.addEventListener("pointermove", onMove);

    const resize = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.fov = w / h < 0.9 ? 32 : 28;
      camera.position.set(0.02, 0.34, 1.15);
      camera.lookAt(0.0, 0.34, 0);
      camera.updateProjectionMatrix();
      uniforms.uRes.value.set(w * dpr, h * dpr);
      // denser cells on large canvases
      uniforms.uCell.value = (w < 700 ? 6.5 : 5.5) * dpr;
      group.position.set(0, 0, 0);
      group.scale.setScalar(1);
    };

    new GLTFLoader().load("/models/bust/marble_bust_01.gltf", (gltf) => {
      if (disposed) return;
      let geo: THREE.BufferGeometry | undefined;
      gltf.scene.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.isMesh && !geo) geo = m.geometry as THREE.BufferGeometry;
      });
      if (!geo) return;
      if (!geo.getAttribute("normal")) geo.computeVertexNormals();
      group.add(new THREE.Mesh(geo, mat));
      resize();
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
      uniforms.uTime.value = reduced ? 2 : t;
      if (!reduced) uniforms.uIntro.value = Math.min(1, Math.max(0, (performance.now() - start - 140) / 1900));

      if (performance.now() - lastPointer > 1800) {
        targetRot.y = -0.12 + Math.sin(t * 0.22) * 0.12;
        targetRot.x = 0.04 + Math.sin(t * 0.18) * 0.03;
        scrubTarget = 0;
      }

      const ease = Math.min(1, dt * 2.2);
      curRot.x += (targetRot.x - curRot.x) * ease;
      curRot.y += (targetRot.y - curRot.y) * ease;
      group.rotation.x = curRot.x;
      group.rotation.y = curRot.y;

      // mouse follows fast; scrub eases out so dots settle after the pass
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
      mat.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [reduced, opacityRef]);

  return <div ref={host} className={className} aria-hidden />;
}
