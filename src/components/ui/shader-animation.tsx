"use client"

/**
 * ShaderAnimation: animated glowing contour lines (Three.js full-screen shader).
 *
 * Source: the "fluid sim" component Brike shared. The fragment shader's line maths is kept as-is.
 * Adaptations for the Brike Web hero:
 *  - `className` replaces the hard-coded `w-full h-screen`, so it can fill any parent (default kept).
 *  - optional `tint` / `tintMix` recolour the RGB lines toward one hue (electric blue in the hero),
 *    `intensity` scales the glow and `speed` scales time.
 *  - pixel ratio is capped (`maxDpr`) and the loop pauses while off-screen or when the tab is hidden.
 *  - `prefers-reduced-motion`: one still frame, no loop.
 *  - typed uniforms (no `any`), ResizeObserver instead of window resize only.
 */

import { useEffect, useRef } from "react"
import * as THREE from "three"
import { cn } from "@/lib/cn"

type Uniforms = {
  time: { value: number }
  resolution: { value: THREE.Vector2 }
  tint: { value: THREE.Color }
  tintMix: { value: number }
  intensity: { value: number }
}

export type ShaderAnimationProps = {
  className?: string
  /** CSS colour the lines are pulled toward. */
  tint?: string
  /** 0 = original RGB lines, 1 = fully tinted. */
  tintMix?: number
  /** Glow multiplier. 1 = original. */
  intensity?: number
  /** Time multiplier. 1 = original speed. */
  speed?: number
  /** Device-pixel-ratio cap for performance. */
  maxDpr?: number
}

export function ShaderAnimation({
  className = "w-full h-screen",
  tint = "#ffffff",
  tintMix = 0,
  intensity = 1,
  speed = 1,
  maxDpr = 1.5,
}: ShaderAnimationProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<{
    camera: THREE.Camera
    scene: THREE.Scene
    renderer: THREE.WebGLRenderer
    uniforms: Uniforms
    animationId: number
  } | null>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const container = containerRef.current
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    // Vertex shader
    const vertexShader = `
      void main() {
        gl_Position = vec4( position, 1.0 );
      }
    `

    // Fragment shader (original line maths; tint + intensity applied after)
    const fragmentShader = `
      #define TWO_PI 6.2831853072
      #define PI 3.14159265359

      precision highp float;
      uniform vec2 resolution;
      uniform float time;
      uniform vec3 tint;
      uniform float tintMix;
      uniform float intensity;

      void main(void) {
        vec2 uv = (gl_FragCoord.xy * 2.0 - resolution.xy) / min(resolution.x, resolution.y);
        float t = time*0.05;
        float lineWidth = 0.002;

        vec3 color = vec3(0.0);
        for(int j = 0; j < 3; j++){
          for(int i=0; i < 5; i++){
            color[j] += lineWidth*float(i*i) / abs(fract(t - 0.01*float(j)+float(i)*0.01)*5.0 - length(uv) + mod(uv.x+uv.y, 0.2));
          }
        }

        // tint: collapse the RGB lines to one hue and thin them (a softer, finer glow)
        float lum = max(color.r, max(color.g, color.b));
        float thin = pow(min(lum, 3.0) / 3.0, 1.7) * 3.0;
        vec3 tinted = tint * thin + vec3(pow(thin / 3.0, 3.0)) * 0.6;
        color = mix(color, tinted, tintMix) * intensity;

        gl_FragColor = vec4(color[0],color[1],color[2],1.0);
      }
    `

    // Initialize Three.js scene
    const camera = new THREE.Camera()
    camera.position.z = 1

    const scene = new THREE.Scene()
    const geometry = new THREE.PlaneGeometry(2, 2)

    const uniforms: Uniforms = {
      time: { value: 1.0 },
      resolution: { value: new THREE.Vector2() },
      tint: { value: new THREE.Color(tint) },
      tintMix: { value: tintMix },
      intensity: { value: intensity },
    }

    const material = new THREE.ShaderMaterial({
      uniforms: uniforms,
      vertexShader: vertexShader,
      fragmentShader: fragmentShader,
    })

    const mesh = new THREE.Mesh(geometry, material)
    scene.add(mesh)

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, maxDpr))
    renderer.domElement.style.display = "block"
    renderer.domElement.style.width = "100%"
    renderer.domElement.style.height = "100%"

    container.appendChild(renderer.domElement)

    // Handle resize (container-driven, so it fits the hero rather than the window)
    const onResize = () => {
      const width = container.clientWidth
      const height = container.clientHeight
      renderer.setSize(width, height, false)
      uniforms.resolution.value.x = renderer.domElement.width
      uniforms.resolution.value.y = renderer.domElement.height
      if (reduced) renderer.render(scene, camera)
    }

    onResize()
    const ro = new ResizeObserver(onResize)
    ro.observe(container)

    // Only animate while visible
    let visible = true
    const io = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? false
      if (visible && !reduced && sceneRef.current && !sceneRef.current.animationId) animate()
    })
    io.observe(container)

    // Animation loop
    let last = 0
    const animate = () => {
      if (!visible || document.hidden) {
        last = 0
        if (sceneRef.current) sceneRef.current.animationId = 0
        return
      }
      const animationId = requestAnimationFrame(animate)
      // Frame-rate independent: the original +0.05 per frame, normalised to 60 fps.
      const now = performance.now()
      const dt = last ? Math.min(now - last, 50) : 1000 / 60
      last = now
      uniforms.time.value += 0.05 * speed * (dt / (1000 / 60))
      renderer.render(scene, camera)

      if (sceneRef.current) {
        sceneRef.current.animationId = animationId
      }
    }
    const onVisibility = () => {
      if (!document.hidden && !reduced && sceneRef.current && !sceneRef.current.animationId) animate()
    }
    document.addEventListener("visibilitychange", onVisibility)

    // Store scene references for cleanup
    sceneRef.current = {
      camera,
      scene,
      renderer,
      uniforms,
      animationId: 0,
    }

    // Start animation (or one still frame for reduced motion)
    if (reduced) {
      uniforms.time.value = 24
      renderer.render(scene, camera)
    } else {
      animate()
    }

    // Cleanup function
    return () => {
      ro.disconnect()
      io.disconnect()
      document.removeEventListener("visibilitychange", onVisibility)

      if (sceneRef.current) {
        cancelAnimationFrame(sceneRef.current.animationId)

        if (container && sceneRef.current.renderer.domElement) {
          container.removeChild(sceneRef.current.renderer.domElement)
        }

        sceneRef.current.renderer.dispose()
        geometry.dispose()
        material.dispose()
        sceneRef.current = null
      }
    }
  }, [tint, tintMix, intensity, speed, maxDpr])

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={cn("overflow-hidden", className)}
      style={{
        background: "#000",
        overflow: "hidden",
      }}
    />
  )
}