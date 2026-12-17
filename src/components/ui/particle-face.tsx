"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

/**
 * Interactive dotted face — soft foam dots (homepage ParticleField feel) stippled
 * across the real marble bust mesh so eyes / nose / lips stay readable. The head
 * turns with the pointer; a local touch bulge ripples the surface.
 */

const vert = /* glsl */ `
uniform float uTime;
uniform float uIntro;
uniform vec3 uBulge;
uniform float uRadius;
varying vec3 vWorld;
varying vec3 vNormal;
varying float vVis;
varying float vInside;
varying float vRand;
varying float vLocalY;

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

float hash(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}

void main(){
  vec3 p = position;
  p.y += 0.0283;
  vec3 N = normalize(normalMatrix * normal);
  float t = uTime;

  float n = snoise(vec3(p * 2.1 + vec3(0.0, t * 0.14, t * 0.1)));
  p += normal * (0.004 + 0.008 * n);

  vec3 d = p - uBulge;
  float dd = length(d.xy);
  float rr = uRadius * (1.0 + 0.1 * snoise(vec3(d.xy * 1.6, t * 0.4)));
  float inside = 1.0 - smoothstep(rr * 0.78, rr * 1.18, dd);
  p += normal * (0.04 * inside);

  float dist = length(p - vec3(0.0, 0.25, 0.0));
  vVis = 1.0 - smoothstep(uIntro * 1.25 - 0.05, uIntro * 1.25 + 0.45, dist);
  vInside = inside;
  vRand = hash(position * 18.0);
  vLocalY = p.y;
  vNormal = N;
  vec4 world = modelMatrix * vec4(p, 1.0);
  vWorld = world.xyz;
  gl_Position = projectionMatrix * viewMatrix * world;
}
`;

const frag = /* glsl */ `
uniform float uOpacity;
uniform float uDotScale;
uniform float uTime;
varying vec3 vWorld;
varying vec3 vNormal;
varying float vVis;
varying float vInside;
varying float vRand;
varying float vLocalY;

float hash2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}

void main(){
  // soft circular foam cells (homepage ParticleField language)
  float scale = uDotScale * mix(1.0, 0.88, vInside);
  vec3 cell = floor(vWorld * scale);
  vec3 f = fract(vWorld * scale) - 0.5;
  vec2 j = vec2(hash2(cell.xy + cell.z), hash2(cell.yz + 19.0)) - 0.5;
  float d = length(f.xy - j * 0.28);
  float soft = smoothstep(0.42, 0.14, d);
  if (soft < 0.02) discard;

  float lambert = max(0.0, dot(normalize(vNormal), normalize(vec3(0.45, 0.4, 0.9))));
  float dens = mix(0.5, 1.0, pow(lambert, 0.9));
  dens = mix(dens, 1.0, vInside * 0.5);
  if (hash2(cell.xz + 7.0) > dens) discard;

  float a = soft * (0.42 + 0.55 * lambert) * (0.75 + 0.25 * vRand);
  // crop to the face — fade neck / shoulders / plinth hard
  a *= smoothstep(0.08, 0.22, vLocalY);
  a *= smoothstep(0.62, 0.52, vLocalY);
  a *= vVis * uOpacity;
  float red = step(0.988, vRand) * (1.0 - vInside);
  vec3 col = mix(vec3(0.93), vec3(0.95, 0.12, 0.14), red);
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
      uBulge: { value: new THREE.Vector3(0.0, 0.32, 0.1) },
      uRadius: { value: 0.16 },
      uOpacity: { value: 1 },
      uDotScale: { value: 58 },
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

    // mostly facing camera so features read at this close-up
    const targetRot = { x: 0.04, y: -0.12 };
    const curRot = { x: 0.04, y: -0.12 };
    const bulgeTarget = new THREE.Vector3(0.0, 0.34, 0.12);
    let lastPointer = -1e9;
    const isMobile = () => window.innerWidth < 768;

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      if (e.clientY > r.bottom || e.clientY < r.top) return;
      const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
      const ny = -((e.clientY - r.top) / r.height) * 2 + 1;
      targetRot.y = THREE.MathUtils.clamp(-0.12 + nx * 0.4, -0.55, 0.35);
      targetRot.x = THREE.MathUtils.clamp(0.04 - ny * 0.18, -0.2, 0.22);
      bulgeTarget.set(
        THREE.MathUtils.clamp(nx * 0.12, -0.12, 0.14),
        THREE.MathUtils.clamp(0.34 + ny * 0.1, 0.22, 0.48),
        0.12,
      );
      lastPointer = performance.now();
    };
    if (!isMobile()) window.addEventListener("pointermove", onMove);

    const resize = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // tight close-up on the face — fills the bottom-right hero corner
      camera.fov = w / h < 0.9 ? 32 : 28;
      camera.position.set(0.02, 0.34, 1.15);
      camera.lookAt(0.0, 0.34, 0);
      camera.updateProjectionMatrix();
      // denser foam at this close-up so eyes / nose resolve
      uniforms.uDotScale.value = w < 700 ? 85 : 110;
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

      if (performance.now() - lastPointer > 2400) {
        targetRot.y = -0.12 + Math.sin(t * 0.22) * 0.14;
        targetRot.x = 0.04 + Math.sin(t * 0.18) * 0.035;
        bulgeTarget.set(Math.sin(t * 0.2) * 0.05, 0.34 + Math.sin(t * 0.26) * 0.04, 0.12);
      }

      const ease = Math.min(1, dt * 2.0);
      curRot.x += (targetRot.x - curRot.x) * ease;
      curRot.y += (targetRot.y - curRot.y) * ease;
      group.rotation.x = curRot.x;
      group.rotation.y = curRot.y;
      uniforms.uBulge.value.lerp(bulgeTarget, Math.min(1, dt * 1.6));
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
