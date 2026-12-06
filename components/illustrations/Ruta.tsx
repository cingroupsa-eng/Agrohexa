import { C } from "./palette";

/** Path de la ruta (vista cenital, viewBox 1600x900). */
export const RUTA_D = "M-80 770C200 770 260 560 480 560S760 760 960 640 1000 300 1250 300";

/** Lotes de cultivo vistos desde arriba: [x, y, ancho, alto, color, rotación surcos]. */
const LOTES: [number, number, number, number, string, number][] = [
  [-20, -20, 380, 300, C.hexa, 0],
  [380, -20, 420, 260, C.dorado, 90],
  [820, -20, 360, 200, "#2E6A35", 0],
  [1200, -20, 440, 180, C.hexa, 90],
  [-20, 300, 300, 330, "#2E6A35", 90],
  [600, 280, 300, 250, C.hexa, 0],
  [1160, 420, 460, 500, C.dorado, 0],
  [-20, 860, 600, 80, C.hexa, 0],
  [560, 720, 420, 220, "#2E6A35", 90],
];

const ARBOLES: [number, number, number][] = [
  [330, 690, 22], [362, 712, 16], [640, 640, 20], [1050, 520, 24], [1080, 548, 16],
  [860, 470, 18], [1230, 380, 20], [180, 650, 18], [1500, 420, 22],
];

/**
 * Paisaje cenital con ruta, lotes y silos de destino.
 * `data-road` (path para MotionPath) y `data-trail` (estela que se dibuja).
 * El camión va en `data-truck-top`; por defecto queda en el destino.
 */
export default function Ruta({ truckScale = 1.2 }: { truckScale?: number }) {
  return (
    <>
      <rect x="-200" y="-100" width="2000" height="1100" fill={C.campo} />
      {LOTES.map(([x, y, w, h, color, rot], i) => (
        <g key={i}>
          <rect x={x} y={y} width={w} height={h} rx="10" fill={color} opacity="0.85" />
          <g stroke={C.noche} strokeWidth="2" opacity="0.18">
            {Array.from({ length: Math.floor((rot ? w : h) / 22) }, (_, j) =>
              rot ? (
                <path key={j} d={`M${x + 11 + j * 22} ${y + 8}v${h - 16}`} />
              ) : (
                <path key={j} d={`M${x + 8} ${y + 11 + j * 22}h${w - 16}`} />
              ),
            )}
          </g>
        </g>
      ))}
      {ARBOLES.map(([x, y, r]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={C.noche} opacity="0.85" />
      ))}

      {/* Ruta */}
      <path d={RUTA_D} fill="none" stroke={C.arena} strokeWidth="58" strokeLinecap="round" opacity="0.5" />
      <path data-road d={RUTA_D} fill="none" stroke={C.ruta} strokeWidth="48" strokeLinecap="round" />
      <path d={RUTA_D} fill="none" stroke={C.crema} strokeWidth="3" strokeDasharray="18 16" opacity="0.7" />
      <path
        data-trail
        d={RUTA_D}
        pathLength={1}
        fill="none"
        stroke={C.hexa}
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray="1 1"
        strokeDashoffset="0"
      />

      {/* Destino: planta de silos */}
      <g data-destino>
        <circle data-pulse cx="1335" cy="300" r="120" fill="none" stroke={C.dorado} strokeWidth="4" opacity="0" />
        <rect x="1260" y="200" width="150" height="40" rx="6" fill={C.arena} />
        {[1300, 1370].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="300" r="44" fill={C.crema} />
            <circle cx={cx} cy="300" r="30" fill="none" stroke={C.arena} strokeWidth="6" />
            <circle cx={cx} cy="300" r="8" fill={C.dorado} />
          </g>
        ))}
        <rect x="1260" y="356" width="150" height="34" rx="6" fill={C.arena} />
      </g>

      {/* Camión visto desde arriba (centrado en su origen, mira a +x) */}
      <g data-truck-top transform={`translate(1220 300) scale(${truckScale})`}>
        <rect x="-50" y="-17" width="68" height="34" rx="4" fill={C.campo} />
        <rect x="-46" y="-13" width="60" height="26" rx="3" fill={C.grano} />
        <path d="M-36-13v26M-22-13v26M-8-13v26M6-13v26" stroke={C.dorado} strokeWidth="2" />
        <rect x="20" y="-15" width="26" height="30" rx="5" fill={C.noche} />
        <rect x="36" y="-12" width="7" height="24" rx="2" fill={C.arena} />
      </g>
    </>
  );
}
