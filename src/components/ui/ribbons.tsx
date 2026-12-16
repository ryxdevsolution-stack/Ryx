'use client';
import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

interface RibbonsProps {
  colors?: string[];
  baseSpring?: number;
  baseFriction?: number;
  baseThickness?: number;
  offsetFactor?: number;
  maxAge?: number;
  pointCount?: number;
  speedMultiplier?: number;
  enableFade?: boolean;
  enableShaderEffect?: boolean;
  effectAmplitude?: number;
  backgroundColor?: [number, number, number, number];
  className?: string;
  /** Pointer position (client px) to start from, e.g. the move that mounted us. */
  initialPointer?: { x: number; y: number };
}

const Ribbons = ({
  colors = ['#FC8EAC'],
  baseSpring = 0.03,
  baseFriction = 0.9,
  baseThickness = 30,
  offsetFactor = 0.05,
  maxAge = 500,
  pointCount = 50,
  speedMultiplier = 0.6,
  enableFade = false,
  enableShaderEffect = false,
  effectAmplitude = 2,
  backgroundColor = [0, 0, 0, 0],
  className,
  initialPointer,
}: RibbonsProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  // Read once at init; changing it later must not rebuild the WebGL scene.
  const initialPointerRef = useRef(initialPointer);

  useEffect(() => {
    const container = containerRef.current;

    let frameId: number;

    async function init() {
      if (!container) return;
      const el = container!;
      const { Renderer, Transform, Vec3, Color, Polyline } = await import('ogl');

      const renderer = new Renderer({ dpr: 1, alpha: true });
      const gl = renderer.gl;
      gl.clearColor(backgroundColor[0], backgroundColor[1], backgroundColor[2], backgroundColor[3]);

      gl.canvas.style.position = 'absolute';
      gl.canvas.style.top = '0';
      gl.canvas.style.left = '0';
      gl.canvas.style.width = '100%';
      gl.canvas.style.height = '100%';
      gl.canvas.style.pointerEvents = 'none';
      el.appendChild(gl.canvas);

      const scene = new Transform();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const lines: any[] = [];

      const vertex = `
        precision highp float;
        attribute vec3 position;
        attribute vec3 next;
        attribute vec3 prev;
        attribute vec2 uv;
        attribute float side;
        uniform vec2 uResolution;
        uniform float uDPR;
        uniform float uThickness;
        uniform float uTime;
        uniform float uEnableShaderEffect;
        uniform float uEffectAmplitude;
        varying vec2 vUV;
        vec4 getPosition() {
          vec4 current = vec4(position, 1.0);
          vec2 aspect = vec2(uResolution.x / uResolution.y, 1.0);
          vec2 nextScreen = next.xy * aspect;
          vec2 prevScreen = prev.xy * aspect;
          vec2 tangent = normalize(nextScreen - prevScreen);
          vec2 normal = vec2(-tangent.y, tangent.x);
          normal /= aspect;
          normal *= mix(1.0, 0.1, pow(abs(uv.y - 0.5) * 2.0, 2.0));
          float dist = length(nextScreen - prevScreen);
          normal *= smoothstep(0.0, 0.02, dist);
          float pixelWidthRatio = 1.0 / (uResolution.y / uDPR);
          float pixelWidth = current.w * pixelWidthRatio;
          normal *= pixelWidth * uThickness;
          current.xy -= normal * side;
          if(uEnableShaderEffect > 0.5) {
            current.xy += normal * sin(uTime + current.x * 10.0) * uEffectAmplitude;
          }
          return current;
        }
        void main() { vUV = uv; gl_Position = getPosition(); }
      `;

      const fragment = `
        precision highp float;
        uniform vec3 uColor;
        uniform float uOpacity;
        uniform float uEnableFade;
        varying vec2 vUV;
        void main() {
          // Centered fade: bright in the middle, transparent at both edges
          float edge = 1.0 - abs(vUV.x * 2.0 - 1.0);
          edge = smoothstep(0.0, 0.5, edge);
          // Trail fade: fades out along the length of the ribbon
          float trail = 1.0;
          if(uEnableFade > 0.5) trail = 1.0 - smoothstep(0.0, 1.0, vUV.y);
          gl_FragColor = vec4(uColor, uOpacity * edge * trail);
        }
      `;

      function resize() {
        renderer.setSize(el.clientWidth, el.clientHeight);
        lines.forEach(line => line.polyline.resize());
      }
      window.addEventListener('resize', resize);

      const center = (colors.length - 1) / 2;
      colors.forEach((color, index) => {
        const spring = baseSpring + (Math.random() - 0.5) * 0.05;
        const friction = baseFriction + (Math.random() - 0.5) * 0.05;
        const thickness = baseThickness + (Math.random() - 0.5) * 3;
        const mouseOffset = new Vec3(
          (index - center) * offsetFactor + (Math.random() - 0.5) * 0.01,
          (Math.random() - 0.5) * 0.1,
          0
        );

        const points = Array.from({ length: pointCount }, () => new Vec3());
        const polyline = new Polyline(gl, {
          points,
          vertex,
          fragment,
          uniforms: {
            uColor: { value: new Color(color) },
            uThickness: { value: thickness },
            uOpacity: { value: 1.0 },
            uTime: { value: 0.0 },
            uEnableShaderEffect: { value: enableShaderEffect ? 1.0 : 0.0 },
            uEffectAmplitude: { value: effectAmplitude },
            uEnableFade: { value: enableFade ? 1.0 : 0.0 },
          },
        });
        polyline.mesh.setParent(scene);
        lines.push({ spring, friction, mouseVelocity: new Vec3(), mouseOffset, points, polyline });
      });

      resize();

      const mouse = new Vec3();
      const tmp = new Vec3();

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      function updateMouse(e: any) {
        const clientX = e.changedTouches ? e.changedTouches[0].clientX : e.clientX;
        const clientY = e.changedTouches ? e.changedTouches[0].clientY : e.clientY;
        // Hide ribbon when over hero sections or footer
        const target = document.elementFromPoint(clientX, clientY);
        const inNoRibbonZone = target?.closest('[data-no-ribbon]');
        gl.canvas.style.opacity = inNoRibbonZone ? '0' : '1';
        const rect = el.getBoundingClientRect();
        const x = clientX - rect.left;
        const y = clientY - rect.top;
        mouse.set((x / el.clientWidth) * 2 - 1, (y / el.clientHeight) * -2 + 1, 0);
      }

      // Use window for mouse so it works everywhere on the page
      window.addEventListener('mousemove', updateMouse);
      window.addEventListener('touchstart', updateMouse);
      window.addEventListener('touchmove', updateMouse);

      // Start where the pointer already is, so the ribbon doesn't sweep in
      // from the screen centre and the no-ribbon zones apply immediately.
      const start = initialPointerRef.current;
      if (start) {
        updateMouse({ clientX: start.x, clientY: start.y });
        lines.forEach(line => line.points.forEach((p: InstanceType<typeof Vec3>) => p.copy(mouse)));
      }

      let lastTime = performance.now();
      function update() {
        frameId = requestAnimationFrame(update);
        if (document.hidden) return; // pause when tab is not visible
        const now = performance.now();
        const dt = Math.min(now - lastTime, 32); // clamp to ~30fps max delta to prevent snap on tab blur
        lastTime = now;

        lines.forEach(line => {
          tmp.copy(mouse).add(line.mouseOffset).sub(line.points[0]).multiply(line.spring);
          line.mouseVelocity.add(tmp).multiply(line.friction);
          line.points[0].add(line.mouseVelocity);

          for (let i = 1; i < line.points.length; i++) {
            const alpha = maxAge > 0 ? Math.min(0.6, (dt * speedMultiplier) / (maxAge / (line.points.length - 1))) : 0.9;
            line.points[i].lerp(line.points[i - 1], alpha);
          }
          if (line.polyline.mesh.program.uniforms.uTime) line.polyline.mesh.program.uniforms.uTime.value = now * 0.001;
          line.polyline.updateGeometry();
        });

        renderer.render({ scene });
      }
      update();

      return () => {
        window.removeEventListener('resize', resize);
        window.removeEventListener('mousemove', updateMouse);
        window.removeEventListener('touchstart', updateMouse);
        window.removeEventListener('touchmove', updateMouse);
        cancelAnimationFrame(frameId);
        if (gl.canvas.parentNode === el) el.removeChild(gl.canvas);
      };
    }

    let cancelled = false;
    let cleanup: (() => void) | undefined;
    init().then(fn => {
      if (cancelled) {
        // Strict Mode fired cleanup before init resolved — run cleanup immediately
        fn?.();
      } else {
        cleanup = fn;
      }
    });

    return () => {
      cancelled = true;
      cleanup?.();
      cancelAnimationFrame(frameId);
    };
  }, [colors, baseSpring, baseFriction, baseThickness, offsetFactor, maxAge, pointCount, speedMultiplier, enableFade, enableShaderEffect, effectAmplitude, backgroundColor]);

  return <div ref={containerRef} className={cn("fixed inset-0 pointer-events-none z-40", className)} />;
};

export default Ribbons;
