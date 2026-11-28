export default function LogoYC({ className = "h-10 w-10" }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Logo Lic. Carolina Young"
    >
      <circle cx="50" cy="50" r="47" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
      {/* Trazo superior izquierdo ciruela */}
      <path
        d="M27 28C35 33 40 41 39 50C36 42 32 34 27 28Z"
        fill="#8B5E83"
      />
      {/* Curva principal grafito */}
      <path
        d="M23 76C32 54 43 27 65 25C73 24 79 27 83 31C77 29 71 28 64 30C46 35 35 58 23 76Z"
        fill="#2D2E32"
      />
      {/* Arco inferior azul pizarra */}
      <path
        d="M44 61C51 73 66 78 79 71C82 69 84 67 86 64C81 73 70 79 59 77C51 75 46 69 44 61Z"
        fill="#5A7696"
      />
    </svg>
  );
}