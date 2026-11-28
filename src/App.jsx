import { useState } from "react";
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  MapPin,
  MessageCircle,
  PlayCircle,
  Sparkles,
  XCircle,
} from "lucide-react";
import ClickSpark from "./components/ClickSpark";
import LogoYC from "./components/LogoYC";
import Hero from "./components/Hero";
import LogoLoop from "./components/LogoLoop";
import VisualShowcase from "./components/VisualShowcase";
import SpotlightCard from "./components/SpotlightCard";
import TiltedCard from "./components/TiltedCard";
import RevealOnScroll from "./components/RevealOnScroll";
import MagneticButton from "./components/MagneticButton";
import {
  CAROLINA_INFO,
  HERO_VISUAL,
  SERVICIOS,
  MITOS_DRENAJE,
  CLASES_GRABADAS,
  COMUNIDAD_TEMAS,
  FAQ_ITEMS,
} from "./data/carolinaData";

const CATEGORIAS = ["Todos", "Clínica", "Movimiento", "Evaluación", "Institucional", "Formación"];

export default function App() {
  const [categoriaActiva, setCategoriaActiva] = useState("Todos");
  const [mitoActivo, setMitoActivo] = useState(0);
  const [faqAbierta, setFaqAbierta] = useState(0);

  const serviciosFiltrados =
    categoriaActiva === "Todos"
      ? SERVICIOS
      : SERVICIOS.filter((s) => s.categoria === categoriaActiva);

  return (
    <ClickSpark>
      <div className="min-h-screen bg-slate-50 text-slate-900 overflow-x-hidden">
        {/* Navbar institucional */}
        <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
            <a href="#" className="flex items-center gap-3">
              <LogoYC className="h-10 w-10 shrink-0" />
              <div>
                <p className="text-sm font-bold tracking-tight text-slate-900">
                  {CAROLINA_INFO.nombre}
                </p>
                <p className="text-xs text-slate-500">{CAROLINA_INFO.titulo}</p>
              </div>
            </a>

            <nav className="hidden items-center gap-6 text-xs font-semibold text-slate-600 md:flex">
              <a href="#servicios" className="transition hover:text-[#2A8A93]">
                Servicios
              </a>
              <a href="#educacion" className="transition hover:text-[#2A8A93]">
                Mitos y Verdades
              </a>
              <a href="#clases-hd" className="transition hover:text-[#2A8A93]">
                Clases HD
              </a>
              <a href="#comunidad" className="transition hover:text-[#2A8A93]">
                Comunidad
              </a>
              <a href="#ubicacion" className="transition hover:text-[#2A8A93]">
                Ubicación
              </a>
            </nav>

            <a
              href={`https://wa.me/${CAROLINA_INFO.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl bg-[#8B5E83] px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-[#754d6e]"
            >
              Turnos WhatsApp
            </a>
          </div>
        </header>

        <main>
          <Hero />
          <LogoLoop />

          {/* Galería interactiva expandible */}
          <VisualShowcase />

          {/* Enfoque clínico con foto integrada + Tarjeta 3D Bayer Fontezuela */}
          <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
            <RevealOnScroll>
              <div className="grid gap-8 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#3BA9B3]/10 px-3 py-1 text-xs font-semibold text-[#247B83]">
                    <Sparkles className="h-3.5 w-3.5" />
                    Mirada global y sistema fascial
                  </span>
                  <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                    No miramos solo dónde duele, sino cómo se organiza todo tu cuerpo
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {CAROLINA_INFO.enfoque}
                  </p>

                  {/* Tarjeta visual horizontal con foto clínica */}
                  <div className="mt-6 flex flex-col gap-4 overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-50 p-3 sm:flex-row sm:items-center">
                    <img
                      src={HERO_VISUAL.enfoqueImagen}
                      alt={HERO_VISUAL.enfoqueAlt}
                      className="h-28 w-full rounded-xl object-cover sm:w-40 shrink-0"
                    />
                    <div className="px-1">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#2A8A93]">
                        Evaluación individual
                      </p>
                      <p className="mt-1 text-sm font-semibold text-slate-900">
                        Identificar el origen del problema antes de intervenir
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        Entrevista inicial para conocer síntomas, antecedentes y objetivos, y diseñar un plan adaptado a cada persona.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <TiltedCard className="rounded-2xl border border-[#8B5E83]/25 bg-gradient-to-br from-[#8B5E83]/10 via-white to-[#3BA9B3]/12 p-6 shadow-md">
                    <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-[#7C5379]">
                      <Building2 className="h-4 w-4 shrink-0" />
                      <span>Kinefilaxia Corporativa</span>
                    </div>
                    <p className="mt-3 text-base font-bold text-slate-900">
                      Experiencia comprobada en entornos industriales y equipos
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      Programas de ergonomía, pausas activas, respiración y cuidado circulatorio implementados junto a{" "}
                      <strong className="font-semibold text-slate-900">
                        Bayer Fontezuela
                      </strong>{" "}
                      e instituciones educativas y deportivas.
                    </p>
                  </TiltedCard>
                </div>
              </div>
            </RevealOnScroll>
          </section>

          {/* Servicios con cabecera fotográfica duotono-a-color + SpotlightCard */}
          <section id="servicios" className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
            <RevealOnScroll>
              <span className="text-xs font-bold uppercase tracking-wider text-[#2A8A93]">
                Propuestas profesionales
              </span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                Áreas de atención presencial y online
              </h2>

              <div className="mt-6 flex gap-2 overflow-x-auto pb-2">
                {CATEGORIAS.map((cat) => {
                  const activa = categoriaActiva === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategoriaActiva(cat)}
                      className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                        activa
                          ? "bg-[#2D2E32] text-white shadow-sm"
                          : "border border-slate-200 bg-white text-slate-700 hover:border-[#3BA9B3] hover:text-[#247B83]"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </RevealOnScroll>

            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {serviciosFiltrados.map((servicio, index) => {
                const waServicio = `https://wa.me/${CAROLINA_INFO.whatsapp}?text=${encodeURIComponent(
                  servicio.mensajeWa
                )}`;
                return (
                  <RevealOnScroll key={servicio.id} delay={index * 60}>
                    <SpotlightCard className="group flex h-full flex-col justify-between overflow-hidden">
                      <div>
                        {/* Cabecera fotográfica con efecto duotono a color */}
                        <div className="relative h-44 w-full overflow-hidden bg-slate-900">
                          <img
                            src={servicio.imagen}
                            alt={servicio.titulo}
                            className="h-full w-full object-cover transition-all duration-700 ease-out scale-100 saturate-75 group-hover:scale-110 group-hover:saturate-100"
                          />
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-gradient-to-t from-white via-[#0F1922]/25 to-[#0F1922]/40 transition-opacity duration-500 group-hover:opacity-80"
                          />
                          <div className="absolute inset-x-4 top-3.5 flex items-center justify-between gap-2">
                            <span className="rounded-full bg-[#0F1922]/80 px-3 py-1 text-xs font-semibold text-[#99E2E8] backdrop-blur-xs">
                              {servicio.categoria}
                            </span>
                            <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[#7C5379] backdrop-blur-xs">
                              {servicio.modalidad}
                            </span>
                          </div>
                        </div>

                        <div className="px-6 pb-2 pt-2">
                          <h3 className="text-lg font-bold text-slate-900">
                            {servicio.titulo}
                          </h3>
                          <p className="mt-0.5 text-xs font-medium text-slate-500">
                            {servicio.subtitulo}
                          </p>
                          <p className="mt-3 text-sm leading-relaxed text-slate-600">
                            {servicio.descripcion}
                          </p>

                          <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700">
                            {servicio.items.map((item) => (
                              <li key={item} className="flex items-start gap-2">
                                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#3BA9B3] shrink-0" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="p-6 pt-4">
                        <a
                          href={waServicio}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-800 transition hover:border-[#3BA9B3] hover:bg-[#3BA9B3]/10 hover:text-slate-950"
                        >
                          <span>Consultar disponibilidad</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      </div>
                    </SpotlightCard>
                  </RevealOnScroll>
                );
              })}
            </div>
          </section>

          {/* Mitos y Verdades del Drenaje Linfático */}
          <section id="educacion" className="border-y border-slate-200 bg-white py-16">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <RevealOnScroll>
                <span className="text-xs font-bold uppercase tracking-wider text-[#8B5E83]">
                  Educación clínica
                </span>
                <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                  Drenaje Linfático Manual y Presoterapia: Mitos y Verdades
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-slate-600">
                  Seleccioná cada afirmación frecuente para conocer el criterio kinésico real y sus cuidados.
                </p>

                <div className="mt-8 grid gap-6 lg:grid-cols-12">
                  <div className="space-y-2.5 lg:col-span-5">
                    {MITOS_DRENAJE.map((item, idx) => {
                      const seleccionado = mitoActivo === idx;
                      return (
                        <button
                          key={item.mito}
                          type="button"
                          onClick={() => setMitoActivo(idx)}
                          className={`w-full rounded-xl border p-4 text-left text-sm transition cursor-pointer ${
                            seleccionado
                              ? "border-[#8B5E83] bg-[#8B5E83]/8 font-semibold text-slate-900 shadow-xs"
                              : "border-slate-200 bg-slate-50/70 text-slate-600 hover:border-slate-300"
                          }`}
                        >
                          <span className="text-xs font-bold text-[#8B5E83]">
                            0{idx + 1}.
                          </span>{" "}
                          {item.mito}
                        </button>
                      );
                    })}
                  </div>

                  <div className="lg:col-span-7">
                    <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
                      <div>
                        <div className="flex items-start gap-3 rounded-xl border border-rose-200/80 bg-rose-50/70 p-4">
                          <XCircle className="mt-0.5 h-5 w-5 text-rose-600 shrink-0" />
                          <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-rose-700">
                              Mito frecuente
                            </p>
                            <p className="mt-1 text-sm font-medium text-slate-800">
                              {MITOS_DRENAJE[mitoActivo].mito}
                            </p>
                          </div>
                        </div>

                        <div className="mt-4 flex items-start gap-3 rounded-xl border border-emerald-200/80 bg-emerald-50/80 p-4">
                          <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-700 shrink-0" />
                          <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                              Verdad clínica
                            </p>
                            <p className="mt-1 text-sm leading-relaxed text-slate-800">
                              {MITOS_DRENAJE[mitoActivo].verdad}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
                        <p className="text-xs text-slate-500">
                          Evaluación previa en consultorio • Rivadavia 460, Pergamino
                        </p>
                        <a
                          href={`https://wa.me/${CAROLINA_INFO.whatsapp}?text=${encodeURIComponent(
                            "Hola Carolina, quisiera consultar por Drenaje Linfático Manual y Presoterapia."
                          )}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#247B83] hover:underline"
                        >
                          <span>Consultar por tratamiento</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </RevealOnScroll>
            </div>
          </section>

          {/* Clases Online Grabadas en HD con TiltedCard 3D */}
          <section id="clases-hd" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
            <RevealOnScroll>
              <div className="overflow-hidden rounded-3xl bg-[#0F1922] p-6 text-white sm:p-10">
                <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-7">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#3BA9B3]/40 bg-[#3BA9B3]/15 px-3 py-1 text-xs font-semibold text-[#99E2E8]">
                      <PlayCircle className="h-3.5 w-3.5" />
                      Acceso on-demand sin vencimiento
                    </span>
                    <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
                      {CLASES_GRABADAS.titulo}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                      {CLASES_GRABADAS.descripcion}
                    </p>

                    <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                      {CLASES_GRABADAS.destacados.map((punto) => (
                        <li
                          key={punto}
                          className="flex items-start gap-2 text-xs text-slate-200 sm:text-sm"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#3BA9B3] shrink-0" />
                          <span>{punto}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-5">
                    <TiltedCard
                      maxTilt={6}
                      className="rounded-2xl border border-white/15 bg-gradient-to-br from-white/[0.08] to-white/[0.03] p-6 backdrop-blur"
                    >
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#C59BBE]">
                        Sin fecha de vencimiento
                      </p>
                      <p className="mt-2 text-lg font-bold text-white">
                        Elegí una, varias o todas las clases grabadas en HD
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-slate-300">
                        Propuestas de Gimnasia Postural Kinésica para mejorar tu postura, prevenir molestias y entrenar a tu propio ritmo desde donde estés.
                      </p>
                      <MagneticButton
                        href={`https://wa.me/${CAROLINA_INFO.whatsapp}?text=${encodeURIComponent(
                          CLASES_GRABADAS.mensajeWa
                        )}`}
                        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#3BA9B3] px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-[#4ec0ca]"
                      >
                        <span>Consultar clases grabadas HD</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </MagneticButton>
                    </TiltedCard>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          </section>

          {/* Comunidad Gratuita de WhatsApp */}
          <section id="comunidad" className="border-y border-slate-200 bg-white py-16">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <RevealOnScroll>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2A8A93]">
                  <MessageCircle className="h-4 w-4" />
                  <span>Comunidad gratuita de WhatsApp</span>
                </div>
                <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                  Elegí un tema y sumate con un toque
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-slate-600">
                  Cada palabra clave abre WhatsApp con el mensaje listo para recibir las guías y explicaciones ampliadas de Carolina.
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                  {COMUNIDAD_TEMAS.map((item, idx) => {
                    const url = `https://wa.me/${CAROLINA_INFO.whatsapp}?text=${encodeURIComponent(
                      item.palabra
                    )}`;
                    return (
                      <RevealOnScroll key={item.palabra} delay={idx * 55}>
                        <a
                          href={url}
                          target="_blank"
                          rel="noreferrer"
                          className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-5 transition hover:-translate-y-1 hover:border-[#8B5E83] hover:bg-white hover:shadow-md"
                        >
                          <div>
                            <span className="inline-block rounded-md bg-[#8B5E83]/12 px-2.5 py-1 text-xs font-extrabold tracking-wider text-[#7C5379]">
                              {item.palabra}
                            </span>
                            <p className="mt-3 text-sm font-bold text-slate-900">
                              {item.zona}
                            </p>
                            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                              {item.detalle}
                            </p>
                          </div>
                          <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#247B83] group-hover:underline">
                            Enviar palabra clave
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                        </a>
                      </RevealOnScroll>
                    );
                  })}
                </div>
              </RevealOnScroll>
            </div>
          </section>

          {/* Preguntas frecuentes */}
          <section id="faq" className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
            <RevealOnScroll>
              <div className="text-center">
                <span className="text-xs font-bold uppercase tracking-wider text-[#8B5E83]">
                  Información útil
                </span>
                <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                  Preguntas frecuentes
                </h2>
              </div>

              <div className="mt-8 space-y-3">
                {FAQ_ITEMS.map((faq, idx) => {
                  const abierta = faqAbierta === idx;
                  return (
                    <div
                      key={faq.pregunta}
                      className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition"
                    >
                      <button
                        type="button"
                        onClick={() => setFaqAbierta(abierta ? null : idx)}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-slate-900 hover:bg-slate-50/80 cursor-pointer"
                      >
                        <span>{faq.pregunta}</span>
                        <ChevronDown
                          className={`h-4 w-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                            abierta ? "rotate-180 text-[#3BA9B3]" : ""
                          }`}
                        />
                      </button>
                      {abierta && (
                        <div className="border-t border-slate-100 px-5 py-4 text-sm leading-relaxed text-slate-600">
                          {faq.respuesta}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </RevealOnScroll>
          </section>

          {/* Ubicación */}
          <section id="ubicacion" className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
            <RevealOnScroll>
              <div className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white lg:grid-cols-12">
                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#2A8A93]">
                      Consultorio y contacto
                    </span>
                    <h2 className="mt-2 text-2xl font-bold text-slate-900">
                      Rivadavia 460, Pergamino
                    </h2>
                    <p className="mt-2 text-sm text-slate-600">
                      Atención presencial en Buenos Aires y modalidad online para todo el país y el exterior.
                    </p>

                    <div className="mt-6 space-y-3 text-sm text-slate-700">
                      <p className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-[#8B5E83] shrink-0" />
                        <span>{CAROLINA_INFO.ubicacion}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <MessageCircle className="h-4 w-4 text-[#3BA9B3] shrink-0" />
                        <span>WhatsApp: {CAROLINA_INFO.whatsappDisplay}</span>
                      </p>
                    </div>
                  </div>

                  <a
                    href={`https://wa.me/${CAROLINA_INFO.whatsapp}?text=${encodeURIComponent(
                      "Hola Carolina, quisiera coordinar una consulta."
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-[#2D2E32] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#3BA9B3] hover:text-slate-950"
                  >
                    <span>Escribir ahora por WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>

                <div className="min-h-[280px] lg:col-span-7">
                  <iframe
                    title="Ubicación Consultorio Lic. Carolina Young Pergamino"
                    src="https://www.google.com/maps?q=Rivadavia+460,+Pergamino,+Buenos+Aires,+Argentina&output=embed"
                    className="h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </RevealOnScroll>
          </section>
        </main>

        <footer className="bg-[#0F1922] py-10 text-sm text-slate-400">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="flex items-center gap-3">
              <LogoYC className="h-9 w-9 shrink-0" />
              <div>
                <p className="font-semibold text-white">
                  {CAROLINA_INFO.nombre} — {CAROLINA_INFO.titulo}
                </p>
                <p className="text-xs text-slate-400">
                  {CAROLINA_INFO.instagram} • {CAROLINA_INFO.ubicacion}
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-400">
              Tel / WhatsApp: {CAROLINA_INFO.whatsappDisplay}
            </p>
          </div>
        </footer>
      </div>
    </ClickSpark>
  );
}