import { useState, useCallback } from "react";

const COLORS = ["#3BA9B3", "#99E2E8", "#8B5E83", "#E2B6DA"];

export default function ClickSpark({ children }) {
  const [sparks, setSparks] = useState([]);

  const handleClick = useCallback((e) => {
    const id = Date.now() + Math.random();
    const color = COLORS[Math.floor(Math.random() * COLORS.length)];
    const newSpark = {
      id,
      x: e.clientX,
      y: e.clientY,
      color,
    };

    setSparks((prev) => [...prev.slice(-12), newSpark]);

    setTimeout(() => {
      setSparks((prev) => prev.filter((s) => s.id !== id));
    }, 550);
  }, []);

  const angles = [0, 45, 90, 135, 180, 225, 270, 315];

  return (
    <div onClick={handleClick} className="relative min-h-screen">
      {children}

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
      >
        {sparks.map((spark) => (
          <div
            key={spark.id}
            style={{ left: spark.x, top: spark.y }}
            className="absolute -translate-x-1/2 -translate-y-1/2"
          >
            {angles.map((deg) => (
              <span
                key={deg}
                style={{
                  transform: `rotate(${deg}deg)`,
                  "--spark-color": spark.color,
                }}
                className="absolute left-0 top-0 block h-0.5 w-3 origin-left rounded-full bg-[var(--spark-color)] animate-[sparkBurst_520ms_ease-out_forwards]"
              />
            ))}
          </div>
        ))}
      </div>

      <style>{`
        @keyframes sparkBurst {
          0% {
            opacity: 1;
            transform: rotate(var(--tw-rotate, 0deg)) translateX(2px) scaleX(0.6);
          }
          100% {
            opacity: 0;
            transform: rotate(var(--tw-rotate, 0deg)) translateX(22px) scaleX(1.1);
          }
        }
      `}</style>
    </div>
  );
}