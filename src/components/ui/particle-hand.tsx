"use client";

import { useCallback } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { HalftoneFigure } from "@/components/ui/halftone-figure";

/**
 * Dotted pointing hand for Plans — scrubbing brand-colour halftone.
 * Clear INDEX finger pointing up-left; visible thumb; other fingers curled.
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

  // palm
  place(new THREE.BoxGeometry(0.15, 0.18, 0.05, 2, 2, 1), [0.01, 0.0, 0], [0.2, 0.15, 0.08]);
  place(new THREE.CapsuleGeometry(0.028, 0.14, 3, 8), [-0.07, 0.0, 0.01], [0.2, 0.15, 0]);
  place(new THREE.CapsuleGeometry(0.028, 0.14, 3, 8), [0.09, 0.0, 0], [0.2, 0.15, 0.1]);

  // THUMB — clearly out to the side so it reads as a hand, not a rude gesture
  place(new THREE.CapsuleGeometry(0.025, 0.08, 4, 8), [-0.1, -0.02, 0.04], [-0.6, 0.3, 1.2]);
  place(new THREE.CapsuleGeometry(0.022, 0.055, 4, 8), [-0.14, 0.04, 0.06], [-0.3, 0.4, 1.0]);

  // INDEX — longest, pointing up-left (toward copy)
  place(new THREE.CapsuleGeometry(0.023, 0.13, 4, 10), [-0.02, 0.18, 0.02], [-0.08, 0.1, -0.35]);
  place(new THREE.CapsuleGeometry(0.02, 0.1, 4, 10), [-0.06, 0.3, 0.03], [-0.05, 0.1, -0.4]);

  // middle / ring / pinky — shorter curls, clearly below the index tip
  place(new THREE.CapsuleGeometry(0.021, 0.055, 3, 8), [0.03, 0.1, 0.02], [1.2, 0.05, 0]);
  place(new THREE.CapsuleGeometry(0.019, 0.04, 3, 8), [0.03, 0.07, 0.065], [2.05, 0.05, 0]);

  place(new THREE.CapsuleGeometry(0.019, 0.05, 3, 8), [0.06, 0.09, 0.015], [1.3, 0.08, 0.05]);
  place(new THREE.CapsuleGeometry(0.017, 0.035, 3, 8), [0.06, 0.06, 0.055], [2.1, 0.08, 0.05]);

  place(new THREE.CapsuleGeometry(0.016, 0.04, 3, 8), [0.09, 0.075, 0.01], [1.4, 0.1, 0.1]);
  place(new THREE.CapsuleGeometry(0.014, 0.03, 3, 8), [0.09, 0.05, 0.045], [2.15, 0.1, 0.1]);

  // wrist
  place(new THREE.CylinderGeometry(0.05, 0.06, 0.11, 12), [0.02, -0.14, -0.01], [0.25, 0.1, 0.05]);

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
      // angle so index aims up-left toward the headline
      mesh.rotation.set(0.08, 0.55, 0.35);
      mesh.position.set(0.04, 0.02, 0);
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
      framing={{ camPos: [0.06, 0.12, 0.95], lookAt: [0.02, 0.12, 0], fov: 32 }}
      yClip={[-0.28, 0.48]}
      introCenter={[0, 0.1, 0]}
      baseRot={{ x: 0.04, y: -0.1 }}
    />
  );
}
