"use client"

import { useEffect, useRef, useState } from "react"

// Pantalla de carga de SanRoque: el hueso del logo en 3D (WebGL, sin librerías) gira y flota
// mientras el agua de los «tres baños reales» sube por él en azul, rosa y amarillo; al final queda
// limpio y brillante. Pompas de jabón 3D suben alrededor. Ciclo de 3,6 s.
// Sin WebGL o con «reducir movimiento», se muestra el logo quieto.

const LOGO = "/images/sanroque-logo-white.webp"
const CYCLE = 3.6

const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;

const vec3 BLUE = vec3(0.533, 0.827, 0.933);
const vec3 PINK = vec3(1.0, 0.694, 0.745);
const vec3 YELLOW = vec3(1.0, 0.898, 0.314);
const vec3 WHITE = vec3(0.97, 0.97, 0.96);

mat2 rot(float a){ float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }

float smin(float a, float b, float k){ float h = clamp(0.5 + 0.5*(b-a)/k, 0.0, 1.0); return mix(b, a, h) - k*h*(1.0-h); }

float capsule(vec3 p, vec3 a, vec3 b, float r){ vec3 pa = p-a, ba = b-a; float h = clamp(dot(pa,ba)/dot(ba,ba), 0.0, 1.0); return length(pa - ba*h) - r; }

// Hueso: una barra y cuatro esferas en las puntas, unidas suavemente
float bone(vec3 p){
  float d = capsule(p, vec3(-0.52,0.0,0.0), vec3(0.52,0.0,0.0), 0.15);
  d = smin(d, length(p - vec3( 0.62, 0.15, 0.0)) - 0.19, 0.09);
  d = smin(d, length(p - vec3( 0.62,-0.15, 0.0)) - 0.19, 0.09);
  d = smin(d, length(p - vec3(-0.62, 0.15, 0.0)) - 0.19, 0.09);
  d = smin(d, length(p - vec3(-0.62,-0.15, 0.0)) - 0.19, 0.09);
  return d;
}

vec3 toLocal(vec3 p, float t){
  p.y -= 0.06 * sin(t * 1.7);
  p.xz *= rot(t * 1.1);
  p.yz *= rot(0.35 * sin(t * 0.9));
  p.xy *= rot(0.25 + 0.15 * sin(t * 0.7));
  return p;
}

float map(vec3 p, float t){ return bone(toLocal(p, t)); }

vec3 calcNormal(vec3 p, float t){
  vec2 e = vec2(0.0015, 0.0);
  return normalize(vec3(map(p+e.xyy,t)-map(p-e.xyy,t), map(p+e.yxy,t)-map(p-e.yxy,t), map(p+e.yyx,t)-map(p-e.yyx,t)));
}

// Color del baño en curso: el agua sube por el hueso (altura en el mundo) con una línea de espuma
vec3 bathColor(vec3 pos, float t, out float foam){
  float c = mod(t, ${CYCLE.toFixed(1)});
  float seg = floor(c / 0.9);
  float k = fract(c / 0.9);
  vec3 from = seg < 0.5 ? WHITE : seg < 1.5 ? BLUE : seg < 2.5 ? PINK : YELLOW;
  vec3 to   = seg < 0.5 ? BLUE  : seg < 1.5 ? PINK : seg < 2.5 ? YELLOW : WHITE;
  float level = mix(-0.75, 0.75, smoothstep(0.0, 0.75, k));
  float wave = 0.035 * sin(pos.x * 9.0 + t * 6.0);
  float under = 1.0 - smoothstep(-0.015, 0.015, pos.y - level - wave);
  foam = (1.0 - smoothstep(0.0, 0.05, abs(pos.y - level - wave))) * step(k, 0.78);
  return mix(from, to, under);
}

void main(){
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  float t = uTime;
  vec3 ro = vec3(0.0, 0.0, 2.7);
  vec3 rd = normalize(vec3(uv, -1.55));

  vec3 col = vec3(0.0);
  float alpha = 0.0;

  // Hueso (raymarching)
  float dist = 0.0; bool hit = false; vec3 pos;
  for (int i = 0; i < 72; i++) {
    pos = ro + rd * dist;
    float d = map(pos, t);
    if (d < 0.001) { hit = true; break; }
    dist += d;
    if (dist > 5.0) break;
  }
  if (hit) {
    vec3 n = calcNormal(pos, t);
    vec3 l = normalize(vec3(0.6, 0.8, 0.7));
    vec3 h = normalize(l - rd);
    float foam;
    vec3 base = bathColor(pos, t, foam);
    float diff = clamp(dot(n, l), 0.0, 1.0);
    float spec = pow(clamp(dot(n, h), 0.0, 1.0), 48.0);
    float fres = pow(1.0 - clamp(dot(n, -rd), 0.0, 1.0), 3.0);
    float clean = smoothstep(0.80, 0.86, mod(t, ${CYCLE.toFixed(1)}) / ${CYCLE.toFixed(1)});
    col = base * (0.28 + 0.8 * diff) + spec * (0.55 + 0.6 * clean) + fres * mix(base, vec3(1.0), 0.6) * 0.45;
    col = mix(col, vec3(1.0), foam * 0.85);
    alpha = 1.0;
  }

  // Pompas de jabón: esferas transparentes que suben, con borde iridiscente
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float speed = 0.22 + 0.05 * mod(fi, 3.0);
    float yy = mod(t * speed + fi * 0.37, 2.2) - 1.1;
    vec3 c = vec3(sin(fi * 2.4 + t * 0.6) * 0.78, yy, -0.4 + 0.5 * cos(fi * 1.7));
    float r = 0.07 + 0.035 * mod(fi * 7.0, 3.0) / 2.0;
    vec3 oc = ro - c;
    float b = dot(oc, rd);
    float q = dot(oc, oc) - r * r;
    float disc = b * b - q;
    if (disc > 0.0) {
      float tt = -b - sqrt(disc);
      if (tt > 0.0 && (!hit || tt < dist)) {
        vec3 n = normalize(ro + rd * tt - c);
        float rim = pow(1.0 - clamp(dot(n, -rd), 0.0, 1.0), 1.6);
        float ang = dot(n, vec3(0.6, 0.8, 0.0)) * 3.0 + t + fi;
        vec3 iri = mix(mix(BLUE, PINK, 0.5 + 0.5 * sin(ang)), YELLOW, 0.5 + 0.5 * sin(ang * 1.3 + 2.0));
        float hl = pow(clamp(dot(n, normalize(vec3(-0.4, 0.7, 0.6))), 0.0, 1.0), 40.0);
        float fade = 1.0 - smoothstep(0.45, 0.8, abs(yy));
        float a = clamp(0.08 + rim * 0.85 + hl, 0.0, 1.0) * fade;
        col = mix(col, iri * (0.9 + rim) + hl, a);
        alpha = max(alpha, a);
      }
    }
  }

  // col ya está premultiplicado por la transparencia (se mezcla desde negro)
  gl_FragColor = vec4(col, alpha);
}
`

function startScene(canvas: HTMLCanvasElement, dots: (HTMLSpanElement | null)[]) {
  const gl = canvas.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false })
  if (!gl) return null

  const compile = (type: number, src: string) => {
    const s = gl.createShader(type)!
    gl.shaderSource(s, src)
    gl.compileShader(s)
    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null
  }
  const vs = compile(gl.VERTEX_SHADER, VERT)
  const fs = compile(gl.FRAGMENT_SHADER, FRAG)
  if (!vs || !fs) return null
  const prog = gl.createProgram()!
  gl.attachShader(prog, vs)
  gl.attachShader(prog, fs)
  gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null
  gl.useProgram(prog)

  const buf = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buf)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const loc = gl.getAttribLocation(prog, "p")
  gl.enableVertexAttribArray(loc)
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
  const uRes = gl.getUniformLocation(prog, "uRes")
  const uTime = gl.getUniformLocation(prog, "uTime")

  const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
  const resize = () => {
    const w = Math.round(canvas.clientWidth * dpr)
    const h = Math.round(canvas.clientHeight * dpr)
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w
      canvas.height = h
    }
    gl.viewport(0, 0, canvas.width, canvas.height)
  }

  const colors = ["#88D3EE", "#FFB1BE", "#FFE550"]
  const start = performance.now()
  let raf = 0
  const frame = (now: number) => {
    resize()
    const t = (now - start) / 1000
    gl.uniform2f(uRes, canvas.width, canvas.height)
    gl.uniform1f(uTime, t)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
    // Las tres burbujas se encienden con cada baño
    const c = t % CYCLE
    dots.forEach((d, i) => {
      if (d) d.style.backgroundColor = c >= (i + 1) * 0.9 * 0.85 && c < CYCLE * 0.95 ? colors[i] : "transparent"
    })
    raf = requestAnimationFrame(frame)
  }
  raf = requestAnimationFrame(frame)

  return () => {
    cancelAnimationFrame(raf)
    gl.getExtension("WEBGL_lose_context")?.loseContext()
  }
}

export default function BrandLoader() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const dotRefs = useRef<(HTMLSpanElement | null)[]>([])
  const [mode, setMode] = useState<"pending" | "3d" | "static">("pending")

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce || !canvasRef.current) {
      setMode("static")
      return
    }
    const stop = startScene(canvasRef.current, dotRefs.current)
    setMode(stop ? "3d" : "static")
    return () => stop?.()
  }, [])

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Cargando SanRoque"
      className="srl-root fixed inset-0 z-[9999] flex items-center justify-center bg-black"
    >
      <style>{`
        .srl-root { animation: srl-in .25s ease-out both; }
        .srl-glow { background: radial-gradient(closest-side, rgba(136,211,238,.12), transparent 72%); }
        .srl-tagline { animation: srl-tagline .8s .2s ease-out both; }
        @keyframes srl-in { from { opacity: 0 } to { opacity: 1 } }
        @keyframes srl-tagline { from { opacity: 0; letter-spacing: .25em } to { opacity: .8; letter-spacing: .08em } }
        @media (prefers-reduced-motion: reduce) {
          .srl-root, .srl-tagline { animation: none !important; }
          .srl-tagline { opacity: .8; }
        }
      `}</style>

      <div className="srl-glow pointer-events-none absolute h-[80vmin] w-[80vmin]" aria-hidden />

      <div className="relative z-10 flex flex-col items-center">
        <canvas
          ref={canvasRef}
          aria-hidden
          className={`h-[min(64vw,280px)] w-[min(64vw,280px)] transition-opacity duration-300 ${mode === "3d" ? "opacity-100" : "opacity-0"} ${mode === "static" ? "hidden" : ""}`}
        />

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={LOGO}
          alt=""
          aria-hidden
          className={`object-contain ${mode === "static" ? "w-[min(74vw,340px)]" : "mt-2 w-[min(56vw,240px)]"}`}
        />

        <div className={`flex items-center gap-3 mt-7 ${mode === "static" ? "hidden" : ""}`} aria-hidden>
          {["#88D3EE", "#FFB1BE", "#FFE550"].map((c, i) => (
            <span
              key={c}
              ref={(el) => { dotRefs.current[i] = el }}
              className="h-2.5 w-2.5 rounded-full border transition-colors duration-300"
              style={{ borderColor: c }}
            />
          ))}
        </div>

        <p className="srl-tagline moonglade mt-7 text-sm text-white">Cuidamos a quienes más amas…</p>
      </div>
    </div>
  )
}
