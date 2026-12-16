'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const COUNT = 72;
const TUBULAR = 10;
const RADIAL = 5;

export type IrisPhase = 'a' | 'b';

type FibersProps = {
  className?: string;
  onPhase?: (phase: IrisPhase) => void;
};

function smooth(value: number) {
  const clamped = Math.min(1, Math.max(0, value));
  return clamped * clamped * (3 - 2 * clamped);
}

function cycleAmount(t: number) {
  const x = ((t % 9) + 9) % 9;
  if (x < 3.1) return 0;
  if (x < 4.5) return smooth((x - 3.1) / 1.4);
  if (x < 7.2) return 1;
  return 1 - smooth((x - 7.2) / 1.4);
}

function writePose(i: number, amount: number, points: THREE.Vector3[]) {
  const angle = (i / COUNT) * Math.PI * 2;
  const strand = i / COUNT;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const bundle: Array<[number, number, number]> = [
    [-0.05 + strand * 0.85, 1.35, (i % 5) * 0.02 - 0.04],
    [0.15 + cos * 0.22, 0.45, sin * 0.18],
    [-0.2 + cos * 0.34, -0.05, sin * 0.16],
    [-0.55 + cos * 0.48, -0.72 + (i % 6) * 0.025, sin * 0.2],
  ];
  const outer = 0.82 + (i % 6) * 0.028;
  const iris: Array<[number, number, number]> = [
    [cos * 0.16, sin * 0.12, 0],
    [cos * 0.38, sin * 0.3, sin * 0.06],
    [cos * outer * 0.7, sin * outer * 0.54, cos * 0.05],
    [cos * outer, sin * outer * 0.72, Math.sin(angle * 3) * 0.04],
  ];
  for (let k = 0; k < 4; k += 1) {
    const from = bundle[k]!;
    const to = iris[k]!;
    points[k]!.set(
      from[0] + (to[0] - from[0]) * amount,
      from[1] + (to[1] - from[1]) * amount,
      from[2] + (to[2] - from[2]) * amount,
    );
  }
}

function writeTube(
  curve: THREE.CatmullRomCurve3,
  position: THREE.BufferAttribute,
  radius: number,
) {
  const frames = curve.computeFrenetFrames(TUBULAR, false);
  const point = new THREE.Vector3();
  let index = 0;
  for (let i = 0; i <= TUBULAR; i += 1) {
    const u = i / TUBULAR;
    curve.getPointAt(u, point);
    const normal = frames.normals[i]!;
    const binormal = frames.binormals[i]!;
    const r = radius * (1.2 - u * 0.62);
    for (let j = 0; j <= RADIAL; j += 1) {
      const v = (j / RADIAL) * Math.PI * 2;
      const cx = Math.cos(v);
      const sy = Math.sin(v);
      position.setXYZ(
        index,
        point.x + r * (cx * normal.x + sy * binormal.x),
        point.y + r * (cx * normal.y + sy * binormal.y),
        point.z + r * (cx * normal.z + sy * binormal.z),
      );
      index += 1;
    }
  }
  position.needsUpdate = true;
}

export function Fibers({ className, onPhase }: FibersProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const onPhaseRef = useRef(onPhase);
  const advanceRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    onPhaseRef.current = onPhase;
  }, [onPhase]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const host = root;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 30);
    camera.position.set(0, 0, 4.6);

    scene.add(new THREE.AmbientLight(0xffffff, 0.85));
    const key = new THREE.DirectionalLight(0xfff4e4, 1.4);
    key.position.set(2, 2, 3);
    scene.add(key);
    const warm = new THREE.PointLight(0xffb000, 8, 6);
    warm.position.set(0, -0.2, 1.2);
    scene.add(warm);

    const points = Array.from({ length: COUNT }, () =>
      Array.from({ length: 4 }, () => new THREE.Vector3()),
    );
    const curves = points.map((row) => new THREE.CatmullRomCurve3(row));
    const meshes: THREE.Mesh[] = [];
    const tipGeo = new THREE.SphereGeometry(0.02, 12, 12);
    const tipMat = new THREE.MeshStandardMaterial({
      color: '#fff1c4',
      emissive: '#ffb000',
      emissiveIntensity: 1.8,
      roughness: 0.28,
    });
    const tips = new THREE.InstancedMesh(tipGeo, tipMat, COUNT);
    const dummy = new THREE.Object3D();

    curves.forEach((curve, i) => {
      writePose(i, reduce ? 1 : 0, points[i]!);
      curve.updateArcLengths();
      const geo = new THREE.TubeGeometry(curve, TUBULAR, 0.018, RADIAL, false);
      const mat = new THREE.MeshStandardMaterial({
        color: new THREE.Color().setHSL(0.07, 0.42, 0.16 + (i % 5) * 0.025),
        roughness: 0.48,
        metalness: 0.22,
      });
      const mesh = new THREE.Mesh(geo, mat);
      meshes.push(mesh);
      scene.add(mesh);
    });
    scene.add(tips);

    let frame = 0;
    let elapsed = reduce ? 6 : 0;
    let last = performance.now();
    let phase: IrisPhase = reduce ? 'b' : 'a';
    onPhaseRef.current?.(phase);

    function resize() {
      const width = host.clientWidth || 1;
      const height = host.clientHeight || 1;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    }

    function apply(amount: number) {
      curves.forEach((curve, i) => {
        writePose(i, amount, points[i]!);
        curve.updateArcLengths();
        const geo = meshes[i]!.geometry as THREE.TubeGeometry;
        writeTube(curve, geo.attributes.position as THREE.BufferAttribute, 0.007 + (i % 3) * 0.0015);
        geo.computeVertexNormals();
        const tip = curve.getPointAt(1);
        dummy.position.copy(tip);
        dummy.scale.setScalar(0.85 + (i % 4) * 0.08);
        dummy.updateMatrix();
        tips.setMatrixAt(i, dummy.matrix);
      });
      tips.instanceMatrix.needsUpdate = true;
      warm.position.set(amount > 0.5 ? 0 : -0.2, amount > 0.5 ? 0 : -0.45, 1.1);
    }

    function render(now: number) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      elapsed += dt;
      const amount = cycleAmount(elapsed);
      apply(amount);
      const next: IrisPhase = amount > 0.55 ? 'b' : 'a';
      if (next !== phase) {
        phase = next;
        onPhaseRef.current?.(phase);
      }
      renderer.render(scene, camera);
      if (!reduce) frame = requestAnimationFrame(render);
    }

    advanceRef.current = () => {
      const x = ((elapsed % 9) + 9) % 9;
      elapsed += x < 4.5 ? 4.5 - x : 9 - x + 0.05;
    };

    const onAdvance = () => advanceRef.current?.();
    host.addEventListener('iris-advance', onAdvance);
    resize();
    apply(reduce ? 1 : 0);
    renderer.render(scene, camera);
    if (!reduce) frame = requestAnimationFrame(render);
    const observer = new ResizeObserver(resize);
    observer.observe(host);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      host.removeEventListener('iris-advance', onAdvance);
      meshes.forEach((mesh) => {
        mesh.geometry.dispose();
        (mesh.material as THREE.Material).dispose();
      });
      tipGeo.dispose();
      tipMat.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={rootRef} className={className} aria-hidden="true" />;
}

export function advanceFibers(node: HTMLElement | null) {
  node?.dispatchEvent(new Event('iris-advance'));
}
