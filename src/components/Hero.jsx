import { ArrowUpRight, MapPin, ShieldCheck } from "lucide-react";
import AuroraBackground from "./AuroraBackground";
import BlurText from "./BlurText";
import ShinyText from "./ShinyText";
import MagneticButton from "./MagneticButton";
import CountUpMetric from "./CountUpMetric";
import EditorialPhotoFrame from "./EditorialPhotoFrame";
import { CAROLINA_INFO, HERO_VISUAL, METRICAS_HERO } from "../data/carolinaData";

export default function Hero() {
  const waUrl = `https://wa.me/${CAROLINA_INFO.whatsapp}?text=${encodeURIComponent(
    "Hola Carolina, quisiera consultar por turnos y servicios."
  )}`;

  return (
    <AuroraBackground className="text-white">
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Columna izquierda: Copy y CTAs */}
          <div className="lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-200 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-[#3BA9B3] animate-pulse" />
              <ShinyText
                text={CAROLINA_INFO.trayectoria}
                className="font-semibold text-white"
              />
              <span className="text-white/30">•</span>
              <span className="text-[#99E2E8]">{CAROLINA_INFO.cobertura}</span>
            </div>

            <h1 className="mt-6 text-4xl font-semibold tracking-tight leading-[1.1] sm:text-5xl xl:text-6xl">
              <BlurText text="Cada persona es única, y también la forma de abordar" />{" "}
              <span className="bg-gradient-to-r from-[#5CE1E6] via-[#C59BBE] to-[#3BA9B3] bg-[length:200%_auto] bg-clip-text text-transparent animate-[gradientShift_5s_ease_infinite]">
                su movimiento.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {CAROLINA_INFO.resumen}
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <MagneticButton
                href={waUrl}
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#3BA9B3] px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-[#3BA9B3]/25 hover:bg-[#4ec0ca]"
              >
                <span>Solicitar turno por WhatsApp</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>

              <a
                href="#servicios"
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-medium text-white backdrop-blur-xs transition hover:border-[#8B5E83] hover:bg-white/10"
              >
                Explorar áreas de atención
              </a>
            </div>

            <div className="mt-8 flex flex-col gap-2.5 text-xs text-slate-300 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6 sm:text-sm">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#3BA9B3] shrink-0" />
                <span>{CAROLINA_INFO.ubicacion}</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#C59BBE] shrink-0" />
                <span>RPG • Drenaje Linfático • Gimnasia Postural</span>
              </span>
            </div>
          </div>

          {/* Columna derecha: Fotografía editorial con paralaje multicapa */}
          <div className="lg:col-span-5">
            <EditorialPhotoFrame
              src={HERO_VISUAL.imagen}
              alt={HERO_VISUAL.alt}
              badgeTop={HERO_VISUAL.badgeTop}
              badgeBottomTitle={HERO_VISUAL.badgeBottomTitle}
              badgeBottomSub={HERO_VISUAL.badgeBottomSub}
            />
          </div>
        </div>

        {/* Métricas animadas */}
        <div className="mt-12 grid grid-cols-2 gap-3 border-t border-white/10 pt-8 sm:grid-cols-4 sm:gap-4">
          {METRICAS_HERO.map((m) => (
            <CountUpMetric
              key={m.label}
              end={m.end}
              prefix={m.prefix}
              suffix={m.suffix}
              label={m.label}
            />
          ))}
        </div>

        <style>{`
          @keyframes gradientShift {
            0%, 100% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
          }
        `}</style>
      </section>
    </AuroraBackground>
  );
}