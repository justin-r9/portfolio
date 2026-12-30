import { useEffect, useRef } from "react";

const VERT_SRC = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAG_SRC = `
precision mediump float;
varying vec2 v_uv;
uniform vec2 u_res;
uniform vec2 u_mouse;
uniform float u_time;
uniform float u_dark;

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

void main() {
  vec2 uv = v_uv;
  float aspect = u_res.x / max(u_res.y, 1.0);
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

  // Pointer-tracked light focal point (right-weighted toward the 3D bear stage)
  vec2 focus = vec2((0.68 - 0.5) * aspect + u_mouse.x * 0.24, 0.54 - 0.5 + u_mouse.y * 0.16);
  vec2 secondary = vec2((0.24 - 0.5) * aspect - u_mouse.x * 0.14, 0.34 - 0.5 - u_mouse.y * 0.10);

  // Slow subtle organic drift
  focus.x += sin(u_time * 0.35) * 0.035;
  focus.y += cos(u_time * 0.28) * 0.028;
  secondary.x += cos(u_time * 0.22) * 0.03;

  float d1 = length(p - focus);
  float d2 = length(p - secondary);

  // Smooth exponential light falloff
  float bloom1 = exp(-d1 * d1 * 2.5);
  float bloom2 = exp(-d2 * d2 * 3.1);

  // Fine static cotton-paper grain (does not flicker frame-to-frame)
  float grain = (hash12(floor(gl_FragCoord.xy)) - 0.5);

  // Light mode: warm archival paper (#F6F5F1) + archival cobalt (#1D4ED8) + polar teal (#619D9D)
  vec3 lightBase = vec3(0.9647, 0.9608, 0.9451);
  vec3 lightCobalt = vec3(0.1137, 0.3059, 0.8471);
  vec3 lightTeal = vec3(0.3804, 0.6157, 0.6157);
  vec3 lightCol = lightBase;
  lightCol = mix(lightCol, lightTeal, bloom1 * 0.17);
  lightCol = mix(lightCol, lightCobalt, bloom2 * 0.09);
  lightCol += grain * 0.024;

  // Dark mode: warm obsidian charcoal (#111110) + studio cobalt (#3B82F6) + hoodie teal (#619D9D)
  vec3 darkBase = vec3(0.0667, 0.0667, 0.0627);
  vec3 darkCobalt = vec3(0.2314, 0.5098, 0.9647);
  vec3 darkTeal = vec3(0.3804, 0.6157, 0.6157);
  vec3 darkCol = darkBase;
  darkCol = mix(darkCol, darkTeal, bloom1 * 0.22);
  darkCol = mix(darkCol, darkCobalt, bloom2 * 0.15);
  darkCol += grain * 0.032;

  vec3 col = mix(lightCol, darkCol, u_dark);

  // Soft edge vignette into exact canvas ground so the shader blends seamlessly into the page
  float edgeY = smoothstep(0.0, 0.26, uv.y) * smoothstep(1.0, 0.82, uv.y);
  float edgeX = smoothstep(0.0, 0.10, uv.x) * smoothstep(1.0, 0.90, uv.x);
  vec3 base = mix(lightBase, darkBase, u_dark);
  col = mix(base, col, edgeY * edgeX);

  gl_FragColor = vec4(col, 1.0);
}
`;

function compileShader(gl: WebGLRenderingContext, type: number, src: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export default function HeroShaderCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "low-power",
    });
    if (!gl) return;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(program, "a_pos");
    const uRes = gl.getUniformLocation(program, "u_res");
    const uMouse = gl.getUniformLocation(program, "u_mouse");
    const uTime = gl.getUniformLocation(program, "u_time");
    const uDark = gl.getUniformLocation(program, "u_dark");

    gl.useProgram(program);
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let isDark = document.documentElement.getAttribute("data-theme") === "dark" ? 1 : 0;
    let targetX = 0;
    let targetY = 0;
    let currX = 0;
    let currY = 0;
    let inView = true;
    let rafId = 0;
    const start = performance.now();

    function resize() {
      if (!canvas || !gl) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    }

    function draw(now: number) {
      if (!gl || !canvas) return;
      const elapsed = reducedMotion ? 0 : (now - start) * 0.001;
      currX += (targetX - currX) * 0.06;
      currY += (targetY - currY) * 0.06;
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform2f(uMouse, currX, currY);
      gl.uniform1f(uTime, elapsed);
      gl.uniform1f(uDark, isDark);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }

    function loop(now: number) {
      if (!inView || reducedMotion) {
        rafId = 0;
        return;
      }
      draw(now);
      rafId = window.requestAnimationFrame(loop);
    }

    function ensureLoop() {
      if (!rafId && inView && !reducedMotion) {
        rafId = window.requestAnimationFrame(loop);
      } else if (reducedMotion) {
        draw(performance.now());
      }
    }

    resize();
    draw(performance.now());
    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(loop);
    }

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = -((e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1);
      targetX = Math.max(-1, Math.min(1, nx));
      targetY = Math.max(-1, Math.min(1, ny));
    };

    const onResize = () => {
      resize();
      if (reducedMotion) draw(performance.now());
    };

    const themeObs = new MutationObserver(() => {
      isDark = document.documentElement.getAttribute("data-theme") === "dark" ? 1 : 0;
      if (reducedMotion) draw(performance.now());
    });
    themeObs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        if (inView) ensureLoop();
      },
      { threshold: 0.01 }
    );
    io.observe(canvas);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      themeObs.disconnect();
      io.disconnect();
      gl.deleteBuffer(buf);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteProgram(program);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 h-full w-full"
    />
  );
}
