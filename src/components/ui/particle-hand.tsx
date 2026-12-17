"use client";

import { useCallback } from "react";
import * as THREE from "three";
import { HalftoneFigure } from "@/components/ui/halftone-figure";

/**
 * Stylised pointing hand — same homepage foam tone as the face
 * (soft additive white dots + sparse red), not a photoreal hand.
 * Index aims up-left toward “Build your stack.”
 */

function buildPointingHandGeo() {
  const s = new THREE.Shape();
  // wrist → palm → curled fingers mass → long index → thumb
  s.moveTo(-0.05, -0.2);
  s.lineTo(0.07, -0.2);
  s.quadraticCurveTo(0.1, -0.1, 0.09, 0.0);
  s.quadraticCurveTo(0.13, 0.08, 0.11, 0.14);
  s.quadraticCurveTo(0.07, 0.17, 0.03, 0.15);
  s.quadraticCurveTo(0.01, 0.19, -0.02, 0.17);
  // index finger
  s.lineTo(-0.03, 0.3);
  s.quadraticCurveTo(-0.05, 0.44, -0.07, 0.5);
  s.quadraticCurveTo(-0.1, 0.52, -0.11, 0.48);
  s.quadraticCurveTo(-0.09, 0.36, -0.08, 0.24);
  // thumb
  s.quadraticCurveTo(-0.12, 0.12, -0.16, 0.06);
  s.quadraticCurveTo(-0.22, 0.04, -0.23, -0.02);
  s.quadraticCurveTo(-0.2, -0.08, -0.14, -0.06);
  s.quadraticCurveTo(-0.09, -0.1, -0.07, -0.16);
  s.quadraticCurveTo(-0.06, -0.2, -0.05, -0.2);

  const geo = new THREE.ExtrudeGeometry(s, {
    depth: 0.06,
    bevelEnabled: true,
    bevelThickness: 0.016,
    bevelSize: 0.012,
    bevelSegments: 3,
    curveSegments: 24,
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
      mesh.rotation.set(-0.1, 0.65, 0.35);
      mesh.scale.setScalar(1.55);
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
      framing={{ camPos: [0.04, 0.1, 1.25], lookAt: [-0.02, 0.12, 0], fov: 32 }}
      yClip={[-0.45, 0.6]}
      introCenter={[0, 0.08, 0]}
      baseRot={{ x: 0.05, y: -0.1 }}
    />
  );
}
