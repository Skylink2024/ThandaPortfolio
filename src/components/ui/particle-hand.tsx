"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Real photographed hand → B&W screen-space halftone with cursor scrub.
 * Index points up-left toward “Build your stack.”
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
uniform vec2 uMouse;
uniform float uCell;
uniform float uScrub;
uniform float uIntro;
varying vec2 vUv;

float hash2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}

void main(){
  vec4 tex = texture2D(uMap, vUv);
  float lum = dot(tex.rgb, vec3(0.299, 0.587, 0.114));
  // kill pure studio black; keep soft shadow skin
  if (lum < 0.035) discard;

  // lift midtones so the real hand reads clearly as dots
  float tone = pow(smoothstep(0.03, 0.85, lum), 0.85);
  float edge = smoothstep(0.0, 0.06, vUv.x) * smoothstep(1.0, 0.94, vUv.x)
             * smoothstep(0.0, 0.04, vUv.y) * smoothstep(1.0, 0.94, vUv.y);

  vec2 px = gl_FragCoord.xy;
  float cell = uCell;
  vec2 grid = floor(px / cell);
  vec2 center = (grid + 0.5) * cell;

  vec2 toMouse = px - uMouse;
  float scrubR = cell * 9.5;
  float scrub = exp(-dot(toMouse, toMouse) / (scrubR * scrubR)) * uScrub;
  float rnd = hash2(grid);
  vec2 dir = length(center - uMouse) > 0.5 ? normalize(center - uMouse) : vec2(1.0, 0.0);
  float ang = scrub * 1.8 + rnd * 6.2831;
  vec2 spin = vec2(cos(ang), sin(ang));
  center += dir * scrub * cell * 4.4 + spin * scrub * cell * 1.7;

  float dist = length((px - center) / cell);
  float radius = mix(0.16, 0.55, tone);
  radius *= mix(1.0, 1.55, scrub);
  radius *= mix(1.0, 0.12, scrub * scrub * (0.35 + 0.65 * rnd));

  float soft = smoothstep(radius, radius * 0.5, dist);
  if (soft < 0.02) discard;

  vec3 paper = vec3(0.96, 0.96, 0.95);
  vec3 mid = vec3(0.62, 0.62, 0.6);
  vec3 coal = vec3(0.2);
  vec3 shade = mix(coal, mid, smoothstep(0.0, 0.45, tone));
  vec3 col = mix(shade, paper, smoothstep(0.25, 1.0, tone));
  col = mix(col, vec3(1.0), scrub * 0.18);

  float a = soft * mix(0.55, 1.0, tone) * edge * uOpacity * uIntro;
  gl_FragColor = vec4(col, a);
  if (gl_FragColor.a < 0.02) discard;
}
`;

type Props = { className?: string; reduced?: boolean; opacityRef?: React.RefObject<number> };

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
      uMouse: { value: new THREE.Vector2(-9999, -9999) },
      uCell: { value: 5.5 * dpr },
      uScrub: { value: 0 },
      uIntro: { value: reduced ? 1 : 0 },
    };
    const mat = new THREE.ShaderMaterial({
      vertexShader: vert,
      fragmentShader: frag,
      uniforms,
      transparent: true,
      depthWrite: false,
    });

    // photo is 3:4 — plane matches
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.6), mat);
    // tip of index aims toward the Plans title (up-left)
    mesh.rotation.set(0.02, 0.12, 0.05);
    mesh.position.set(0.02, 0.06, 0);
    group.add(mesh);

    const loader = new THREE.TextureLoader();
    loader.load("/models/hand/pointing-hand.png", (tex) => {
      if (disposed) {
        tex.dispose();
        return;
      }
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      uniforms.uMap.value = tex;
    });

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
      mouseTarget.set((e.clientX - r.left) * dpr, (r.bottom - e.clientY) * dpr);
      scrubTarget = 1;
      lastPointer = performance.now();
      // subtle parallax toward the pointer (hand “aims” with you)
      const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
      const ny = -((e.clientY - r.top) / r.height) * 2 + 1;
      group.rotation.y = nx * 0.12;
      group.rotation.x = -ny * 0.08;
    };
    if (!isMobile()) window.addEventListener("pointermove", onMove);

    const resize = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.fov = w / h < 0.9 ? 36 : 30;
      camera.position.set(0.0, 0.08, 1.85);
      camera.lookAt(-0.05, 0.12, 0);
      camera.updateProjectionMatrix();
      uniforms.uCell.value = (w < 700 ? 5.2 : 4.4) * dpr;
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
        scrubTarget = 0;
        group.rotation.y += (Math.sin(t * 0.25) * 0.06 - group.rotation.y) * Math.min(1, dt * 1.5);
        group.rotation.x += (Math.sin(t * 0.2) * 0.03 - group.rotation.x) * Math.min(1, dt * 1.5);
      }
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
      uniforms.uMap.value?.dispose();
      mesh.geometry.dispose();
      mat.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [reduced, opacityRef]);

  return <div ref={host} className={className} aria-hidden />;
}
