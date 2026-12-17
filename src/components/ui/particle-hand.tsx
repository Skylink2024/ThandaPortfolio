"use client";

import { useCallback } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { HalftoneFigure } from "@/components/ui/halftone-figure";

/**
 * Real pointing hand (CC0 stylised adult hand) — index aims up-left at
 * "Build your stack." Same B&W scrubbing halftone as the Services face.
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
        const root = new THREE.Group();
        gltf.scene.traverse((o) => {
          const m = o as THREE.Mesh;
          if (m.isMesh) {
            m.material = material;
            m.castShadow = false;
            m.receiveShadow = false;
          }
        });
        // model is ~0.15–0.27 m; normalize and aim index toward the headline (up-left)
        const box = new THREE.Box3().setFromObject(gltf.scene);
        const size = new THREE.Vector3();
        box.getSize(size);
        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const s = 1.15 / maxDim;
        gltf.scene.scale.setScalar(s);
        box.setFromObject(gltf.scene);
        const center = new THREE.Vector3();
        box.getCenter(center);
        gltf.scene.position.sub(center);
        // rotate so the finger points up-left toward the Plans title
        gltf.scene.rotation.set(0.15, 0.85, 0.55);
        root.add(gltf.scene);
        group.add(root);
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
      framing={{ camPos: [0.05, 0.1, 1.35], lookAt: [-0.05, 0.18, 0], fov: 30 }}
      yClip={[-0.7, 0.75]}
      introCenter={[0, 0.1, 0]}
      baseRot={{ x: 0.04, y: -0.08 }}
    />
  );
}
