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
  // Upright cartoon hand, then rotate so the tip aims up-left at the title
  s.moveTo(-0.05, -0.2);
  s.lineTo(0.07, -0.2);
  s.lineTo(0.1, -0.02);
  s.quadraticCurveTo(0.14, 0.02, 0.1, 0.05);
  s.lineTo(0.07, 0.02);
  s.quadraticCurveTo(0.12, 0.07, 0.07, 0.1);
  s.lineTo(0.04, 0.06);
  s.quadraticCurveTo(0.09, 0.12, 0.035, 0.14);
  s.lineTo(0.01, 0.09);
  s.lineTo(-0.01, 0.32);
  s.quadraticCurveTo(-0.03, 0.4, -0.07, 0.37);
  s.quadraticCurveTo(-0.1, 0.33, -0.07, 0.28);
  s.lineTo(-0.05, 0.08);
  s.quadraticCurveTo(-0.14, 0.04, -0.18, -0.04);
  s.quadraticCurveTo(-0.2, -0.1, -0.14, -0.12);
  s.lineTo(-0.06, -0.08);
  s.quadraticCurveTo(-0.05, -0.14, -0.05, -0.2);

  const geo = new THREE.ExtrudeGeometry(s, {
    depth: 0.055,
    bevelEnabled: true,
    bevelThickness: 0.014,
    bevelSize: 0.01,
    bevelSegments: 3,
    curveSegments: 24,
  });
  geo.rotateZ((42 * Math.PI) / 180);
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
      mesh.rotation.set(0.05, 0.4, 0);
      mesh.scale.setScalar(1.5);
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
