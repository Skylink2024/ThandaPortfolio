"use client";

import { useCallback } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { HalftoneFigure } from "@/components/ui/halftone-figure";

/**
 * Pointing hand — same HalftoneFigure structure & colour as the Services face.
 * Index aims up-left at “Build your stack.”
 */

type Props = { className?: string; reduced?: boolean; opacityRef?: React.RefObject<number> };

export function ParticleHand({ className, reduced = false, opacityRef }: Props) {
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
      new GLTFLoader().load("/models/hand/pointing-hand.glb", (gltf) => {
        if (disposed()) return;
        gltf.scene.traverse((o) => {
          const m = o as THREE.Mesh;
          if (m.isMesh) {
            m.material = material;
            m.castShadow = false;
            m.receiveShadow = false;
            if (m.geometry && !m.geometry.getAttribute("normal")) m.geometry.computeVertexNormals();
          }
        });
        const box = new THREE.Box3().setFromObject(gltf.scene);
        const size = new THREE.Vector3();
        box.getSize(size);
        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        gltf.scene.scale.setScalar(1.25 / maxDim);
        box.setFromObject(gltf.scene);
        const center = new THREE.Vector3();
        box.getCenter(center);
        gltf.scene.position.sub(center);
        // finger toward the Plans title (up-left)
        gltf.scene.rotation.set(0.12, 0.8, 0.5);
        group.add(gltf.scene);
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
      framing={{ camPos: [0.04, 0.12, 1.15], lookAt: [-0.04, 0.14, 0], fov: 32 }}
      yClip={[-0.55, 0.7]}
      introCenter={[0, 0.1, 0]}
      baseRot={{ x: 0.04, y: -0.1 }}
    />
  );
}
