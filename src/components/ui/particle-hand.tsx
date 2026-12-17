"use client";

import { useCallback } from "react";
import * as THREE from "three";
import { HalftoneFigure } from "@/components/ui/halftone-figure";

/**
 * Dotted pointing hand for Plans — scrubbing brand-colour halftone.
 * Extruded silhouette: fist + clear index finger pointing up-left.
 */

function buildPointingHandGeo() {
  // 2D silhouette (index up, thumb out, three curled fingers as a fist mass)
  const s = new THREE.Shape();
  // wrist
  s.moveTo(-0.06, -0.22);
  s.lineTo(0.08, -0.22);
  s.quadraticCurveTo(0.11, -0.12, 0.1, -0.02);
  // pinky / ring / middle knuckle mass (curled)
  s.quadraticCurveTo(0.14, 0.06, 0.12, 0.12);
  s.quadraticCurveTo(0.08, 0.16, 0.04, 0.14);
  s.quadraticCurveTo(0.02, 0.18, -0.01, 0.16);
  // index finger — long clear point
  s.lineTo(-0.02, 0.28);
  s.quadraticCurveTo(-0.04, 0.42, -0.06, 0.48);
  s.quadraticCurveTo(-0.09, 0.5, -0.1, 0.46);
  s.quadraticCurveTo(-0.08, 0.34, -0.07, 0.22);
  // web to thumb
  s.quadraticCurveTo(-0.1, 0.12, -0.14, 0.06);
  // thumb out
  s.quadraticCurveTo(-0.2, 0.04, -0.22, -0.02);
  s.quadraticCurveTo(-0.2, -0.08, -0.14, -0.06);
  s.quadraticCurveTo(-0.1, -0.08, -0.08, -0.14);
  s.quadraticCurveTo(-0.07, -0.2, -0.06, -0.22);

  const geo = new THREE.ExtrudeGeometry(s, {
    depth: 0.07,
    bevelEnabled: true,
    bevelThickness: 0.018,
    bevelSize: 0.014,
    bevelSegments: 3,
    curveSegments: 20,
  });
  geo.center();
  geo.computeVertexNormals();
  return geo;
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
      // face the camera, index aiming up-left toward the copy
      mesh.rotation.set(-0.15, 0.55, 0.25);
      mesh.scale.setScalar(1.35);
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
      framing={{ camPos: [0.05, 0.08, 1.15], lookAt: [0, 0.06, 0], fov: 32 }}
      yClip={[-0.4, 0.55]}
      introCenter={[0, 0.05, 0]}
      baseRot={{ x: 0.05, y: -0.12 }}
    />
  );
}
