'use client';

import { useEffect, useRef } from 'react';
import {
  BOOK_STATE_EVENT,
  getBookState,
  type BookSceneState,
} from './bookState';

const BG_VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

const BG_FRAG = /* glsl */ `
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uPointer;
uniform float uOpen;
uniform vec4 uBook;
uniform float uBookVisible;
varying vec2 vUv;

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash12(i), hash12(i + vec2(1.0, 0.0)), u.x),
    mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 3; i++) {
    v += a * noise(p);
    p = rot * p * 2.03;
    a *= 0.5;
  }
  return v;
}

float sdRoundBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
}

void main() {
  vec2 uv = vUv;
  float aspect = uRes.x / max(uRes.y, 1.0);
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

  vec3 col = mix(
    vec3(0.020, 0.030, 0.058),
    vec3(0.052, 0.074, 0.120),
    smoothstep(0.0, 1.0, uv.y)
  );

  // Cool window bounce from the lower-left corner.
  vec2 cp = p - vec2(-0.58, -0.32);
  float cool = exp(-dot(cp, cp) * 2.4);
  col += vec3(0.07, 0.115, 0.21) * cool * 0.5;

  // Warm desk lamp from the upper-right, breathing slightly with the book.
  vec2 lp = p - vec2(0.4 + uPointer.x * 0.012, 0.22 - uPointer.y * 0.01);
  float lamp = exp(-dot(lp, lp) * (3.7 - uOpen * 0.7));
  float flicker = 0.96 + 0.04 * sin(uTime * 0.8) * sin(uTime * 0.37 + 1.3);
  vec3 warm = vec3(1.0, 0.78, 0.46);
  col += warm * lamp * (0.15 + 0.10 * uOpen) * flicker;

  // A soft shaft of lamp light falling diagonally across the desk.
  float diag = uv.x * 0.66 + uv.y * 0.75 + uPointer.x * 0.012;
  float shaft = 1.0 - smoothstep(0.0, 0.26, abs(diag - 0.98));
  col += warm * shaft * 0.016 * (0.6 + uOpen * 0.5);

  // Slate / dark wood desk grain.
  vec2 gp = vec2(uv.x * aspect, uv.y);
  float warp = fbm(gp * vec2(2.1, 4.6) + vec2(0.0, 0.4));
  float grain = fbm(vec2(gp.x * 5.6 + warp * 1.15, gp.y * 44.0));
  float fine = hash12(floor(vec2(gp.x * 880.0, gp.y * 560.0)));
  col += vec3(0.060, 0.052, 0.036) * (grain - 0.48) * 0.5;
  col += vec3(0.018) * (fine - 0.5);

  // Soft contact shadow and warm spill hugging the book's footprint.
  vec2 bp = uv * uRes - uBook.xy;
  float bd = sdRoundBox(bp, uBook.zw, 7.0);
  float sh1 = 1.0 - smoothstep(-4.0, 46.0, bd);
  vec2 bp2 = bp - vec2(12.0, -18.0);
  float bd2 = sdRoundBox(bp2, uBook.zw, 7.0);
  float sh2 = 1.0 - smoothstep(-12.0, 92.0, bd2);
  col *= 1.0 - clamp(sh1 * 0.56 + sh2 * 0.22, 0.0, 1.0) * uBookVisible;
  float spill = exp(-max(bd, 0.0) / 95.0);
  col += warm * spill * 0.022 * uOpen * uBookVisible;

  // Vignette.
  float vig = 1.0 - smoothstep(0.25, 0.95, length(p * vec2(0.9, 1.05)));
  col *= mix(0.58, 1.0, vig);

  // Fine film grain.
  float film = (hash12(gl_FragCoord.xy + floor(uTime * 24.0) * 37.0) - 0.5) * 0.012;
  col += film;

  gl_FragColor = vec4(max(col, 0.0), 1.0);
}
`;

const DUST_VERT = /* glsl */ `
attribute float aSize;
attribute float aSeed;
attribute float aWarm;
uniform float uTime;
uniform float uPixelRatio;
varying float vAlpha;
varying float vWarm;

void main() {
  vec3 p = position;
  float t = uTime;
  p.x += sin(t * (0.08 + aSeed * 0.06) + aSeed * 6.283) * 0.4;
  p.y += cos(t * (0.06 + aSeed * 0.05) + aSeed * 17.0) * 0.28;
  p.z += sin(t * 0.07 + aSeed * 9.0) * 0.24;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float dist = max(-mv.z, 0.5);
  gl_PointSize = clamp(aSize * uPixelRatio * (9.0 / dist), 0.75, 16.0);
  float twinkle = 0.45 + 0.55 * sin(t * (0.35 + aSeed * 0.5) + aSeed * 28.0);
  float depthFade = smoothstep(0.5, 3.5, dist) * (1.0 - smoothstep(12.0, 18.0, dist));
  vAlpha = (0.22 + 0.5 * twinkle) * depthFade;
  vWarm = aWarm;
}
`;

const DUST_FRAG = /* glsl */ `
uniform float uOpacity;
varying float vAlpha;
varying float vWarm;

void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  if (d > 0.5) discard;
  float soft = 1.0 - smoothstep(0.0, 0.5, d);
  float glow = soft * soft;
  float a = glow * max(vAlpha, 0.0) * uOpacity;
  vec3 warm = vec3(1.0, 0.84, 0.56);
  vec3 cool = vec3(0.6, 0.73, 0.94);
  vec3 col = mix(cool, warm, vWarm);
  gl_FragColor = vec4(col * a, a);
}
`;

const FRONT_GLOW_FRAG = /* glsl */ `
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uPointer;
uniform float uOpen;
varying vec2 vUv;

void main() {
  vec2 uv = vUv;
  float aspect = uRes.x / max(uRes.y, 1.0);
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
  vec2 lp = p - vec2(0.36 + uPointer.x * 0.03, 0.25 - uPointer.y * 0.025);
  float glow = exp(-dot(lp, lp) * 3.0);
  float diag = uv.x * 0.68 + uv.y * 0.73 + uPointer.x * 0.015;
  float shaft1 = 1.0 - smoothstep(0.0, 0.075, abs(diag - 0.93));
  float shaft2 = 1.0 - smoothstep(0.0, 0.05, abs(diag - 0.8));
  float flicker = 0.88 + 0.12 * sin(uTime * 0.5 + 0.6) * sin(uTime * 0.27);
  float a = glow * (0.028 + 0.03 * uOpen)
    + (shaft1 * 0.02 + shaft2 * 0.014) * (0.55 + 0.45 * uOpen) * flicker;
  a = clamp(a, 0.0, 0.1);
  vec3 warm = vec3(1.0, 0.84, 0.56);
  gl_FragColor = vec4(warm * a, a);
}
`;

type ThreeModule = typeof import('three');

type DustRig = {
  scene: import('three').Scene;
  camera: import('three').PerspectiveCamera;
  material: import('three').ShaderMaterial;
  geometry: import('three').BufferGeometry;
};

function createDustRig(
  THREE: ThreeModule,
  count: number,
  aspect: number,
  opacity: number,
): DustRig {
  const fov = 35;
  const tan = Math.tan((fov * Math.PI) / 360);
  const positions = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const seeds = new Float32Array(count);
  const warms = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    const z = -2.5 + Math.random() * 6;
    const dist = 10 - z;
    const halfH = tan * dist;
    const halfW = halfH * aspect;
    const nx = Math.random() * 2 - 1;
    const ny = Math.random() * 2 - 1;
    positions[i * 3] = nx * halfW * 0.97;
    positions[i * 3 + 1] = ny * halfH * 0.97;
    positions[i * 3 + 2] = z;
    sizes[i] = 0.8 + Math.pow(Math.random(), 2.1) * 4.8;
    seeds[i] = Math.random();
    warms[i] = Math.min(
      1,
      Math.max(0, 0.44 + nx * 0.26 + ny * 0.12 + (Math.random() - 0.5) * 0.28),
    );
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  geometry.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
  geometry.setAttribute('aWarm', new THREE.BufferAttribute(warms, 1));

  const material = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uPixelRatio: { value: 1 },
      uOpacity: { value: opacity },
    },
    vertexShader: DUST_VERT,
    fragmentShader: DUST_FRAG,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    blending: THREE.CustomBlending,
    blendEquation: THREE.AddEquation,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.OneFactor,
    blendSrcAlpha: THREE.OneFactor,
    blendDstAlpha: THREE.OneFactor,
  });

  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;
  const scene = new THREE.Scene();
  scene.add(points);

  const camera = new THREE.PerspectiveCamera(fov, aspect, 0.1, 60);
  camera.position.z = 10;
  return { scene, camera, material, geometry };
}

export default function BookAtmosphere() {
  const backHostRef = useRef<HTMLDivElement>(null);
  const frontHostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const backHost = backHostRef.current;
    const frontHost = frontHostRef.current;
    if (!backHost || !frontHost) return;

    let cancelled = false;
    let cleanup = () => {};

    const start = async () => {
      let THREE: ThreeModule;
      try {
        THREE = await import('three');
      } catch {
        return;
      }
      if (cancelled) return;

      const width0 = document.documentElement.clientWidth || window.innerWidth;
      const height0 = window.innerHeight;
      const aspect0 = width0 / Math.max(height0, 1);
      const mobile = width0 < 768;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const backCanvas = document.createElement('canvas');
      backCanvas.style.cssText = 'display:block;width:100%;height:100%';
      backHost.appendChild(backCanvas);

      let backRenderer: import('three').WebGLRenderer;
      try {
        backRenderer = new THREE.WebGLRenderer({
          canvas: backCanvas,
          antialias: false,
          alpha: false,
          powerPreference: 'high-performance',
        });
      } catch {
        backHost.removeChild(backCanvas);
        return;
      }
      backRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.15 : 1.25));
      backRenderer.setClearColor(0x070b14, 1);
      backRenderer.autoClear = false;

      const size = { w: width0, h: height0 };
      const bgUniforms = {
        uRes: { value: new THREE.Vector2(width0, height0) },
        uTime: { value: 0 },
        uPointer: { value: new THREE.Vector2(0, 0) },
        uOpen: { value: 0 },
        uBook: { value: new THREE.Vector4(0, 0, 0, 0) },
        uBookVisible: { value: 0 },
      };
      const bgGeometry = new THREE.PlaneGeometry(2, 2);
      const bgMaterial = new THREE.ShaderMaterial({
        uniforms: bgUniforms,
        vertexShader: BG_VERT,
        fragmentShader: BG_FRAG,
        depthTest: false,
        depthWrite: false,
      });
      const bgScene = new THREE.Scene();
      bgScene.add(new THREE.Mesh(bgGeometry, bgMaterial));
      const orthoCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

      const backDust = createDustRig(THREE, mobile ? 70 : 140, aspect0, 0.85);

      let frontRenderer: import('three').WebGLRenderer | null = null;
      let frontCanvas: HTMLCanvasElement | null = null;
      let frontDust: DustRig | null = null;
      let glowGeometry: import('three').BufferGeometry | null = null;
      let glowMaterial: import('three').ShaderMaterial | null = null;
      let glowUniforms: {
        uRes: { value: import('three').Vector2 };
        uTime: { value: number };
        uPointer: { value: import('three').Vector2 };
        uOpen: { value: number };
      } | null = null;
      let frontGlowScene: import('three').Scene | null = null;

      if (!mobile) {
        frontCanvas = document.createElement('canvas');
        frontCanvas.style.cssText = 'display:block;width:100%;height:100%';
        frontHost.appendChild(frontCanvas);
        try {
          frontRenderer = new THREE.WebGLRenderer({
            canvas: frontCanvas,
            antialias: false,
            alpha: true,
            premultipliedAlpha: true,
            powerPreference: 'high-performance',
          });
          frontRenderer.setPixelRatio(1);
          frontRenderer.setClearColor(0x000000, 0);
          frontRenderer.autoClear = false;

          glowUniforms = {
            uRes: { value: new THREE.Vector2(width0, height0) },
            uTime: { value: 0 },
            uPointer: { value: new THREE.Vector2(0, 0) },
            uOpen: { value: 0 },
          };
          glowGeometry = new THREE.PlaneGeometry(2, 2);
          glowMaterial = new THREE.ShaderMaterial({
            uniforms: glowUniforms,
            vertexShader: BG_VERT,
            fragmentShader: FRONT_GLOW_FRAG,
            transparent: true,
            depthTest: false,
            depthWrite: false,
            blending: THREE.CustomBlending,
            blendEquation: THREE.AddEquation,
            blendSrc: THREE.OneFactor,
            blendDst: THREE.OneFactor,
            blendSrcAlpha: THREE.OneFactor,
            blendDstAlpha: THREE.OneFactor,
          });
          frontGlowScene = new THREE.Scene();
          frontGlowScene.add(new THREE.Mesh(glowGeometry, glowMaterial));
          frontDust = createDustRig(THREE, 70, aspect0, 0.62);
        } catch {
          if (frontCanvas.parentNode) frontCanvas.parentNode.removeChild(frontCanvas);
          frontCanvas = null;
          frontRenderer = null;
          frontGlowScene = null;
          frontDust = null;
          glowGeometry = null;
          glowMaterial = null;
          glowUniforms = null;
        }
      }

      let raf = 0;
      let last = 0;
      let elapsed = 0;
      let curOpen = 0;
      let curWarm = 0;
      let targetOpen = 0;
      let targetWarm = 0;
      let visible = 0;
      let ready = false;
      const pointer = { x: 0, y: 0 };
      const pointerTarget = { x: 0, y: 0 };

      const draw = (dt: number) => {
        // Track the DOM book's footprint so the shadow stays glued to it.
        const main = document.querySelector('main');
        let visibleTarget = 0;
        let cx = 0;
        let cy = 0;
        let hw = 0;
        let hh = 0;
        if (main) {
          const r = main.getBoundingClientRect();
          if (r.width > 0 && r.height > 0) {
            visibleTarget = 1;
            const desktop = window.matchMedia('(min-width: 1024px)').matches;
            if (desktop) {
              const coverW = r.width * 0.5585;
              const coverCx = r.right - coverW / 2;
              const spreadCx = r.left + r.width / 2;
              cx = coverCx + (spreadCx - coverCx) * curOpen;
              hw = (coverW + (r.width - coverW) * curOpen) / 2;
            } else {
              cx = r.left + r.width / 2;
              hw = r.width / 2;
            }
            cy = size.h - (r.top + r.height / 2);
            hh = r.height / 2;
          }
        }
        const vk = dt > 0 ? 1 - Math.exp(-dt * 4) : 1;
        visible += (visibleTarget - visible) * vk;

        bgUniforms.uRes.value.set(size.w, size.h);
        bgUniforms.uTime.value = elapsed;
        bgUniforms.uPointer.value.set(pointer.x, pointer.y);
        bgUniforms.uOpen.value = curWarm;
        bgUniforms.uBook.value.set(cx, cy, hw, hh);
        bgUniforms.uBookVisible.value = visible;

        backDust.material.uniforms.uTime.value = elapsed;
        backDust.material.uniforms.uPixelRatio.value = backRenderer.getPixelRatio();
        backDust.camera.position.x = pointer.x * 0.5;
        backDust.camera.position.y = pointer.y * 0.32;
        backDust.camera.lookAt(0, 0, 0);

        backRenderer.clear();
        backRenderer.render(bgScene, orthoCamera);
        backRenderer.render(backDust.scene, backDust.camera);

        if (
          frontRenderer &&
          frontDust &&
          glowUniforms &&
          frontGlowScene &&
          frontCanvas
        ) {
          glowUniforms.uRes.value.set(size.w, size.h);
          glowUniforms.uTime.value = elapsed;
          glowUniforms.uPointer.value.set(pointer.x, pointer.y);
          glowUniforms.uOpen.value = curWarm;
          frontDust.material.uniforms.uTime.value = elapsed;
          frontDust.material.uniforms.uPixelRatio.value = frontRenderer.getPixelRatio();
          frontDust.camera.position.x = pointer.x * 0.9;
          frontDust.camera.position.y = pointer.y * 0.6;
          frontDust.camera.lookAt(0, 0, 0);

          frontRenderer.clear();
          frontRenderer.render(frontGlowScene, orthoCamera);
          frontRenderer.render(frontDust.scene, frontDust.camera);
        }

        if (!ready) {
          ready = true;
          backHost.style.opacity = '1';
          if (frontRenderer && frontCanvas) frontHost.style.opacity = '1';
        }
      };

      const resize = () => {
        size.w = document.documentElement.clientWidth || window.innerWidth;
        size.h = window.innerHeight;
        const aspect = size.w / Math.max(size.h, 1);
        backRenderer.setPixelRatio(
          Math.min(window.devicePixelRatio || 1, mobile ? 1.15 : 1.25),
        );
        backRenderer.setSize(size.w, size.h, false);
        backDust.camera.aspect = aspect;
        backDust.camera.updateProjectionMatrix();
        if (frontRenderer && frontDust) {
          frontRenderer.setPixelRatio(1);
          frontRenderer.setSize(size.w, size.h, false);
          frontDust.camera.aspect = aspect;
          frontDust.camera.updateProjectionMatrix();
        }
        if (reduced) draw(0);
      };

      const applyBookState = (detail: BookSceneState) => {
        targetOpen = detail.phase === 'closed' ? 0 : 1;
        targetWarm =
          detail.phase === 'closed'
            ? 0
            : detail.phase === 'opening'
              ? 0.55
              : 0.82 + detail.progress * 0.18;
        if (reduced) {
          curOpen = targetOpen;
          curWarm = targetWarm;
          draw(0);
        }
      };

      const onBookState = (event: Event) => {
        const detail = (event as CustomEvent<BookSceneState>).detail;
        if (detail) applyBookState(detail);
      };

      const onPointerMove = (e: PointerEvent) => {
        if (e.pointerType === 'touch') return;
        const vw = document.documentElement.clientWidth || window.innerWidth;
        const vh = window.innerHeight || 1;
        pointerTarget.x = (e.clientX / Math.max(vw, 1)) * 2 - 1;
        pointerTarget.y = -(e.clientY / Math.max(vh, 1)) * 2 + 1;
      };
      const onPointerLeave = () => {
        pointerTarget.x = 0;
        pointerTarget.y = 0;
      };

      const tick = (now: number) => {
        raf = requestAnimationFrame(tick);
        if (!last) last = now;
        const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
        last = now;
        if (dt <= 0) return;
        elapsed += dt;
        const pk = 1 - Math.exp(-dt * 2.8);
        pointer.x += (pointerTarget.x - pointer.x) * pk;
        pointer.y += (pointerTarget.y - pointer.y) * pk;
        curOpen += (targetOpen - curOpen) * (1 - Math.exp(-dt * 2.6));
        curWarm += (targetWarm - curWarm) * (1 - Math.exp(-dt * 1.6));
        draw(dt);
      };

      window.addEventListener('resize', resize);
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      document.addEventListener('mouseleave', onPointerLeave);
      window.addEventListener(BOOK_STATE_EVENT, onBookState);

      resize();
      applyBookState(getBookState());

      if (!reduced) {
        raf = requestAnimationFrame(tick);
      }

      cleanup = () => {
        cancelAnimationFrame(raf);
        window.removeEventListener('resize', resize);
        window.removeEventListener('pointermove', onPointerMove);
        document.removeEventListener('mouseleave', onPointerLeave);
        window.removeEventListener(BOOK_STATE_EVENT, onBookState);

        bgGeometry.dispose();
        bgMaterial.dispose();
        backDust.geometry.dispose();
        backDust.material.dispose();
        if (frontDust) {
          frontDust.geometry.dispose();
          frontDust.material.dispose();
        }
        if (glowGeometry) glowGeometry.dispose();
        if (glowMaterial) glowMaterial.dispose();
        backRenderer.dispose();
        if (frontRenderer) frontRenderer.dispose();
        if (backCanvas.parentNode) backCanvas.parentNode.removeChild(backCanvas);
        if (frontCanvas && frontCanvas.parentNode) {
          frontCanvas.parentNode.removeChild(frontCanvas);
        }
      };
    };

    start().catch(() => {});
    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0"
      >
        <div className="atmosphere-fallback absolute inset-0" />
        <div
          ref={backHostRef}
          data-atmosphere="back"
          className="absolute inset-0 opacity-0 transition-opacity duration-500"
        />
      </div>
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-30"
      >
        <div
          ref={frontHostRef}
          data-atmosphere="front"
          className="absolute inset-0 opacity-0 transition-opacity duration-500"
        />
      </div>
    </>
  );
}
