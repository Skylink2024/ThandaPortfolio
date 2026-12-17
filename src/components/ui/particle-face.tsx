"use client";

import { useEffect, useRef, type RefObject } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshSurfaceSampler } from "three/examples/jsm/math/MeshSurfaceSampler.js";

/**
 * Head + upper chest as homepage-style soft foam Points.
 * Same white + sparse-red discs as ParticleField — the figure IS the dots.
 */

const vert = /* glsl */ `
uniform float uTime;
uniform float uIntro;
uniform vec3 uIntroCenter;
uniform float uPixel;
uniform float uSizeMul;
attribute float aRand;
attribute vec3 aNormal;
varying float vAlpha;
varying float vRed;

vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.0-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;vec4 s1=floor(b1)*2.0+1.0;vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}

void main(){
  vec3 p = position;
  vec3 N = normalize(aNormal + 1e-4);
  float t = uTime;
  // homepage-like soft breath
  p += N * (0.002 + 0.006 * snoise(vec3(p * 2.2 + vec3(0.0, t * 0.11, t * 0.08))));
  p.y += 0.003 * snoise(vec3(p.x * 1.6 + 4.0, p.y * 1.2, t * 0.07));

  float dist = length(p - uIntroCenter);
  float vis = 1.0 - smoothstep(uIntro * 1.2 - 0.04, uIntro * 1.2 + 0.38, dist);

  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float depth = max(-mv.z, 0.4);
  float lit = max(0.0, dot(N, normalize(vec3(0.4, 0.55, 0.85))));
  float sz = uSizeMul * (0.7 + aRand * 0.5) * mix(0.85, 1.4, lit);
  gl_PointSize = uPixel * sz * (14.0 / (depth * 5.5));

  float a = (0.3 + 0.55 * lit) * (0.55 + 0.45 * aRand) * vis;
  vAlpha = a;
  vRed = step(0.985, aRand);
}
`;

const frag = /* glsl */ `
uniform float uOpacity;
varying float vAlpha;
varying float vRed;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  float m = smoothstep(0.5, 0.18, d);
  vec3 col = mix(vec3(0.93), vec3(0.95, 0.12, 0.14), vRed);
  gl_FragColor = vec4(col, m * vAlpha * uOpacity);
  if (gl_FragColor.a < 0.004) discard;
}
`;

function buildAmbient(count: number) {
  const pos = new Float32Array(count * 3);
  const nrm = new Float32Array(count * 3);
  const rand = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    pos[i * 3] = (Math.random() * 2 - 1) * 0.62;
    pos[i * 3 + 1] = (Math.random() * 2 - 1) * 0.72;
    pos[i * 3 + 2] = (Math.random() - 0.6) * 0.4;
    nrm[i * 3 + 2] = 1;
    rand[i] = Math.random();
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("aNormal", new THREE.BufferAttribute(nrm, 3));
  geo.setAttribute("aRand", new THREE.BufferAttribute(rand, 1));
  return geo;
}

type Props = { className?: string; reduced?: boolean; opacityRef?: RefObject<number> };

export function ParticleFace({ className, reduced = false, opacityRef }: Props) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let disposed = false;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "high-performance" });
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
      uIntroCenter: { value: new THREE.Vector3(0, 0.22, 0) },
      uPixel: { value: 2.15 * dpr },
      uSizeMul: { value: 1 },
      uOpacity: { value: 1 },
    };
    const mat = new THREE.ShaderMaterial({
      vertexShader: vert,
      fragmentShader: frag,
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const ambUniforms = {
      uTime: uniforms.uTime,
      uIntro: uniforms.uIntro,
      uIntroCenter: { value: new THREE.Vector3(0, 0.1, -0.15) },
      uPixel: { value: 1.25 * dpr },
      uSizeMul: { value: 0.7 },
      uOpacity: { value: 0.38 },
    };
    const ambMat = new THREE.ShaderMaterial({
      vertexShader: vert,
      fragmentShader: frag,
      uniforms: ambUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const ambGeo = buildAmbient(el.clientWidth < 700 ? 700 : 1300);
    const amb = new THREE.Points(ambGeo, ambMat);
    amb.position.set(0.04, 0.05, -0.18);
    group.add(amb);

    let faceGeo: THREE.BufferGeometry | null = null;

    new GLTFLoader().load("/models/bust/marble_bust_01.gltf", (gltf) => {
      if (disposed) return;
      let meshGeo: THREE.BufferGeometry | undefined;
      gltf.scene.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.isMesh && !meshGeo) meshGeo = m.geometry as THREE.BufferGeometry;
      });
      if (!meshGeo) return;
      if (!meshGeo.getAttribute("normal")) meshGeo.computeVertexNormals();

      // geometry y: -0.028 … 0.487 — shift so base sits near 0
      const tmp = new THREE.Mesh(meshGeo);
      tmp.position.y = 0.0283;
      tmp.updateMatrixWorld(true);
      const sampler = new MeshSurfaceSampler(tmp).build();

      const want = el.clientWidth < 700 ? 9000 : 14000;
      const pos = new Float32Array(want * 3);
      const nrm = new Float32Array(want * 3);
      const rand = new Float32Array(want);
      const p = new THREE.Vector3();
      const n = new THREE.Vector3();
      let w = 0;
      for (let i = 0; i < want * 4 && w < want; i++) {
        sampler.sample(p, n);
        p.y += 0.0283;
        // drop circular plinth; keep head + chest (chest sits ~0.05–0.18)
        if (p.y < 0.04) continue;
        const r = Math.hypot(p.x, p.z);
        if (p.y < 0.1 && r > 0.11) continue; // plinth rim
        pos[w * 3] = p.x;
        pos[w * 3 + 1] = p.y;
        pos[w * 3 + 2] = p.z;
        nrm[w * 3] = n.x;
        nrm[w * 3 + 1] = n.y;
        nrm[w * 3 + 2] = n.z;
        rand[w] = Math.random();
        w++;
      }
      faceGeo = new THREE.BufferGeometry();
      faceGeo.setAttribute("position", new THREE.BufferAttribute(pos.slice(0, w * 3), 3));
      faceGeo.setAttribute("aNormal", new THREE.BufferAttribute(nrm.slice(0, w * 3), 3));
      faceGeo.setAttribute("aRand", new THREE.BufferAttribute(rand.slice(0, w), 1));
      faceGeo.computeBoundingSphere();
      group.add(new THREE.Points(faceGeo, mat));
      resize();
    });

    const baseRot = { x: 0.02, y: -0.28 };
    group.rotation.x = baseRot.x;
    group.rotation.y = baseRot.y;
    let lastPointer = -1e9;
    const targetRot = { ...baseRot };

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return;
      const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
      const ny = -((e.clientY - r.top) / r.height) * 2 + 1;
      targetRot.y = baseRot.y + nx * 0.2;
      targetRot.x = baseRot.x - ny * 0.08;
      lastPointer = performance.now();
    };
    if (window.innerWidth >= 768) window.addEventListener("pointermove", onMove);

    const resize = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.fov = w / h < 0.9 ? 34 : 28;
      // frame full head + chest, leave margin so skull isn't clipped
      camera.position.set(0.04, 0.26, 1.55);
      camera.lookAt(0.01, 0.24, 0);
      camera.updateProjectionMatrix();
      uniforms.uPixel.value = (w < 700 ? 2.25 : 2.1) * dpr;
      ambUniforms.uPixel.value = (w < 700 ? 1.35 : 1.2) * dpr;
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
      uniforms.uTime.value = reduced ? 2 : t;
      if (!reduced) uniforms.uIntro.value = Math.min(1, Math.max(0, (performance.now() - start - 100) / 1700));
      if (performance.now() - lastPointer > 1600) {
        targetRot.y = baseRot.y + Math.sin(t * 0.2) * 0.07;
        targetRot.x = baseRot.x + Math.sin(t * 0.16) * 0.025;
      }
      const ease = Math.min(1, dt * 1.8);
      group.rotation.x += (targetRot.x - group.rotation.x) * ease;
      group.rotation.y += (targetRot.y - group.rotation.y) * ease;
      const op = opacityRef?.current ?? 1;
      uniforms.uOpacity.value = op;
      ambUniforms.uOpacity.value = 0.36 * op;
      renderer.render(scene, camera);
    };
    loop();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      ro.disconnect();
      io.disconnect();
      faceGeo?.dispose();
      ambGeo.dispose();
      mat.dispose();
      ambMat.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [reduced, opacityRef]);

  return <div ref={host} className={className} aria-hidden />;
}
