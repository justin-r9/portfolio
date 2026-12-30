import { useEffect, useRef, useState } from "react";

/**
 * 2.5D Depth-Mapped WebGL2 Parallax Hoodie Polar Bear (charles-hero-effects `depthLayer` architecture).
 *
 * - Renders a studio-lit matte-ceramic sculpture cutout (/hero/bear-cutout.webp, ~35 KB)
 *   displaced per-pixel in WebGL2 using its Depth Anything V2 Small depth map (/hero/bear-depth.webp, ~4 KB).
 * - Zero Three.js dependency (~4 KB JS total).
 * - Tracks the pointer with damped spring physics (real 3D turn + depth pop), sways smoothly on mobile,
 *   and responds to click/tap with a spring bounce impulse.
 * - Instant zero-CLS first paint via the static cutout image underneath; pauses off-screen and under reduced motion.
 */

const VERT_SRC = `#version 300 es
in vec2 a_pos;
out vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAG_SRC = `#version 300 es
precision highp float;
uniform sampler2D u_tex;
uniform sampler2D u_depth;
uniform vec2 u_res;
uniform vec2 u_shift;
uniform vec2 u_anchor;
uniform float u_focus;
uniform float u_zoom;
uniform float u_scale;
uniform vec2 u_move;
in vec2 v_uv;
out vec4 outColor;

void main() {
  vec2 q = vec2(v_uv.x, 1.0 - v_uv.y);
  vec2 p = (q - u_anchor - u_move / u_res) / u_scale + u_anchor;
  vec2 k = u_shift / u_res;
  vec2 s = p;

  // Iterative backward depth mapping (charles-hero-effects kit/depth.js)
  for (int i = 0; i < 12; i++) {
    float d = texture(u_depth, clamp(s, vec2(0.001), vec2(0.999))).r - u_focus;
    s = u_anchor + (p - k * d - u_anchor) / (1.0 + u_zoom * d);
  }

  float inside = step(0.0, s.x) * step(s.x, 1.0) * step(0.0, s.y) * step(s.y, 1.0);
  vec2 t = clamp(s, vec2(0.0005), vec2(0.9995));
  vec4 c = texture(u_tex, t);

  // Premultiplied alpha output eliminates dark/light edge fringes in WebGL2
  outColor = vec4(c.rgb * c.a, c.a) * inside;
}
`;

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = src;
    if (img.decode) {
      img.decode().then(() => resolve(img)).catch(reject);
    } else {
      img.onload = () => resolve(img);
      img.onerror = reject;
    }
  });
}

export default function HeroBear3D() {
  const hostRef = useRef<HTMLDivElement>(null);
  const bounceTriggerRef = useRef<(() => void) | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || import.meta.env.SSR) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    (async () => {
      try {
        const [colorImg, depthImg] = await Promise.all([
          loadImage("/hero/bear-cutout.webp"),
          loadImage("/hero/bear-depth.webp"),
        ]);
        if (cancelled || !hostRef.current) return;

        const canvas = document.createElement("canvas");
        canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block;";
        const gl = canvas.getContext("webgl2", {
          premultipliedAlpha: true,
          alpha: true,
          antialias: false,
          powerPreference: "low-power",
        });
        if (!gl) return;

        const compile = (type: number, source: string) => {
          const sh = gl.createShader(type);
          if (!sh) return null;
          gl.shaderSource(sh, source);
          gl.compileShader(sh);
          if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
            gl.deleteShader(sh);
            return null;
          }
          return sh;
        };

        const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
        const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
        if (!vs || !fs) return;

        const prog = gl.createProgram();
        if (!prog) return;
        gl.attachShader(prog, vs);
        gl.attachShader(prog, fs);
        gl.linkProgram(prog);
        if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
          gl.deleteProgram(prog);
          return;
        }

        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(
          gl.ARRAY_BUFFER,
          new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
          gl.STATIC_DRAW
        );

        gl.useProgram(prog);
        const loc = gl.getAttribLocation(prog, "a_pos");
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

        const makeTex = (unit: number, img: HTMLImageElement, mips: boolean) => {
          const t = gl.createTexture();
          gl.activeTexture(gl.TEXTURE0 + unit);
          gl.bindTexture(gl.TEXTURE_2D, t);
          gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
          gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
          if (mips) gl.generateMipmap(gl.TEXTURE_2D);
          gl.texParameteri(
            gl.TEXTURE_2D,
            gl.TEXTURE_MIN_FILTER,
            mips ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR
          );
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
          return t;
        };

        const colorTex = makeTex(0, colorImg, true);
        const depthTex = makeTex(1, depthImg, false);

        const uTex = gl.getUniformLocation(prog, "u_tex");
        const uDepth = gl.getUniformLocation(prog, "u_depth");
        const uRes = gl.getUniformLocation(prog, "u_res");
        const uShift = gl.getUniformLocation(prog, "u_shift");
        const uAnchor = gl.getUniformLocation(prog, "u_anchor");
        const uFocus = gl.getUniformLocation(prog, "u_focus");
        const uZoom = gl.getUniformLocation(prog, "u_zoom");
        const uScale = gl.getUniformLocation(prog, "u_scale");
        const uMove = gl.getUniformLocation(prog, "u_move");

        el.appendChild(canvas);

        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let pointerActive = false;
        let targetX = 0;
        let targetY = 0;
        let currX = 0;
        let currY = 0;
        let velX = 0;
        let velY = 0;

        let bounce = 0;
        let bounceVel = 0;
        let inView = true;
        let rafId = 0;
        let lastTime = performance.now();

        bounceTriggerRef.current = () => {
          bounceVel += 1.9;
        };

        function resize() {
          if (!hostRef.current) return;
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          const w = Math.max(1, Math.round(hostRef.current.clientWidth * dpr));
          const h = Math.max(1, Math.round(hostRef.current.clientHeight * dpr));
          if (canvas.width !== w || canvas.height !== h) {
            canvas.width = w;
            canvas.height = h;
          }
        }

        function draw(now: number) {
          if (!gl || !hostRef.current) return;
          const dt = Math.min((now - lastTime) * 0.001, 0.05);
          lastTime = now;
          const t = now * 0.001;

          // Subtle figure-8 depth sway when pointer isn't active (keeps 3D alive on phones)
          const idleX = pointerActive || reducedMotion ? 0 : Math.sin(t * 0.85) * 0.48;
          const idleY = pointerActive || reducedMotion ? 0 : Math.sin(t * 1.7) * 0.24;

          const gx = targetX + idleX;
          const gy = targetY + idleY;

          // Damped spring physics
          velX += ((gx - currX) * 34 - velX * 9.0) * dt;
          velY += ((gy - currY) * 34 - velY * 9.0) * dt;
          currX += velX * dt;
          currY += velY * dt;

          bounceVel += (-bounce * 82 - bounceVel * 9.2) * dt;
          bounce += bounceVel * dt;

          const cw = Math.max(1, hostRef.current.clientWidth);
          const ch = Math.max(1, hostRef.current.clientHeight);
          const maxShift = cw * 0.135; // unmistakable 3D depth turn inside depth_prep margin
          const floatY = reducedMotion ? 0 : Math.sin(t * 1.15) * 3.0;

          gl.viewport(0, 0, canvas.width, canvas.height);
          gl.clearColor(0, 0, 0, 0);
          gl.clear(gl.COLOR_BUFFER_BIT);
          gl.uniform1i(uTex, 0);
          gl.uniform1i(uDepth, 1);
          gl.uniform2f(uRes, cw, ch);
          gl.uniform2f(uShift, -currX * maxShift, -currY * maxShift * 0.6);
          gl.uniform2f(uAnchor, 0.5, 0.56);
          gl.uniform1f(uFocus, 0.74);
          gl.uniform1f(uZoom, 0.15 + bounce * 0.18);
          gl.uniform1f(uScale, 1.0 + bounce * 0.045);
          gl.uniform2f(uMove, 0, floatY - bounce * 10.0);
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        }

        function loop(now: number) {
          if (!inView || reducedMotion) {
            rafId = 0;
            return;
          }
          draw(now);
          rafId = window.requestAnimationFrame(loop);
        }

        const onPointerMove = (e: PointerEvent) => {
          if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
          pointerActive = true;
          const rect = el.getBoundingClientRect();
          const cx = rect.left + rect.width * 0.5;
          const cy = rect.top + rect.height * 0.5;
          targetX = Math.max(-1, Math.min(1, (e.clientX - cx) / (window.innerWidth * 0.45)));
          targetY = Math.max(-1, Math.min(1, (e.clientY - cy) / (window.innerHeight * 0.45)));
        };

        const ro = new ResizeObserver(() => {
          window.requestAnimationFrame(() => {
            resize();
            if (reducedMotion) draw(performance.now());
          });
        });
        ro.observe(el);

        const io = new IntersectionObserver(
          (entries) => {
            inView = entries[0]?.isIntersecting ?? true;
            if (inView && !reducedMotion && !rafId) {
              lastTime = performance.now();
              rafId = window.requestAnimationFrame(loop);
            }
          },
          { threshold: 0.05 }
        );
        io.observe(el);

        resize();
        draw(performance.now());
        setReady(true);

        if (!reducedMotion) {
          window.addEventListener("pointermove", onPointerMove, { passive: true });
          rafId = window.requestAnimationFrame(loop);
        }

        cleanup = () => {
          window.cancelAnimationFrame(rafId);
          window.removeEventListener("pointermove", onPointerMove);
          ro.disconnect();
          io.disconnect();
          bounceTriggerRef.current = null;
          gl.deleteTexture(colorTex);
          gl.deleteTexture(depthTex);
          gl.deleteBuffer(buf);
          gl.deleteShader(vs);
          gl.deleteShader(fs);
          gl.deleteProgram(prog);
          if (canvas.parentNode === el) {
            el.removeChild(canvas);
          }
        };
      } catch {
        // Static cutout image stays visible cleanly if WebGL2 is unavailable
      }
    })();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return (
    <button
      type="button"
      onClick={() => bounceTriggerRef.current?.()}
      aria-label="Interactive hooded polar bear sculpture — click to bounce"
      className="relative block w-full max-w-[320px] sm:max-w-[360px] aspect-square mx-auto lg:ml-auto lg:mr-0 bg-transparent border-0 p-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-4 rounded-[8px]"
    >
      {/* Instant zero-CLS first-paint sculpture cutout before WebGL2 hydrates */}
      <img
        src="/hero/bear-cutout.webp"
        alt="Sculpted matte-ceramic hooded polar bear bust"
        width={768}
        height={768}
        onError={(e) => {
          e.currentTarget.src = "/favicon.svg";
        }}
        className={`pointer-events-none select-none absolute inset-0 h-full w-full object-contain transition-opacity duration-200 ${
          ready ? "opacity-0" : "opacity-100"
        }`}
      />
      <div
        ref={hostRef}
        className={`h-full w-full transition-opacity duration-200 ${
          ready ? "opacity-100" : "opacity-0"
        }`}
      />
    </button>
  );
}
