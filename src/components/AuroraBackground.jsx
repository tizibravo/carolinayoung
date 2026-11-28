import { useState } from "react";

export default function AuroraBackground({ children, className = "" }) {
  const [pos, setPos] = useState({ x: 50, y: 30 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPos({ x, y });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className={`relative overflow-hidden bg-[#0F1922] ${className}`}
    >
      {/* Cortinas Aurora animadas */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -top-1/2 -left-1/4 h-[140%] w-[150%] opacity-45 blur-3xl animate-[auroraFlow_14s_ease-in-out_infinite_alternate]"
          style={{
            background:
              "conic-gradient(from 90deg at 50% 50%, #0F1922 0deg, #3BA9B3 95deg, #8B5E83 195deg, #2563EB 280deg, #0F1922 360deg)",
          }}
        />
        {/* Foco interactivo que sigue suavemente al cursor */}
        <div
          className="absolute inset-0 transition-opacity duration-500"
          style={{
            background: `radial-gradient(520px circle at ${pos.x}% ${pos.y}%, rgba(59, 169, 179, 0.22), rgba(139, 94, 131, 0.14) 40%, transparent 72%)`,
          }}
        />
        {/* Grilla arquitectónica sutil */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_85%)]" />
      </div>

      <style>{`
        @keyframes auroraFlow {
          0% { transform: translate3d(-4%, -3%, 0) rotate(0deg) scale(1); }
          50% { transform: translate3d(3%, 2%, 0) rotate(6deg) scale(1.06); }
          100% { transform: translate3d(-2%, 4%, 0) rotate(-4deg) scale(1.02); }
        }
      `}</style>

      <div className="relative z-10">{children}</div>
    </div>
  );
}