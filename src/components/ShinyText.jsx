export default function ShinyText({ text, className = "" }) {
  return (
    <span
      className={`relative inline-block overflow-hidden ${className}`}
    >
      <span className="relative z-10">{text}</span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full animate-[shimmer_3.2s_infinite] bg-gradient-to-r from-transparent via-white/35 to-transparent"
      />
      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-120%); }
          60%, 100% { transform: translateX(140%); }
        }
      `}</style>
    </span>
  );
}