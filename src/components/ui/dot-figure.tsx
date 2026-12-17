"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useReducedMotionPref } from "@/hooks/use-media-query";

type Shape = "hand" | "face";

/**
 * Soft point-cloud figure. Face turns left/right with the mouse
 * (listens on window so it follows you across the whole hero).
 */
export function DotFigure({
  shape = "face",
  className,
  trackWindow = true,
}: {
  shape?: Shape;
  className?: string;
  /** Follow the mouse anywhere on the page, not only over the canvas. */
  trackWindow?: boolean;
}) {
  const host = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionPref();

  useEffect(() => {
    const el = host.current;
    if (!el) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 40);
    camera.position.set(0, 0.1, 6.4);

    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    el.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";

    const positions: number[] = [];
    const rand: number[] = [];

    const push = (x: number, y: number, z: number) => {
      positions.push(x, y, z);
      rand.push(Math.random());
    };

    if (shape === "face") {
      // denser head oval so it reads clearly as a face
      for (let i = 0; i < 900; i++) {
        const a = Math.random() * Math.PI * 2;
        const r = Math.sqrt(Math.random()) * 1.62;
        const x = Math.cos(a) * r;
        const y = Math.sin(a) * r * 1.18 + 0.08;
        const z = (Math.random() - 0.5) * 0.42 * (1 - r / 1.62);
        push(x, y, z);
      }
      // eyes
      for (const ex of [-0.52, 0.52]) {
        for (let i = 0; i < 70; i++) {
          const a = Math.random() * Math.PI * 2;
          const r = Math.sqrt(Math.random()) * 0.18;
          push(ex + Math.cos(a) * r, 0.38 + Math.sin(a) * r * 0.75, 0.28);
        }
        // pupil
        for (let i = 0; i < 18; i++) {
          push(ex + (Math.random() - 0.5) * 0.06, 0.38 + (Math.random() - 0.5) * 0.05, 0.34);
        }
      }
      // nose bridge
      for (let i = 0; i < 35; i++) {
        const t = i / 34;
        push((Math.random() - 0.5) * 0.08, 0.22 - t * 0.4, 0.3);
      }
      // smile
      for (let i = 0; i < 90; i++) {
        const t = i / 89;
        const a = Math.PI * 0.2 + t * Math.PI * 0.6;
        push(Math.cos(a) * 0.78, -0.28 + Math.sin(a) * 0.4, 0.26);
      }
    } else {
      for (let i = 0; i < 380; i++) {
        const a = Math.random() * Math.PI * 2;
        const r = Math.sqrt(Math.random());
        push(Math.cos(a) * r * 0.95, Math.sin(a) * r * 1.15 - 0.35, (Math.random() - 0.5) * 0.28);
      }
      const fingers = [
        { x: -0.72, lean: -0.22, len: 1.55 },
        { x: -0.28, lean: -0.06, len: 1.85 },
        { x: 0.12, lean: 0.04, len: 1.95 },
        { x: 0.5, lean: 0.16, len: 1.7 },
        { x: 0.82, lean: 0.42, len: 1.15 },
      ];
      for (const f of fingers) {
        for (let i = 0; i < 90; i++) {
          const t = i / 89;
          push(f.x + f.lean * t + (Math.random() - 0.5) * 0.12, 0.55 + t * f.len, (Math.random() - 0.5) * 0.18);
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
          p.x += sin(t * 0.7 + aRand * 6.28) * 0.028;
          p.y += cos(t * 0.55 + aRand * 4.2) * 0.024;
          // soft parallax with the pointer
          p.xy += uPointer * (0.22 + aRand * 0.1);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = uPixel * (1.5 + aRand * 1.9) * (12.0 / -mv.z);
          vAlpha = 0.4 + aRand * 0.55;
        }
      `,
      fragmentShader: /* glsl */ `
        varying float vAlpha;
        void main(){
          vec2 c = gl_PointCoord - 0.5;
          float d = length(c);
          if (d > 0.5) discard;
          float soft = smoothstep(0.5, 0.1, d);
          gl_FragColor = vec4(1.0, 1.0, 1.0, soft * vAlpha);
        }
      `,
    });

    const points = new THREE.Points(geo, mat);
    const group = new THREE.Group();
    group.add(points);
    group.rotation.x = -0.12;
    scene.add(group);

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: PointerEvent) => {
      // Normalise against the hero section (or window) so left/right of the page turns the face
      const section = el.closest("section") ?? el;
      const r = section.getBoundingClientRect();
      pointer.tx = ((e.clientX - r.left) / Math.max(r.width, 1) - 0.5) * 2;
      pointer.ty = -((e.clientY - r.top) / Math.max(r.height, 1) - 0.5) * 2;
      pointer.tx = Math.max(-1, Math.min(1, pointer.tx));
      pointer.ty = Math.max(-1, Math.min(1, pointer.ty));
    };
    const target: EventTarget = trackWindow ? window : el;
    target.addEventListener("pointermove", onMove as EventListener);

    const resize = () => {
      const w = el.clientWidth || 1;
      const h = el.clientHeight || 1;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      mat.uniforms.uPixel.value = Math.max(1, Math.min(2.4, w / 420));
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
      pointer.x += (pointer.tx - pointer.x) * 0.08;
      pointer.y += (pointer.ty - pointer.y) * 0.08;
      mat.uniforms.uPointer.value.set(pointer.x * 0.28, pointer.y * 0.22);

      if (!reduced) {
        // Face looks toward the mouse on each side
        const lookY = pointer.x * 0.85;
        const lookX = -pointer.y * 0.22;
        group.rotation.y += (lookY - group.rotation.y) * 0.1;
        group.rotation.x += (lookX - 0.12 - group.rotation.x) * 0.08;
        group.rotation.z = pointer.x * 0.06;
        // gentle idle breath so it never feels frozen
        group.position.y = Math.sin(t * 0.9) * 0.04;
      }
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      target.removeEventListener("pointermove", onMove as EventListener);
      geo.dispose();
      mat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === el) el.removeChild(renderer.domElement);
    };
  }, [reduced, shape, trackWindow]);

  return <div ref={host} className={className} aria-hidden />;
}
