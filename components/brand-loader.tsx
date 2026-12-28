"use client"

// Pantalla de carga de SanRoque: el logo se llena en tres oleadas (azul, rosa y amarillo),
// una por cada uno de los «tres baños reales», y termina limpio con un brillo. Ciclo de 3,6 s.
// Con «reducir movimiento» activado se muestra el logo quieto.

const LOGO = "/images/sanroque-logo-white.webp"

// Ola con relleno sólido debajo: se repite en horizontal y se desplaza para simular agua
const wave = (color: string) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='80' height='14' viewBox='0 0 80 14'><path d='M0 7 Q10 0 20 7 T40 7 T60 7 T80 7 V14 H0Z' fill='${color}'/></svg>`
  )}")`

const BATHS = [
  { color: "#88D3EE", cls: "srl-bath-1" },
  { color: "#FFB1BE", cls: "srl-bath-2" },
  { color: "#FFE550", cls: "srl-bath-3" },
]

const BUBBLES = [
  { left: "6%", size: 10, delay: "0s", color: "#88D3EE" },
  { left: "18%", size: 6, delay: "1.1s", color: "#FFB1BE" },
  { left: "33%", size: 12, delay: "2.3s", color: "#FFE550" },
  { left: "52%", size: 7, delay: "0.6s", color: "#88D3EE" },
  { left: "68%", size: 11, delay: "1.8s", color: "#FFB1BE" },
  { left: "83%", size: 6, delay: "2.9s", color: "#FFE550" },
  { left: "94%", size: 9, delay: "1.4s", color: "#88D3EE" },
]

export default function BrandLoader() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Cargando SanRoque"
      className="srl-root fixed inset-0 z-[9999] flex items-center justify-center bg-black"
    >
      <style>{`
        .srl-root { animation: srl-in .25s ease-out both; }
        .srl-glow { background: radial-gradient(closest-side, rgba(136,211,238,.10), transparent 70%); }
        .srl-logo { width: min(74vw, 340px); aspect-ratio: 2068 / 318; }
        .srl-mask {
          -webkit-mask: url(${LOGO}) center / contain no-repeat;
                  mask: url(${LOGO}) center / contain no-repeat;
        }
        .srl-bath {
          position: absolute; left: -40%; width: 180%; height: 125%; bottom: -8%;
          background-repeat: repeat-x, no-repeat;
          background-size: 80px 14px, 100% 100%;
          background-position: 0 0, 0 13px;
          transform: translateY(110%);
          animation: srl-wave 1.1s linear infinite, var(--srl-rise) 3.6s cubic-bezier(.5,0,.25,1) infinite;
        }
        .srl-bath-1 { --srl-rise: srl-rise-1; }
        .srl-bath-2 { --srl-rise: srl-rise-2; animation-duration: .9s, 3.6s; }
        .srl-bath-3 { --srl-rise: srl-rise-3; animation-duration: 1.3s, 3.6s; }
        .srl-clean { animation: srl-clean 3.6s ease-in-out infinite; }
        .srl-shine {
          background: linear-gradient(105deg, transparent 35%, rgba(255,255,255,.95) 50%, transparent 65%);
          background-size: 300% 100%;
          animation: srl-shine 3.6s ease-in-out infinite;
        }
        .srl-dot { animation: var(--srl-dot) 3.6s ease-in-out infinite; }
        .srl-dot-1 { --srl-dot: srl-dot-1; }
        .srl-dot-2 { --srl-dot: srl-dot-2; }
        .srl-dot-3 { --srl-dot: srl-dot-3; }
        .srl-bubble {
          position: absolute; bottom: -10px; border-radius: 9999px; border: 1.5px solid currentColor;
          opacity: 0; animation: srl-bubble 3.6s ease-out infinite;
        }
        .srl-tagline { animation: srl-tagline .8s .2s ease-out both; }

        @keyframes srl-in { from { opacity: 0 } to { opacity: 1 } }
        @keyframes srl-wave { to { background-position: -80px 0, 0 13px; } }
        @keyframes srl-rise-1 {
          0% { transform: translateY(110%); opacity: 1 }
          25%, 78% { transform: translateY(0); opacity: 1 }
          88%, 100% { transform: translateY(0); opacity: 0 }
        }
        @keyframes srl-rise-2 {
          0%, 25% { transform: translateY(110%); opacity: 1 }
          50%, 78% { transform: translateY(0); opacity: 1 }
          88%, 100% { transform: translateY(0); opacity: 0 }
        }
        @keyframes srl-rise-3 {
          0%, 50% { transform: translateY(110%); opacity: 1 }
          75%, 78% { transform: translateY(0); opacity: 1 }
          88%, 100% { transform: translateY(0); opacity: 0 }
        }
        @keyframes srl-clean {
          0%, 78% { opacity: 0 }
          86%, 96% { opacity: 1 }
          100% { opacity: 0 }
        }
        @keyframes srl-shine {
          0%, 82% { background-position: 120% 0; opacity: 0 }
          84% { opacity: 1 }
          96% { background-position: -20% 0; opacity: 1 }
          100% { background-position: -20% 0; opacity: 0 }
        }
        @keyframes srl-dot-1 { 0%, 20% { background: transparent } 25%, 92% { background: #88D3EE } 100% { background: transparent } }
        @keyframes srl-dot-2 { 0%, 45% { background: transparent } 50%, 92% { background: #FFB1BE } 100% { background: transparent } }
        @keyframes srl-dot-3 { 0%, 70% { background: transparent } 75%, 92% { background: #FFE550 } 100% { background: transparent } }
        @keyframes srl-bubble {
          0% { transform: translateY(0) scale(.5); opacity: 0 }
          15% { opacity: .7 }
          70% { opacity: .35 }
          100% { transform: translateY(-120px) scale(1.1); opacity: 0 }
        }
        @keyframes srl-tagline { from { opacity: 0; letter-spacing: .25em } to { opacity: .8; letter-spacing: .08em } }

        @media (prefers-reduced-motion: reduce) {
          .srl-root, .srl-bath, .srl-clean, .srl-shine, .srl-dot, .srl-bubble, .srl-tagline { animation: none !important; }
          .srl-bath, .srl-shine, .srl-bubble { display: none; }
          .srl-clean { opacity: 1; }
          .srl-tagline { opacity: .8; }
        }
      `}</style>

      <div className="srl-glow pointer-events-none absolute h-[70vmin] w-[70vmin]" aria-hidden />

      <div className="relative z-10 flex flex-col items-center gap-9">
        <div className="relative srl-logo" aria-hidden>
          {/* Pompas de jabón que suben alrededor del logo */}
          {BUBBLES.map((b, i) => (
            <span
              key={i}
              className="srl-bubble"
              style={{ left: b.left, width: b.size, height: b.size, animationDelay: b.delay, color: b.color }}
            />
          ))}

          {/* Logo apagado de fondo: la «tina» vacía */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={LOGO} alt="" className="absolute inset-0 h-full w-full object-contain opacity-[.16]" />

          {/* Tres baños: el agua de cada color sube dentro de las letras */}
          <div className="srl-mask absolute inset-0 overflow-hidden">
            {BATHS.map((b) => (
              <span
                key={b.cls}
                className={`srl-bath ${b.cls}`}
                style={{ backgroundImage: `${wave(b.color)}, linear-gradient(${b.color}, ${b.color})` }}
              />
            ))}
          </div>

          {/* Logo limpio y brillo final */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={LOGO} alt="" className="srl-clean absolute inset-0 h-full w-full object-contain opacity-0" />
          <div className="srl-mask srl-shine absolute inset-0" />
        </div>

        <div className="flex items-center gap-3" aria-hidden>
          <span className="srl-dot srl-dot-1 h-2.5 w-2.5 rounded-full border border-[#88D3EE]" />
          <span className="srl-dot srl-dot-2 h-2.5 w-2.5 rounded-full border border-[#FFB1BE]" />
          <span className="srl-dot srl-dot-3 h-2.5 w-2.5 rounded-full border border-[#FFE550]" />
        </div>

        <p className="srl-tagline moonglade text-sm text-white">Cuidamos a quienes más amas…</p>
      </div>
    </div>
  )
}
