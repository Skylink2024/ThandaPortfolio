"use client";

import { useCallback } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { HalftoneFigure } from "@/components/ui/halftone-figure";

/**
 * Dotted pointing hand for Plans — scrubbing brand-colour halftone.
 * Clear index finger pointing up; other fingers curled.
 */

function buildPointingHandGeo() {
  const parts: THREE.BufferGeometry[] = [];

  const place = (
    geo: THREE.BufferGeometry,
    pos: [number, number, number],
    rot: [number, number, number] = [0, 0, 0],
    scale: [number, number, number] = [1, 1, 1],
  ) => {
    const m = new THREE.Matrix4()
      .makeTranslation(...pos)
      .multiply(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...rot)))
      .multiply(new THREE.Matrix4().makeScale(...scale));
    geo.applyMatrix4(m);
    parts.push(geo);
  };

  // palm — flatter, clearer
  place(new THREE.BoxGeometry(0.16, 0.2, 0.055, 2, 2, 1), [0, 0.02, 0], [0.25, 0, 0.05]);
  // soft palm edges
  place(new THREE.CapsuleGeometry(0.03, 0.16, 3, 8), [-0.08, 0.02, 0], [0.25, 0, 0]);
  place(new THREE.CapsuleGeometry(0.03, 0.16, 3, 8), [0.08, 0.02, 0], [0.25, 0, 0]);

  // thumb
  place(new THREE.CapsuleGeometry(0.024, 0.09, 4, 8), [-0.1, 0.0, 0.035], [-0.5, 0.2, 1.05]);

  // INDEX — long clear pointer (two segments)
  place(new THREE.CapsuleGeometry(0.022, 0.14, 4, 10), [-0.03, 0.2, 0.02], [-0.05, 0, -0.05]);
  place(new THREE.CapsuleGeometry(0.02, 0.1, 4, 10), [-0.035, 0.34, 0.025], [-0.02, 0, -0.04]);

  // middle curled
  place(new THREE.CapsuleGeometry(0.022, 0.07, 3, 8), [0.02, 0.13, 0.02], [1.15, 0, 0]);
  place(new THREE.CapsuleGeometry(0.02, 0.05, 3, 8), [0.02, 0.1, 0.07], [2.0, 0, 0]);

  // ring curled
  place(new THREE.CapsuleGeometry(0.02, 0.06, 3, 8), [0.055, 0.12, 0.015], [1.25, 0, 0.05]);
  place(new THREE.CapsuleGeometry(0.018, 0.045, 3, 8), [0.055, 0.09, 0.06], [2.05, 0, 0.05]);

  // pinky curled
  place(new THREE.CapsuleGeometry(0.017, 0.05, 3, 8), [0.09, 0.1, 0.01], [1.35, 0, 0.1]);
  place(new THREE.CapsuleGeometry(0.015, 0.04, 3, 8), [0.09, 0.075, 0.05], [2.1, 0, 0.1]);

  // wrist
  place(new THREE.CylinderGeometry(0.055, 0.065, 0.12, 12), [0, -0.14, -0.01], [0.2, 0, 0]);

  const merged = mergeGeometries(parts, false);
  parts.forEach((p) => p.dispose());
  if (!merged) return new THREE.BoxGeometry(0.2, 0.4, 0.1);
  merged.computeVertexNormals();
  return merged;
}

type Props = { className?: string; reduced?: boolean; opacityRef?: React.RefObject<number> };

export function ParticleHand({ className, reduced = false, opacityRef }: Props) {
  const build = useCallback(
    ({
      group,
      material,
      onReady,
    }: {
      group: THREE.Group;
      material: THREE.ShaderMaterial;
      disposed: () => boolean;
      onReady: () => void;
    }) => {
      const geo = buildPointingHandGeo();
      const mesh = new THREE.Mesh(geo, material);
      mesh.rotation.set(0.05, 0.35, 0.15);
      mesh.position.set(0, 0, 0);
      group.add(mesh);
      onReady();
      return () => geo.dispose();
    },
    [],
  );

  return (
    <HalftoneFigure
      className={className}
      reduced={reduced}
      opacityRef={opacityRef}
      build={build}
      framing={{ camPos: [0.02, 0.14, 0.95], lookAt: [0, 0.14, 0], fov: 32 }}
      yClip={[-0.3, 0.5]}
      introCenter={[0, 0.12, 0]}
      baseRot={{ x: 0.05, y: -0.15 }}
    />
  );
}
