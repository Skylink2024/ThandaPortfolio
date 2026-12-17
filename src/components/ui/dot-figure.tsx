"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useReducedMotionPref } from "@/hooks/use-media-query";

type Shape = "hand" | "face";

/** Soft point-cloud figure (hand or face) — same foam language as the hero field. */
export function DotFigure({ shape = "hand", className }: { shape?: Shape; className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionPref();

  useEffect(() => {
    const el = host.current;
    if (!el) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 40);
    camera.position.set(0, 0.15, 7.2);

    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    el.appendChild(renderer.domElement);

    const positions: number[] = [];
    const rand: number[] = [];

    const push = (x: number, y: number, z: number) => {
      positions.push(x, y, z);
      rand.push(Math.random());
    };

    if (shape === "face") {
      // head disc
      for (let i = 0; i < 520; i++) {
        const a = Math.random() * Math.PI * 2;
        const r = Math.sqrt(Math.random()) * 1.55;
        const x = Math.cos(a) * r;
        const y = Math.sin(a) * r * 1.12 + 0.15;
        const z = (Math.random() - 0.5) * 0.35 * (1 - r / 1.55);
        push(x, y, z);
      }
      // eyes
      for (const ex of [-0.48, 0.48]) {
        for (let i = 0; i < 40; i++) {
          const a = Math.random() * Math.PI * 2;
          const r = Math.sqrt(Math.random()) * 0.16;
          push(ex + Math.cos(a) * r, 0.35 + Math.sin(a) * r * 0.7, 0.22);
        }
      }
      // smile arc
      for (let i = 0; i < 70; i++) {
        const t = i / 69;
        const a = Math.PI * 0.18 + t * Math.PI * 0.64;
        push(Math.cos(a) * 0.72, -0.25 + Math.sin(a) * 0.42, 0.2);
      }
    } else {
      // palm
      for (let i = 0; i < 380; i++) {
        const a = Math.random() * Math.PI * 2;
        const r = Math.sqrt(Math.random());
        const x = Math.cos(a) * r * 0.95;
        const y = Math.sin(a) * r * 1.15 - 0.35;
        const z = (Math.random() - 0.5) * 0.28;
        push(x, y, z);
      }
      // fingers
      const fingers = [
        { x: -0.72, lean: -0.22, len: 1.55 },
        { x: -0.28, lean: -0.06, len: 1.85 },
        { x: 0.12, lean: 0.04, len: 1.95 },
        { x: 0.5, lean: 0.16, len: 1.7 },
        { x: 0.82, lean: 0.42, len: 1.15 }, // thumb
      ];
      for (const f of fingers) {
        for (let i = 0; i < 90; i++) {
          const t = i / 89;
          const wob = (Math.random() - 0.5) * 0.12;
          const x = f.x + f.lean * t + wob;
          const y = 0.55 + t * f.len + (Math.random() - 0.5) * 0.06;
          const z = (Math.random() - 0.5) * 0.18;
          push(x, y, z);
        }
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute("aRand", new THREE.Float32BufferAttribute(rand, 1));

    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPixel: { value: 1 },
        uPointer: { value: new THREE.Vector2(0, 0) },
      },
      vertexShader: /* glsl */ `
        uniform float uTime;
        uniform float uPixel;
        uniform vec2 uPointer;
        attribute float aRand;
        varying float vAlpha;
        void main(){
          vec3 p = position;
          float t = uTime;
          p.x += sin(t * 0.7 + aRand * 6.28) * 0.035;
          p.y += cos(t * 0.55 + aRand * 4.2) * 0.03;
          p.xy += uPointer * (0.18 + aRand * 0.12);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = uPixel * (1.4 + aRand * 1.8) * (11.0 / -mv.z);
          vAlpha = 0.35 + aRand * 0.55;
        }
      `,
      fragmentShader: /* glsl */ `
        varying float vAlpha;
        void main(){
          vec2 c = gl_PointCoord - 0.5;
          float d = length(c);
          if (d > 0.5) discard;
          float soft = smoothstep(0.5, 0.08, d);
          gl_FragColor = vec4(1.0, 1.0, 1.0, soft * vAlpha);
        }
      `,
    });

    const points = new THREE.Points(geo, mat);
    const group = new THREE.Group();
    group.add(points);
    group.rotation.x = -0.18;
    scene.add(group);

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      pointer.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      pointer.ty = -((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    el.addEventListener("pointermove", onMove);

    const resize = () => {
      const w = el.clientWidth || 1;
      const h = el.clientHeight || 1;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      mat.uniforms.uPixel.value = Math.max(1, Math.min(2.2, w / 480));
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();

    let raf = 0;
    let start = performance.now();
    let visible = true;
    const io = new IntersectionObserver(([e]) => {
      visible = !!e?.isIntersecting;
    }, { threshold: 0.05 });
    io.observe(el);

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      const t = (now - start) / 1000;
      mat.uniforms.uTime.value = t;
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;
      mat.uniforms.uPointer.value.set(pointer.x * 0.35, pointer.y * 0.35);
      if (!reduced) {
        group.rotation.y = Math.sin(t * 0.35) * 0.55 + t * 0.08;
        group.rotation.z = Math.sin(t * 0.22) * 0.08;
      }
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      el.removeEventListener("pointermove", onMove);
      geo.dispose();
      mat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === el) el.removeChild(renderer.domElement);
    };
  }, [reduced, shape]);

  return <div ref={host} className={className} aria-hidden />;
}
