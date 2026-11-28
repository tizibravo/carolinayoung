import { ArrowUpRight, MapPin, Sparkles } from "lucide-react";
import BlurText from "./BlurText";
import { CAROLINA_INFO } from "../data/carolinaData";

export default function Hero() {
  const waUrl = `https://wa.me/${CAROLINA_INFO.whatsapp}?text=${encodeURIComponent(
    "Hola Carolina, quisiera consultar por turnos y servicios."
  )}`;

  return (
    <section className="relative overflow-hidden bg-slate-950 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(139,92,246,0.22),transparent_55%),radial-gradient(circle_at_bottom_left,rgba(56,189,248,0.14),transparent_50%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-violet-200 backdrop-blur">
          <Sparkles className="h-3.5 w-3.5 text-violet-300" />
          <span>{CAROLINA_INFO.trayectoria}</span>
          <span className="text-white/40">•</span>
          <span>{CAROLINA_INFO.modalidad}</span>
        </div>

        <h1 className="mt-6 max-w-4xl text-4xl font-semibold tracking-tight sm:text-6xl">
          <BlurText text="Movimiento consciente, evaluación clínica y bienestar integral." />
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
          {CAROLINA_INFO.resumen}
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href={waUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-violet-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-400"
          >
            <span>Consultar por WhatsApp</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>

          <a
            href="#servicios"
            className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-slate-100 transition hover:bg-white/10"
          >
            Ver especialidades
          </a>
        </div>

        <div className="mt-10 flex items-center gap-2 text-sm text-slate-400">
          <MapPin className="h-4 w-4 text-violet-300 shrink-0" />
          <span>{CAROLINA_INFO.ubicacion}</span>
        </div>
      </div>
    </section>
  );
}