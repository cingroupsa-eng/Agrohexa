/**
 * Paisaje de campo plano con la paleta de la marca. Se usa como fondo del hero
 * mientras no exista `public/assets/hero.mp4`, y queda detrás del video como
 * respaldo si el video tarda en cargar.
 */
const VP = { x: 800, y: 640 }; // punto de fuga de los surcos
const ROWS = Array.from({ length: 29 }, (_, i) => -1200 + i * 143);

// Plantas del primer plano (x, escala).
const PLANTS: [number, number][] = [
  [60, 1.1], [190, 0.85], [330, 1.25], [470, 0.9], [610, 1.05], [760, 0.8],
  [900, 1.2], [1040, 0.9], [1180, 1.1], [1320, 0.85], [1460, 1.2], [1580, 0.95],
];

export default function HeroField({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1600 1000"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect width="1600" height="1000" fill="var(--verde-noche)" />
      {/* Sol bajo, atardecer de cosecha */}
      <circle cx="1130" cy="600" r="190" fill="var(--dorado)" opacity="0.92" />
      <circle cx="1130" cy="600" r="260" fill="var(--dorado)" opacity="0.08" />
      {/* Línea de árboles en el horizonte */}
      <path
        d="M0 640V600c40-18 70-22 100-8 30-30 80-34 110-6 26-20 64-22 90 0 40-34 104-30 130 6 30-14 60-14 90 2 34-26 86-30 120-2 22-12 52-12 74 4 40-30 100-32 136 0 30-18 66-16 92 4 26-16 60-18 86-2 36-28 92-30 126 0 30-16 68-14 92 6 34-22 80-24 110 2 30-14 64-12 84 6V640Z"
        fill="var(--verde-campo)"
      />
      {/* Campo */}
      <rect y="636" width="1600" height="364" fill="var(--verde-campo)" />
      <g stroke="var(--verde-hexa)" strokeWidth="3" opacity="0.28">
        {ROWS.map((x) => (
          <line key={x} x1={x} y1="1000" x2={VP.x + (x - VP.x) * 0.06} y2={VP.y} />
        ))}
      </g>
      <g stroke="var(--dorado)" strokeWidth="2" opacity="0.14">
        <line x1="0" y1="700" x2="1600" y2="700" />
        <line x1="0" y1="790" x2="1600" y2="790" />
      </g>
      {/* Plantas de soja en primer plano */}
      <g fill="var(--verde-hexa)" opacity="0.55">
        {PLANTS.map(([x, s]) => (
          <g key={x} transform={`translate(${x} 1000) scale(${s})`}>
            <path d="M-3 0V-120h6V0Z" />
            <path d="M0-70c-8-30-38-46-70-40 6 32 36 48 70 40Z" />
            <path d="M0-95c10-30 40-44 70-36-8 30-38 44-70 36Z" />
            <path d="M0-118c-6-24-28-36-52-32 4 24 28 36 52 32Z" />
          </g>
        ))}
      </g>
    </svg>
  );
}
