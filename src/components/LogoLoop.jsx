const ESPECIALIDADES_LOOP = [
  "Reeducación Postural Global (RPG)",
  "Drenaje Linfático Manual",
  "Presoterapia Secuencial",
  "Gimnasia Postural Kinésica",
  "Abdominales Hipopresivos",
  "Breathwork",
  "Plantillas Propioceptivas",
  "Sistema Fascial y SNA Integrativo",
  "Kinefilaxia Laboral",
  "Mentorías Profesionales",
];

export default function LogoLoop() {
  const items = [...ESPECIALIDADES_LOOP, ...ESPECIALIDADES_LOOP];

  return (
    <div
      aria-label="Especialidades y abordajes"
      className="group relative overflow-hidden border-b border-slate-200/80 bg-white py-4 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
    >
      <div className="flex w-max gap-8 animate-[marqueeLoop_34s_linear_infinite] group-hover:[animation-play-state:paused]">
        {items.map((texto, i) => (
          <div
            key={`${texto}-${i}`}
            className="flex items-center gap-3 text-xs font-semibold tracking-wide text-slate-700 sm:text-sm"
          >
            <span className="h-2 w-2 rounded-full bg-gradient-to-tr from-[#3BA9B3] to-[#8B5E83]" />
            <span className="whitespace-nowrap">{texto}</span>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes marqueeLoop {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}