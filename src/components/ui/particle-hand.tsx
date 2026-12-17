"use client";

import { useEffect, useRef, type RefObject } from "react";
import * as THREE from "three";

/**
 * Real photographed pointing hand → same soft dotted tone as the face.
 * No mouse scrub foam — only a gentle tilt. Index aims at the Plans title.
 */

const vert = /* glsl */ `
varying vec2 vUv;
void main(){
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const frag = /* glsl */ `
uniform sampler2D uMap;
uniform float uOpacity;
uniform float uCell;
uniform float uIntro;
varying vec2 vUv;

float hash2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}

void main(){
  vec4 tex = texture2D(uMap, vUv);
  float lum = dot(tex.rgb, vec3(0.299, 0.587, 0.114));
  // kill the black studio backdrop
  if (lum < 0.06) discard;

  // lift midtones so the hand reads as bright as the face on ink
  float tone = pow(smoothstep(0.05, 0.85, lum), 0.85);
  float edge = smoothstep(0.0, 0.1, vUv.x) * smoothstep(1.0, 0.9, vUv.x)
             * smoothstep(0.0, 0.06, vUv.y) * smoothstep(1.0, 0.92, vUv.y);

  vec2 px = gl_FragCoord.xy;
  float cell = uCell;
  vec2 grid = floor(px / cell);
  vec2 center = (grid + 0.5) * cell;
  float rnd = hash2(grid);

  float dist = length((px - center) / cell);
  float radius = mix(0.12, 0.52, tone);

  // soft circular discs — same falloff as the face
  float soft = smoothstep(1.0, 0.36, dist / max(radius, 0.001));
  if (soft < 0.004) discard;

  float red = step(0.985, rnd);
  vec3 col = mix(vec3(0.93), vec3(0.95, 0.12, 0.14), red);

  float a = soft * mix(0.4, 0.98, tone) * edge * uOpacity * uIntro;
  gl_FragColor = vec4(col, a);
  if (gl_FragColor.a < 0.004) discard;
}
`;

type Props = { className?: string; reduced?: boolean; opacityRef?: RefObject<number> };

export function ParticleHand({ className, reduced = false, opacityRef }: Props) {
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
    const camera = new THREE.PerspectiveCamera(32, 1, 0.05, 40);
    const group = new THREE.Group();
    scene.add(group);

    const uniforms = {
      uMap: { value: null as THREE.Texture | null },
      uOpacity: { value: 1 },
      uCell: { value: 5.5 * dpr },
      uIntro: { value: reduced ? 1 : 0 },
    };
    const mat = new THREE.ShaderMaterial({
      vertexShader: vert,
      fragmentShader: frag,
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });

    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1.05, 1.4), mat);
    mesh.rotation.set(0.05, 0.18, 0.08);
    mesh.position.set(0.08, -0.02, 0);
    group.add(mesh);

    new THREE.TextureLoader().load("/models/hand/pointing-hand.png", (tex) => {
      if (disposed) {
        tex.dispose();
        return;
      }
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      uniforms.uMap.value = tex;
    });

    let lastPointer = -1e9;
    const targetRot = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return;
      const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
      const ny = -((e.clientY - r.top) / r.height) * 2 + 1;
      targetRot.y = nx * 0.12;
      targetRot.x = -ny * 0.08;
      lastPointer = performance.now();
    };
    if (window.innerWidth >= 768) window.addEventListener("pointermove", onMove);

    const resize = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.fov = w / h < 0.9 ? 36 : 30;
      camera.position.set(0.05, 0.05, 2.0);
      camera.lookAt(0.05, 0.05, 0);
      camera.updateProjectionMatrix();
      uniforms.uCell.value = (w < 700 ? 6.2 : 5.2) * dpr;
    };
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
      if (!reduced) uniforms.uIntro.value = Math.min(1, Math.max(0, (performance.now() - start - 120) / 1600));
      if (performance.now() - lastPointer > 1800) {
        targetRot.y = Math.sin(t * 0.25) * 0.06;
        targetRot.x = Math.sin(t * 0.2) * 0.03;
      }
      const ease = Math.min(1, dt * 1.8);
      group.rotation.y += (targetRot.y - group.rotation.y) * ease;
      group.rotation.x += (targetRot.x - group.rotation.x) * ease;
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
      uniforms.uMap.value?.dispose();
      mesh.geometry.dispose();
      mat.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [reduced, opacityRef]);

  return <div ref={host} className={className} aria-hidden />;
}
