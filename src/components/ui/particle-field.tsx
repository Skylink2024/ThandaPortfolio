"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Hero particle field (Three.js).
 * A curved sheet of dots in perspective; a sphere-like dome pushes out of it, follows the pointer
 * (or wanders on its own), breathes and undulates with 3D simplex noise. No lines in the reel, only dots.
 */

const vert = /* glsl */ `
uniform float uTime;
uniform float uIntro;
uniform vec2 uBulge;
uniform float uRadius;
uniform float uPixel;
uniform vec2 uSize;
attribute vec2 aGrid;
attribute float aRand;
varying float vAlpha;
varying float vRed;

// Ashima 3D simplex noise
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
  vec3 p = vec3(aGrid.x * uSize.x * 0.5, aGrid.y * uSize.y * 0.5, 0.0);
  float t = uTime;
  // sheet: bends away at the sides like the inside of a cylinder, slow swell
  p.z -= 0.022 * p.x * p.x;
  p.z += 0.38 * snoise(vec3(p.x * 0.16, p.y * 0.22, t * 0.11));
  p.y += 0.08 * snoise(vec3(p.x * 0.2 + 7.0, p.y * 0.2, t * 0.09));

  // dome: a hemisphere pushed out of the sheet, its surface morphing with noise
  float r = uRadius * (1.0 + 0.06 * sin(t * 0.9));
  vec2 d = p.xy - uBulge;
  float dd = length(d);
  float wob = 1.0 + 0.1 * snoise(vec3(normalize(d + 1e-4) * 1.3 + vec2(0.0), t * 0.35)) + 0.08 * snoise(vec3(d * 0.9, t * 0.6));
  float rr = r * wob;
  float inside = 1.0 - smoothstep(rr * 0.92, rr * 1.12, dd);
  float h = sqrt(max(rr * rr - dd * dd, 0.0));
  p.z += h * 1.08 * inside;
  // pull a little towards the dome centre so the rim reads as a sphere silhouette
  p.xy -= d * 0.10 * inside * (1.0 - dd / max(rr, 0.001));

  // intro: the dome appears first, then the sheet spreads out from it
  float reveal = smoothstep(uIntro * 13.0 - 1.5, uIntro * 13.0, length(aGrid * uSize * 0.5 - uBulge) * 1.0);
  float vis = 1.0 - reveal;

  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float depth = -mv.z;
  float sz = mix(1.0, 1.9, inside) * (0.75 + aRand * 0.5);
  gl_PointSize = uPixel * sz * (14.0 / depth);

  // fades: soft edges, top edge dissolves under the headline, dome brighter
  float edgeX = smoothstep(1.0, 0.72, abs(aGrid.x));
  float edgeTop = smoothstep(1.0, 0.55, aGrid.y);
  float edgeBot = smoothstep(-1.0, -0.75, aGrid.y);
  float base = 0.34 + 0.22 * aRand;
  float a = mix(base, 0.95, inside) * edgeX * edgeTop * edgeBot;
  a *= 0.55 + 0.45 * smoothstep(-0.4, 0.6, p.z);
  vAlpha = a * vis;
  vRed = step(0.985, aRand) * (1.0 - inside);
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

type Props = { className?: string; reduced?: boolean; opacityRef?: React.RefObject<number> };

export function ParticleField({ className, reduced = false, opacityRef }: Props) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "high-performance" });
    } catch {
      return; // no WebGL: the hero still works without the field
    }
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);
    el.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0.6, 14);
    camera.lookAt(0, -0.4, 0);

    const mobile = window.innerWidth < 768;
    const cols = mobile ? 120 : 230;
    const rows = mobile ? 78 : 104;
    const count = cols * rows;
    const grid = new Float32Array(count * 2);
    const rand = new Float32Array(count);
    const pos = new Float32Array(count * 3);
    let k = 0;
    for (let j = 0; j < rows; j++)
      for (let i = 0; i < cols; i++) {
        grid[k * 2] = (i / (cols - 1)) * 2 - 1;
        grid[k * 2 + 1] = (j / (rows - 1)) * 2 - 1;
        rand[k] = Math.random();
        k++;
      }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("aGrid", new THREE.BufferAttribute(grid, 2));
    geo.setAttribute("aRand", new THREE.BufferAttribute(rand, 1));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 50);

    const size = new THREE.Vector2(mobile ? 13 : 22, mobile ? 10 : 9.5);
    const uniforms = {
      uTime: { value: 0 },
      uIntro: { value: reduced ? 1 : 0 },
      uBulge: { value: new THREE.Vector2(0, 0.3) },
      uRadius: { value: mobile ? 1.7 : 1.55 },
      uPixel: { value: (mobile ? 2.3 : 2.1) * dpr },
      uSize: { value: size },
      uOpacity: { value: 1 },
    };
    const mat = new THREE.ShaderMaterial({ vertexShader: vert, fragmentShader: frag, uniforms, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    const points = new THREE.Points(geo, mat);
    const group = new THREE.Group();
    group.add(points);
    group.rotation.x = -0.42;
    group.position.y = mobile ? -3.0 : -3.05;
    scene.add(group);

    // pointer -> point on the sheet plane (group space)
    const ray = new THREE.Raycaster();
    const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const target = new THREE.Vector2(0, 0.3);
    let lastPointer = -1e9;
    const ndc = new THREE.Vector2();
    const hit = new THREE.Vector3();
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      if (e.clientY > r.bottom || e.clientY < r.top) return;
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(ndc, camera);
      const inv = group.matrixWorld.clone().invert();
      const local = ray.ray.clone().applyMatrix4(inv);
      if (local.intersectPlane(plane, hit)) {
        target.set(THREE.MathUtils.clamp(hit.x, -size.x * 0.36, size.x * 0.36), THREE.MathUtils.clamp(hit.y, -size.y * 0.2, size.y * 0.28));
        lastPointer = performance.now();
      }
    };
    if (!mobile) window.addEventListener("pointermove", onMove);

    const resize = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // keep the sheet filling the width on narrow/wide screens
      camera.fov = w / h < 1 ? 52 : 34;
      camera.updateProjectionMatrix();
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
      uniforms.uTime.value = reduced ? 3 : t;
      if (!reduced) uniforms.uIntro.value = Math.min(1, Math.max(0, (performance.now() - start - 500) / 2600));
      // idle wander when the pointer is away
      if (performance.now() - lastPointer > 2500) {
        target.set(Math.sin(t * 0.21) * size.x * 0.1 - size.x * 0.12, 0.35 + Math.sin(t * 0.33) * 0.3);
      }
      const b = uniforms.uBulge.value;
      b.x += (target.x - b.x) * Math.min(1, dt * 1.6);
      b.y += (target.y - b.y) * Math.min(1, dt * 1.6);
      group.rotation.y = Math.sin(t * 0.12) * 0.06;
      uniforms.uOpacity.value = opacityRef?.current ?? 1;
      renderer.render(scene, camera);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      ro.disconnect();
      io.disconnect();
      geo.dispose();
      mat.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [reduced, opacityRef]);

  return <div ref={host} className={className} aria-hidden />;
}
