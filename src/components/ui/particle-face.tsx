"use client";

import { useCallback } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { HalftoneFigure } from "@/components/ui/halftone-figure";

/**
 * StackSide-style dotted bust in Brike colours (paper → red → coal),
 * bottom-right hero. Cursor scrubs the halftone dots.
 */

type Props = { className?: string; reduced?: boolean; opacityRef?: React.RefObject<number> };

export function ParticleFace({ className, reduced = false, opacityRef }: Props) {
  const build = useCallback(
    ({
      group,
      material,
      disposed,
      onReady,
    }: {
      group: THREE.Group;
      material: THREE.ShaderMaterial;
      disposed: () => boolean;
      onReady: () => void;
    }) => {
      new GLTFLoader().load("/models/bust/marble_bust_01.gltf", (gltf) => {
        if (disposed()) return;
        let geo: THREE.BufferGeometry | undefined;
        gltf.scene.traverse((o) => {
          const m = o as THREE.Mesh;
          if (m.isMesh && !geo) geo = m.geometry as THREE.BufferGeometry;
        });
        if (!geo) return;
        if (!geo.getAttribute("normal")) geo.computeVertexNormals();
        const mesh = new THREE.Mesh(geo, material);
        mesh.position.y = 0.0283;
        group.add(mesh);
        onReady();
      });
    },
    [],
  );

  return (
    <HalftoneFigure
      className={className}
      reduced={reduced}
      opacityRef={opacityRef}
      build={build}
      // fuller bust like the reference — head + shoulders
      framing={{ camPos: [0.04, 0.26, 1.2], lookAt: [0, 0.22, 0], fov: 30 }}
      yClip={[-0.18, 0.6]}
      introCenter={[0, 0.28, 0]}
      baseRot={{ x: 0.04, y: -0.18 }}
    />
  );
}
