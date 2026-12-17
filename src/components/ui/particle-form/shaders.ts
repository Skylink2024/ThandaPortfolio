import { SNOISE3 } from "./noise.glsl";

export const VERT = /* glsl */ `
attribute vec3 aNormal;
attribute float aAO;
attribute float aRand;
attribute float aKeep;      // 0..1 stratified index used for density / mobile LOD

uniform float uTime;
uniform float uPixelRatio;
uniform float uSize;        // dot diameter in CSS px at the reference distance
uniform float uRefDist;
uniform float uNoise;       // noise amount (0 = still)
uniform float uNoiseScale;
uniform float uFoam;        // outward "foam" drift amount
uniform vec3  uPointer;     // pointer position on the z=0 plane, world space
uniform float uPointerOn;   // 0..1 smoothed presence
uniform float uRepelRadius;
uniform float uRepelStrength;
uniform float uKeep;        // fraction of points kept (density)
uniform float uLightSide;   // 0..1 strength of the key-light shading
uniform vec3  uLightDir;
uniform float uRim;         // rim / silhouette lift
uniform float uNear;
uniform float uFar;
uniform float uIntro;       // 0..1 reveal
uniform float uFadeY;       // model-space y below which dots dissolve
uniform float uFadeLen;
uniform float uSizeVar;
uniform float uContrast;
uniform float uGain;
uniform float uAOPow;
uniform float uEdge;        // 0 = no thinning, 1 = fully thin out dots seen edge-on (silhouette)

varying float vAlpha;
varying float vShade;
varying float vRand;

${SNOISE3}

void main() {
  vec3 p = position;
  vec3 n = normalize(aNormal);
  float t = uTime;

  // --- flowing noise: two octaves drifting in different directions ---
  float n1 = snoise(p * uNoiseScale + vec3(0.0, -t * 0.22, t * 0.13));
  float n2 = snoise(p * uNoiseScale * 2.3 + vec3(t * 0.17, t * 0.11, -t * 0.19));
  float flow = n1 * 0.72 + n2 * 0.28;

  // foam: soft bubbles that swell and relax, biased outward
  float bubbles = smoothstep(-0.2, 0.9, n2);
  float disp = uNoise * (flow * 0.018 + bubbles * uFoam * 0.012);

  // slow breathing of the whole surface
  disp += uNoise * 0.004 * sin(t * 0.6 + p.y * 2.0);

  p += n * disp;

  // tiny lateral drift, like foam sliding over the surface
  vec3 tang = normalize(cross(n, vec3(0.0, 1.0, 0.0)) + vec3(1e-4));
  p += tang * uNoise * 0.004 * n1;

  vec4 world = modelMatrix * vec4(p, 1.0);

  // --- pointer repel: push away from the pointer, lift toward the camera ---
  vec3 wn = normalize(mat3(modelMatrix) * n);
  vec2 dxy = world.xy - uPointer.xy;
  float dist = length(dxy);
  // soft gaussian influence: dots near the pointer swell outward along the surface
  // normal and lift slightly toward the camera (no hard hole, the foam just parts)
  float infl = exp(-(dist * dist) / (uRepelRadius * uRepelRadius * 0.5)) * uPointerOn;
  vec2 dir = dist > 1e-4 ? dxy / dist : vec2(0.0);
  world.xy += dir * infl * uRepelStrength * 0.2;
  world.z  += infl * uRepelStrength * 0.4;
  world.xyz += normalize(wn) * infl * uRepelStrength * 0.35;

  vec4 mv = viewMatrix * world;
  gl_Position = projectionMatrix * mv;

  float depth = -mv.z;
  float sizePx = uSize * (uRefDist / max(depth, 0.001));
  sizePx *= 1.0 + uSizeVar * (aRand - 0.5);                 // organic size variation
  sizePx *= 1.0 + flow * 0.18 * uNoise;          // foam shimmer
  sizePx *= 1.0 + infl * 0.35;
  gl_PointSize = max(sizePx * uPixelRatio, 0.0);

  // --- shading: key light + rim + baked ambient occlusion ---
  float ndl = dot(wn, normalize(uLightDir));
  float diff = clamp(ndl * 0.5 + 0.5, 0.0, 1.0);
  diff = diff * diff * (3.0 - 2.0 * diff);
  vec3 viewDir = normalize(cameraPosition - world.xyz);
  float facing = abs(dot(wn, viewDir));
  float rim = pow(1.0 - facing, 2.2);

  float shade = mix(1.0, 0.30 + 1.0 * diff, uLightSide);
  shade += rim * uRim;
  shade *= mix(0.12, 1.0, pow(aAO, uAOPow));
  shade = pow(max(shade, 0.0), uContrast) * uGain;
  shade *= 1.0 + infl * 0.45;
  vShade = shade;

  // depth fade: dots toward the back of the form dissolve into the black
  float dz = smoothstep(uFar, uNear, world.z);   // 1 near, 0 far
  float depthFade = mix(0.08, 1.0, dz);

  // density / LOD: keep a stratified subset
  float kept = step(aKeep, uKeep);

  // intro reveal: dots assemble from slightly scattered positions
  float reveal = smoothstep(aRand * 0.6, aRand * 0.6 + 0.4, uIntro);

  float bottom = uFadeLen > 0.0 ? smoothstep(uFadeY, uFadeY + uFadeLen, position.y) : 1.0;
  bottom *= bottom;
  float edge = mix(1.0, smoothstep(0.02, 0.42, facing), uEdge);
  vAlpha = kept * depthFade * reveal * bottom * edge;
  vRand = aRand;
}
`;

export const FRAG = /* glsl */ `
precision highp float;
uniform vec3 uColour;
uniform float uOpacity;
varying float vAlpha;
varying float vShade;
varying float vRand;

void main() {
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c) * 2.0;
  if (r > 1.0) discard;
  // soft round falloff: crisp core, feathered edge (foam bubble)
  float a = 1.0 - smoothstep(0.35, 1.0, r);
  a = pow(a, 1.25);
  float bright = clamp(vShade, 0.0, 1.6);
  vec3 col = uColour * min(bright, 1.0) + vec3(max(bright - 1.0, 0.0)) * 0.5;
  float alpha = a * vAlpha * uOpacity * clamp(0.25 + bright * 0.85, 0.0, 1.0);
  if (alpha < 0.003) discard;
  gl_FragColor = vec4(col, alpha);
}
`;
