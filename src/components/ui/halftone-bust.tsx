"use client";

/**
 * 3D WebGL halftone bust — silhouette rows from the uploaded sample pipeline
 * revolved into a solid of revolution (lathe), spun on Y.
 */

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { cn } from "@/lib/utils";

type Row = { y: number; xmid: number; rad: number; ink: number; core: number };

type LatheData = { cw: number; ch: number; rows: Row[] };

const cache = new Map<string, Promise<LatheData>>();
const SPIN_RAD_PER_SEC = (Math.PI * 2) / 14;

function loadLathe(url = "/figures/halftone-bust-lathe.bin"): Promise<LatheData> {
  let p = cache.get(url);
  if (!p) {
    p = fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`HalftoneBust: failed to load ${url}`);
        return res.arrayBuffer();
      })
      .then((buf) => {
        const view = new DataView(buf);
        const magic = String.fromCharCode(view.getUint8(0), view.getUint8(1), view.getUint8(2), view.getUint8(3));
        if (magic !== "HTLT") throw new Error("HalftoneBust: bad lathe magic");
        const count = view.getUint32(4, true);
        const cw = view.getFloat32(8, true);
        const ch = view.getFloat32(12, true);
        const rows: Row[] = [];
        let o = 24; // skip CX0, CY0
        for (let i = 0; i < count; i++) {
          rows.push({
            y: view.getFloat32(o, true),
            xmid: view.getFloat32(o + 4, true),
            rad: view.getFloat32(o + 8, true),
            ink: view.getFloat32(o + 12, true),
            core: view.getFloat32(o + 16, true),
          });
          o += 20;
        }
        return { cw, ch, rows };
      });
    cache.set(url, p);
  }
  return p;
}

/** Revolve silhouette half-widths into a volumetric point cloud. */
function buildLatheCloud(data: LatheData) {
  const { cw, ch, rows } = data;
  const scale = 2 / Math.max(cw, ch); // world units
  const cy = ch * 0.42;

  const pos: number[] = [];
  const sizes: number[] = [];
  const shades: number[] = [];

  for (const row of rows) {
    const y = -(row.y - cy) * scale; // flip Y
    const rad = Math.max(0.01, row.rad * scale);
    const xOff = (row.xmid - cw * 0.5) * scale * 0.15; // slight silhouette bias, mostly axial
    const tInk = Math.min(1, Math.max(0, row.ink / 190));
    const ao = Math.min(1, Math.max(0.45, 0.5 + (0.5 * row.core) / 300));
    const shade = Math.min(1, (0.3 + 0.7 * tInk) * ao);
    const baseSize = 2.2 + 2.0 * Math.pow(tInk, 0.6);

    // Circumference samples — denser on larger rings
    const ringN = Math.max(24, Math.min(96, Math.round(rad * 180)));
    for (let i = 0; i < ringN; i++) {
      const a = (i / ringN) * Math.PI * 2;
      // Soft radial jitter so rings don't look like wireframes
      const jitter = 0.92 + 0.12 * ((Math.sin(i * 12.9898 + row.y) * 43758.5453) % 1);
      const r = rad * jitter;
      const x = Math.cos(a) * r + xOff;
      const z = Math.sin(a) * r;
      pos.push(x, y, z);
      sizes.push(baseSize * (0.85 + 0.3 * ((i * 0.618) % 1)));
      shades.push(shade * (0.85 + 0.2 * Math.abs(Math.cos(a + 0.4))));
    }

    // Interior discs so edge-on stays solid (not a hollow shell)
    if (rad > 0.08) {
      const discs = 3;
      for (let d = 1; d <= discs; d++) {
        const rt = d / (discs + 1);
        const rr = rad * rt;
        const innerN = Math.max(8, Math.round(ringN * rt * 0.55));
        for (let i = 0; i < innerN; i++) {
          const a = ((i + 0.5) / innerN) * Math.PI * 2 + d * 0.37;
          pos.push(Math.cos(a) * rr + xOff, y, Math.sin(a) * rr);
          sizes.push(baseSize * 0.75);
          shades.push(shade * 0.65);
        }
      }
    }
  }

  const n = sizes.length;
  return {
    pos: new Float32Array(pos),
    size: new Float32Array(sizes),
    shade: new Float32Array(shades),
    count: n,
  };
}

const VERT = /* glsl */ `
  attribute float aSize;
  attribute float aShade;
  uniform float uPixelRatio;
  uniform float uSize;
  varying float vShade;
  varying float vDepth;
  void main() {
    vShade = aShade;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vDepth = -mv.z;
    gl_PointSize = aSize * uSize * uPixelRatio * (2.2 / max(0.55, -mv.z));
    gl_Position = projectionMatrix * mv;
  }
`;

const FRAG = /* glsl */ `
  varying float vShade;
  varying float vDepth;
  void main() {
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float r = 0.42;
    vec2 q = abs(p) - (1.0 - r);
    float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
    float a = 1.0 - smoothstep(-0.08, 0.2, d);
    if (a < 0.04) discard;
    float fog = smoothstep(4.0, 1.2, vDepth);
    float g = vShade * (0.75 + 0.25 * fog);
    gl_FragColor = vec4(vec3(g), a * 0.9);
  }
`;

export function HalftoneBust({ className }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let disposed = false;
    let raf = 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "high-performance" });
    } catch {
      return;
    }
    renderer.setClearColor(0x000000, 0);
    const canvas = renderer.domElement;
    canvas.style.display = "block";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.setAttribute("aria-hidden", "true");
    host.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 40);
    camera.position.set(0, 0.04, 3.35);

    const group = new THREE.Group();
    group.rotation.y = -0.4;
    scene.add(group);

    const uniforms = {
      uPixelRatio: { value: 1 },
      uSize: { value: 0.95 },
    };
    const material = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      uniforms,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      blending: THREE.NormalBlending,
    });

    let points: THREE.Points | null = null;

    loadLathe()
      .then((lathe) => {
        if (disposed) return;
        const cloud = buildLatheCloud(lathe);
        const geo = new THREE.BufferGeometry();
        geo.setAttribute("position", new THREE.BufferAttribute(cloud.pos, 3));
        geo.setAttribute("aSize", new THREE.BufferAttribute(cloud.size, 1));
        geo.setAttribute("aShade", new THREE.BufferAttribute(cloud.shade, 1));
        geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 3);
        points = new THREE.Points(geo, material);
        points.frustumCulled = false;
        group.add(points);
        host.dataset.ready = "true";
        resize();
      })
      .catch((err) => console.error(err));

    const resize = () => {
      const W = Math.max(1, host.clientWidth);
      const H = Math.max(1, host.clientHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      renderer.setPixelRatio(dpr);
      renderer.setSize(W, H, false);
      uniforms.uPixelRatio.value = dpr;
      camera.aspect = W / H;
      camera.updateProjectionMatrix();
      const visH = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
      const target = Math.min(visH * 0.95, visH * camera.aspect * 0.98);
      group.scale.setScalar(target / 1.85);
      group.position.set(visH * camera.aspect * 0.1, -visH * 0.08, 0);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    resize();

    const clock = new THREE.Clock();
    let visible = true;
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
    });
    io.observe(host);

    const loop = () => {
      if (disposed) return;
      raf = requestAnimationFrame(loop);
      if (!visible || !points) return;
      const dt = Math.min(0.05, clock.getDelta());
      if (!reduce) group.rotation.y += dt * SPIN_RAD_PER_SEC;
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      material.dispose();
      points?.geometry.dispose();
      renderer.dispose();
      canvas.remove();
    };
  }, []);

  return (
    <div
      ref={hostRef}
      className={cn("pointer-events-none relative h-full w-full", className)}
      aria-hidden="true"
      data-halftone-bust
    />
  );
}
