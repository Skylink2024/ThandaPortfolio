"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

/**
 * Two classical marble busts in one WebGL canvas (Three.js).
 * Model: "Marble Bust 01" by Poly Haven (CC0). Left: cracked "imperfect" marble (procedural Voronoi cracks).
 * Right: polished marble wearing modelled sunglasses. Both turn on Y with `progressRef` (0..1 scroll progress).
 */

const CRACK_PARS = /* glsl */ `
varying vec3 vObj;
vec3 hash3(vec3 p){p=vec3(dot(p,vec3(127.1,311.7,74.7)),dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6)));return fract(sin(p)*43758.5453123);}
// distance to the nearest Voronoi edge (F2-F1 style, Inigo Quilez)
float voronoiEdge(vec3 x){
  vec3 n=floor(x);vec3 f=fract(x);vec3 mr;float md=8.0;
  for(int k=-1;k<=1;k++)for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
    vec3 g=vec3(float(i),float(j),float(k));vec3 o=hash3(n+g);vec3 r=g+o-f;float d=dot(r,r);
    if(d<md){md=d;mr=r;}
  }
  md=8.0;
  for(int k=-2;k<=2;k++)for(int j=-2;j<=2;j++)for(int i=-2;i<=2;i++){
    vec3 g=vec3(float(i),float(j),float(k));vec3 o=hash3(n+g);vec3 r=g+o-f;
    if(dot(mr-r,mr-r)>0.00001) md=min(md,dot(0.5*(mr+r),normalize(r-mr)));
  }
  return md;
}
float vnoise(vec3 p){
  vec3 i=floor(p);vec3 f=fract(p);f=f*f*(3.0-2.0*f);
  float n000=hash3(i).x,n100=hash3(i+vec3(1,0,0)).x,n010=hash3(i+vec3(0,1,0)).x,n110=hash3(i+vec3(1,1,0)).x;
  float n001=hash3(i+vec3(0,0,1)).x,n101=hash3(i+vec3(1,0,1)).x,n011=hash3(i+vec3(0,1,1)).x,n111=hash3(i+vec3(1,1,1)).x;
  return mix(mix(mix(n000,n100,f.x),mix(n010,n110,f.x),f.y),mix(mix(n001,n101,f.x),mix(n011,n111,f.x),f.y),f.z);
}
`;

function crackMaterial(base: THREE.MeshStandardMaterial) {
  const m = base.clone();
  m.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vObj;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvObj = position;");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\n" + CRACK_PARS).replace(
      "#include <map_fragment>",
      `#include <map_fragment>
      {
        // sparse, branching cracks: Voronoi edges broken up by a low-frequency mask
        vec3 q = vObj * 11.0 + vec3(0.0, 0.0, 3.1);
        float e1 = voronoiEdge(q);
        float e2 = voronoiEdge(vObj * 26.0 + 11.0);
        float mask1 = smoothstep(0.42, 0.55, vnoise(vObj * 9.0 + 2.0));
        float mask2 = smoothstep(0.55, 0.7, vnoise(vObj * 14.0 + 7.0));
        float crack = (1.0 - smoothstep(0.004, 0.022, e1)) * mask1;
        float fine = (1.0 - smoothstep(0.0, 0.018, e2)) * mask2 * 0.7;
        float c = max(crack, fine) * smoothstep(0.03, 0.14, vObj.y);
        diffuseColor.rgb *= 1.0 - 0.72 * c;
      }`,
    );
  };
  m.customProgramCacheKey = () => "crack";
  return m;
}

function makeGlasses() {
  const g = new THREE.Group();
  const frameMat = new THREE.MeshStandardMaterial({ color: 0xd2cfc9, metalness: 0.25, roughness: 0.28 });
  const lensMat = new THREE.MeshPhysicalMaterial({ color: 0x9ea1a6, metalness: 0.1, roughness: 0.1, transparent: true, opacity: 0.72, emissive: 0x2a2c30, clearcoat: 1, side: THREE.DoubleSide });
  // teardrop-ish aviator lens
  const s = new THREE.Shape();
  s.moveTo(-0.025, 0.012);
  s.bezierCurveTo(-0.022, 0.022, 0.02, 0.022, 0.025, 0.013);
  s.bezierCurveTo(0.029, 0.0, 0.022, -0.02, 0.006, -0.021);
  s.bezierCurveTo(-0.012, -0.022, -0.028, -0.008, -0.025, 0.012);
  const pts = s.getSpacedPoints(90).map((p) => new THREE.Vector3(p.x, p.y, 0));
  const curve = new THREE.CatmullRomCurve3(pts, true);
  for (const side of [-1, 1]) {
    const lens = new THREE.Mesh(new THREE.ShapeGeometry(s, 24), lensMat);
    const rim = new THREE.Mesh(new THREE.TubeGeometry(curve, 140, 0.0013, 8, true), frameMat);
    const L = new THREE.Group();
    L.add(lens, rim);
    L.scale.x = side; // mirror so both noses sides match
    L.position.x = side * 0.0375;
    L.rotation.y = side * 0.16;
    g.add(L);
    const temple = new THREE.Mesh(new THREE.CylinderGeometry(0.0013, 0.0013, 0.15, 8), frameMat);
    temple.rotation.x = Math.PI / 2;
    temple.position.set(side * 0.077, 0.011, -0.08);
    temple.rotation.y = side * 0.05;
    g.add(temple);
  }
  const bridge = new THREE.Mesh(new THREE.TorusGeometry(0.0115, 0.0013, 8, 24, Math.PI), frameMat);
  bridge.position.y = 0.01;
  g.add(bridge);
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.001, 0.001, 0.03, 6), frameMat);
  bar.rotation.z = Math.PI / 2;
  bar.position.y = 0.019;
  g.add(bar);
  return g;
}

type Props = { className?: string; progressRef: React.RefObject<number>; reduced?: boolean };

export function Busts({ className, progressRef, reduced = false }: Props) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let disposed = false;
    let cleanup = () => {};

    const start = () => {
      let renderer: THREE.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      } catch {
        return;
      }
      const mobile = window.matchMedia("(max-width: 767px)").matches;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.35 : 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      el.appendChild(renderer.domElement);
      renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(30, 1, 0.01, 20);
      scene.add(new THREE.HemisphereLight(0xffffff, 0xa9a49c, 1.15));
      const key = new THREE.DirectionalLight(0xffffff, 2.9);
      key.position.set(0.5, 1.3, 1.2);
      scene.add(key);
      const rim = new THREE.DirectionalLight(0xfff4ea, 1.1);
      rim.position.set(0, 0.6, -1.5);
      scene.add(rim);

      const tl = new THREE.TextureLoader();
      const diff = tl.load("/models/bust/bust-diffuse.webp");
      diff.flipY = false;
      diff.colorSpace = THREE.SRGBColorSpace;
      const nor = tl.load("/models/bust/bust-normal.webp");
      nor.flipY = false;
      const marble = new THREE.MeshStandardMaterial({ map: diff, normalMap: nor, normalScale: new THREE.Vector2(0.9, 0.9), roughness: 0.58, metalness: 0 });
      const cracked = crackMaterial(marble);

      const left = new THREE.Group();
      const right = new THREE.Group();
      scene.add(left, right);

      new GLTFLoader().load("/models/bust/marble_bust_01.gltf", (gltf) => {
        if (disposed) return;
        let geo: THREE.BufferGeometry | null = null;
        gltf.scene.traverse((o) => {
          if ((o as THREE.Mesh).isMesh && !geo) geo = (o as THREE.Mesh).geometry;
        });
        if (!geo) return;
        const a = new THREE.Mesh(geo, cracked);
        const b = new THREE.Mesh(geo, marble);
        a.position.y = b.position.y = 0.0283;
        left.add(a);
        const glasses = makeGlasses();
        glasses.position.set(-0.034, 0.388, 0.13);
        glasses.scale.setScalar(0.94);
        glasses.rotation.set(0.05, -0.18, 0);
        b.add(glasses);
        glasses.position.y -= 0.0283;
        right.add(b);
        resize();
      });

      let enter = 0;
      const resize = () => {
        const w = el.clientWidth;
        const h = el.clientHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        const portrait = w / h < 0.9;
        camera.fov = portrait ? 34 : 30;
        camera.position.set(0, portrait ? 0.55 : 0.3, portrait ? 2.6 : 1.26);
        camera.lookAt(0, portrait ? 0.55 : 0.29, 0);
        camera.updateProjectionMatrix();
        const halfH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
        const halfW = halfH * camera.aspect;
        left.userData.x = -halfW * (portrait ? 0.95 : 0.7);
        right.userData.x = halfW * (portrait ? 0.98 : 0.8);
        left.position.y = portrait ? -0.16 : -0.13;
        right.position.y = portrait ? -0.18 : -0.165;
        const sc = portrait ? 1.05 : 1.15;
        left.scale.setScalar(sc);
        right.scale.setScalar(sc * 1.03);
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(el);

      let visible = true;
      const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
      io.observe(el);

      const clock = new THREE.Clock();
      let raf = 0;
      const loop = () => {
        raf = requestAnimationFrame(loop);
        if (!visible) return;
        const t = clock.getElapsedTime();
        const p = reduced ? 0.5 : (progressRef.current ?? 0);
        enter += (Math.min(1, p * 4) - enter) * 0.08;
        const ease = reduced ? 1 : 1 - Math.pow(1 - enter, 3);
        // left faces right (towards the copy), right faces left; both turn on Y with scroll
        left.rotation.y = 1.5 - 0.4 * p + Math.sin(t * 0.5) * 0.015;
        right.rotation.y = -1.72 + 0.4 * p + Math.sin(t * 0.45 + 1) * 0.015;
        left.position.x = (left.userData.x ?? 0) - (1 - ease) * 0.25;
        right.position.x = (right.userData.x ?? 0) + (1 - ease) * 0.25;
        renderer.render(scene, camera);
      };
      loop();

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        renderer.dispose();
        marble.dispose();
        cracked.dispose();
        diff.dispose();
        nor.dispose();
        renderer.domElement.remove();
      };
    };

    // lazy: only build the scene when the section is near the viewport
    const lazy = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          lazy.disconnect();
          start();
        }
      },
      { rootMargin: "120% 0px" },
    );
    lazy.observe(el);
    return () => {
      disposed = true;
      lazy.disconnect();
      cleanup();
    };
  }, [progressRef, reduced]);

  return <div ref={host} className={className} aria-hidden />;
}
