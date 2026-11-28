import { useEffect, useState } from "react";

export default function BlurText({ text, className = "", delay = 80 }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(timer);
  }, []);

  const words = text.split(" ");

  return (
    <span className={`inline-flex flex-wrap gap-x-2.5 gap-y-1 ${className}`}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          style={{
            transitionDelay: `${index * delay}ms`,
          }}
          className={`inline-block transition-all duration-700 ease-out ${
            visible
              ? "opacity-100 blur-0 translate-y-0"
              : "opacity-0 blur-sm translate-y-3"
          }`}
        >
          {word}
        </span>
      ))}
    </span>
  );
}