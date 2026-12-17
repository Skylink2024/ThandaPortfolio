"use client";

/**
 * 3D WebGL halftone bust — sampled dots from the uploaded redraw pipeline,
 * inflated into a volumetric point cloud and spun on Y (true 3D, not 2D squash).
 */

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { cn } from "@/lib/utils";

type Dot = { x: number; y: number; ink: number; core: number };

type BustData = { cw: number; ch: number; dots: Dot[] };

const cache = new Map<string, Promise<BustData>>();
const SPIN_RAD_PER_SEC = (Math.PI * 2) / 16; // one full turn ~16s

function loadBust(url = "/figures/halftone-bust.bin"): Promise<BustData> {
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
        if (magic !== "HTBT") throw new Error("HalftoneBust: bad magic");
        const cw = view.getUint32(4, true);
        const ch = view.getUint32(8, true);
        const count = view.getUint32(12, true);
        const dots: Dot[] = [];
        let o = 24;
        for (let i = 0; i < count; i++) {
          dots.push({
            x: view.getFloat32(o, true),
            y: view.getFloat32(o + 4, true),
            ink: view.getFloat32(o + 8, true),
            core: view.getFloat32(o + 12, true),
          });
          o += 20;
        }
        return { cw, ch, dots };
      });
    cache.set(url, p);
  }
  return p;
}

/** Inflate the 2D silhouette into front + back shells (+ light volume fill). */
function buildCloud(data: BustData) {
  const { cw, ch, dots } = data;
  // Head/shoulder ellipsoid in normalised crop space
  const cx = cw * 0.52;
  const cy = ch * 0.38;
  const rx = cw * 0.38;
  const ry = ch * 0.48;
  const depth = 0.55; // world units after normalisation to ~[-1,1]

  type P = { x: number; y: number; z: number; ink: number; core: number; ao: number };
  const pts: P[] = [];

  for (const d of dots) {
    if (d.ink <= 1) continue;
    // Normalise to roughly unit bust centred at origin, Y up
    const nx = (d.x - cx) / rx;
    const ny = -(d.y - cy) / ry; // flip: image Y down → world Y up
    const r2 = nx * nx + ny * ny;
    // Soft radial depth — thicker in the core of the silhouette
    const shell = Math.max(0, 1 - Math.pow(Math.min(1, Math.sqrt(r2)), 1.35));
    const zMag = depth * shell * (0.72 + 0.28 * Math.min(1, d.ink / 190));
    if (zMag < 0.02) continue;

    const x = nx;
    const y = ny * (ry / rx); // keep aspect after rx normalisation
    const ao = Math.min(1, Math.max(0.35, 0.45 + (0.55 * d.core) / 400));

    // Front + back shells, then dense interior so edge-on reads as a solid form
    const layers = shell > 0.25 && d.ink > 25 ? 5 : 1;
    for (let L = 0; L <= layers; L++) {
      const t = layers === 0 ? 0 : L / layers; // 0 = front, 1 = back
      const z = zMag * (1 - 2 * t);
      const isShell = L === 0 || L === layers;
      pts.push({
        x,
        y,
        z,
        ink: d.ink * (isShell ? 1 : 0.8),
        core: d.core,
        ao: ao * (isShell ? 1 : 0.7),
      });
    }
  }

  const n = pts.length;
  const pos = new Float32Array(n * 3);
  const size = new Float32Array(n);
  const shade = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const p = pts[i];
    pos[i * 3] = p.x;
    pos[i * 3 + 1] = p.y;
    pos[i * 3 + 2] = p.z;
    // ink → point size (mirrors redraw.py dot_coverage)
    const t = Math.min(1, Math.max(0, p.ink / 190));
    size[i] = 2.4 + 2.15 * Math.pow(t, 0.6);
    // grayscale luminance for dark backdrop
    const g = Math.min(1, (0.28 + 0.72 * t) * p.ao);
    shade[i] = g;
  }
  return { pos, size, shade, count: n };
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
    gl_PointSize = aSize * uSize * uPixelRatio * (2.4 / max(0.6, -mv.z));
    gl_Position = projectionMatrix * mv;
  }
`;

const FRAG = /* glsl */ `
  varying float vShade;
  varying float vDepth;
  void main() {
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    // Soft rounded square (redraw.py corner radius ~0.42 of side)
    float r = 0.42;
    vec2 q = abs(p) - (1.0 - r);
    float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
    float a = 1.0 - smoothstep(-0.08, 0.22, d);
    if (a < 0.04) discard;
    float fog = smoothstep(4.2, 1.4, vDepth);
    float g = vShade * (0.78 + 0.22 * fog);
    gl_FragColor = vec4(vec3(g), a * 0.92);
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
    camera.position.set(0, 0.05, 3.4);

    const group = new THREE.Group();
    group.rotation.y = -0.35;
    scene.add(group);

    const uniforms = {
      uPixelRatio: { value: 1 },
      uSize: { value: 1.15 },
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

    loadBust()
      .then((bust) => {
        if (disposed) return;
        const cloud = buildCloud(bust);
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
      const target = Math.min(visH * 0.92, visH * camera.aspect * 0.95);
      group.scale.setScalar(target / 2.05);
      // sit lower-right like the Services hero framing
      group.position.set(visH * camera.aspect * 0.08, -visH * 0.06, 0);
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
