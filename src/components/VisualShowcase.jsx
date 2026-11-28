import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { CAROLINA_INFO, SHOWCASE_GALERIA } from "../data/carolinaData";

export default function VisualShowcase() {
  const [activa, setActiva] = useState(0);

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#8B5E83]">
            El cuerpo en movimiento
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Cada articulación forma parte de un sistema integrado
          </h2>
        </div>
        <p className="max-w-md text-xs leading-relaxed text-slate-600 sm:text-sm">
          Tocá o pasá el cursor sobre cada eje de trabajo para explorar cómo abordamos postura, respiración y descarga articular.
        </p>
      </div>

      {/* Galería expandible (acordeón horizontal en desktop, tarjetas interactivas en móvil) */}
      <div className="mt-8 flex flex-col gap-4 lg:h-[430px] lg:flex-row">
        {SHOWCASE_GALERIA.map((item, idx) => {
          const isOpen = activa === idx;
          const waUrl = `https://wa.me/${CAROLINA_INFO.whatsapp}?text=${encodeURIComponent(
            item.palabraClave
          )}`;

          return (
            <div
              key={item.titulo}
              onMouseEnter={() => setActiva(idx)}
              onClick={() => setActiva(idx)}
              className={`group relative overflow-hidden rounded-3xl border border-slate-200/80 bg-[#0F1922] transition-all duration-500 ease-out cursor-pointer ${
                isOpen
                  ? "min-h-[320px] lg:flex-[3.2] shadow-xl shadow-slate-900/15"
                  : "min-h-[115px] lg:flex-[1]"
              }`}
            >
              {/* Fotografía con zoom y transición de color editorial */}
              <img
                src={item.imagen}
                alt={item.titulo}
                className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${
                  isOpen
                    ? "scale-105 opacity-90 saturate-100"
                    : "scale-100 opacity-45 saturate-50"
                }`}
              />

              {/* Velo degradado con identidad de marca */}
              <div
                aria-hidden="true"
                className={`absolute inset-0 transition-opacity duration-500 ${
                  isOpen
                    ? "bg-gradient-to-t from-[#0F1922] via-[#0F1922]/45 to-transparent"
                    : "bg-gradient-to-t from-[#0F1922]/95 via-[#0F1922]/75 to-[#8B5E83]/30"
                }`}
              />

              {/* Contenido superpuesto */}
              <div className="relative z-10 flex h-full flex-col justify-between p-6 text-white">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-bold tracking-wider uppercase text-[#99E2E8] backdrop-blur-xs">
                    0{idx + 1} • {item.etiqueta}
                  </span>
                </div>

                <div className="mt-auto">
                  <h3 className="text-lg font-bold tracking-tight sm:text-xl">
                    {item.titulo}
                  </h3>

                  <div
                    className={`overflow-hidden transition-all duration-500 ${
                      isOpen
                        ? "mt-2 max-h-44 opacity-100"
                        : "max-h-0 opacity-0 lg:max-h-0"
                    }`}
                  >
                    <p className="max-w-lg text-xs leading-relaxed text-slate-200 sm:text-sm">
                      {item.descripcion}
                    </p>
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[#3BA9B3] px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-[#5CE1E6]"
                    >
                      <span>Recibir guía ({item.palabraClave})</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}