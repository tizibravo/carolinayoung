import { useRef, useState } from "react";
import { Sparkles } from "lucide-react";

export default function EditorialPhotoFrame({
  src,
  alt,
  badgeTop,
  badgeBottomTitle,
  badgeBottomSub,
  className = "",
}) {
  const frameRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0, glareX: 50, glareY: 50 });
  const [imgError, setImgError] = useState(false);

  const handleMove = (e) => {
    if (!frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      x: px * 16,
      y: py * 16,
      glareX: (px + 0.5) * 100,
      glareY: (py + 0.5) * 100,
    });
  };

  const reset = () => setTilt({ x: 0, y: 0, glareX: 50, glareY: 50 });

  return (
    <div
      ref={frameRef}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      className={`group relative mx-auto w-full max-w-md select-none ${className}`}
    >
      {/* Capa trasera 1: Aura ciruela desplazada en sentido opuesto */}
      <div
        aria-hidden="true"
        style={{
          transform: `translate3d(${-tilt.x * 0.9}px, ${-tilt.y * 0.9}px, 0) rotate(-3deg)`,
        }}
        className="pointer-events-none absolute -inset-2 rounded-[2rem] border border-[#8B5E83]/45 bg-gradient-to-tr from-[#8B5E83]/25 to-transparent transition-transform duration-300 ease-out"
      />

      {/* Capa trasera 2: Marco turquesa desplazado */}
      <div
        aria-hidden="true"
        style={{
          transform: `translate3d(${tilt.x * 0.75}px, ${tilt.y * 0.75}px, 0) rotate(2.5deg)`,
        }}
        className="pointer-events-none absolute -inset-2 rounded-[2rem] border border-[#3BA9B3]/45 bg-gradient-to-bl from-[#3BA9B3]/20 to-transparent transition-transform duration-300 ease-out"
      />

      {/* Contenedor principal de la fotografía */}
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.75rem] border border-white/20 bg-slate-900 shadow-2xl shadow-black/40">
        {!imgError ? (
          <img
            src={src}
            alt={alt}
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-out scale-[1.03] group-hover:scale-110 animate-[kenBurns_18s_ease-in-out_infinite_alternate]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0F1922] via-[#1B3A4B] to-[#8B5E83] p-6 text-center text-sm text-white/80">
            {alt}
          </div>
        )}

        {/* Viñeta editorial y brillo especular interactivo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F1922]/85 via-[#0F1922]/15 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(300px circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255,255,255,0.22), transparent 65%)`,
          }}
        />

        {/* Píldora flotante superior */}
        {badgeTop && (
          <div
            style={{
              transform: `translate3d(${tilt.x * 0.45}px, ${tilt.y * 0.45}px, 0)`,
            }}
            className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#0F1922]/75 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md transition-transform duration-200"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#5CE1E6]" />
            <span>{badgeTop}</span>
          </div>
        )}

        {/* Tarjeta glassmorphism inferior */}
        {badgeBottomTitle && (
          <div
            style={{
              transform: `translate3d(${-tilt.x * 0.4}px, ${-tilt.y * 0.4}px, 0)`,
            }}
            className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/20 bg-white/12 p-4 text-white backdrop-blur-md transition-transform duration-200"
          >
            <p className="text-xs font-bold uppercase tracking-wider text-[#99E2E8]">
              {badgeBottomTitle}
            </p>
            {badgeBottomSub && (
              <p className="mt-1 text-xs leading-relaxed text-slate-100">
                {badgeBottomSub}
              </p>
            )}
          </div>
        )}
      </div>

      <style>{`
        @keyframes kenBurns {
          0% { transform: scale(1.02) translate3d(0, 0, 0); }
          100% { transform: scale(1.09) translate3d(-1.5%, -1.5%, 0); }
        }
      `}</style>
    </div>
  );
}