import type { CategoriaMaquina } from "@/content/site";
import { C } from "./palette";
import Cosechadora from "./Cosechadora";

/**
 * Ilustraciones de respaldo para el catálogo de maquinaria (viewBox 400x300).
 */
export function MachineArtSvg({ categoria }: { categoria: CategoriaMaquina }) {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
      <rect width="400" height="300" fill={C.arena} />
      <circle cx="330" cy="70" r="40" fill={C.dorado} opacity="0.9" />
      <rect y="262" width="400" height="38" fill={C.suelo} />
      {categoria === "cosecha" && (
        <g transform="translate(40 262) scale(0.7)">
          <Cosechadora showStream={false} />
        </g>
      )}
      {categoria === "siembra" && <Siembra />}
      {categoria === "pulverizacion" && <Pulverizacion />}
    </svg>
  );
}

/** Tractor de perfil mirando a la derecha. Origen en el suelo, ancho ~200. */
function Tractor() {
  return (
    <g>
      <rect x="20" y="-118" width="150" height="56" rx="10" fill={C.hexa} />
      <rect x="110" y="-100" width="80" height="40" rx="8" fill={C.hexa} />
      <rect x="150" y="-128" width="8" height="30" rx="3" fill={C.noche} />
      <path d="M30-118 38-196h74l8 78Z" fill={C.noche} />
      <path d="M46-128 52-184h50l6 56Z" fill={C.arena} />
      <rect x="28" y="-204" width="98" height="12" rx="5" fill={C.hexa} />
      <rect x="110" y="-82" width="80" height="8" fill={C.dorado} />
      <g>
        <circle cx="60" cy="-55" r="55" fill={C.noche} />
        <circle cx="60" cy="-55" r="24" fill={C.dorado} />
        <circle cx="60" cy="-55" r="8" fill={C.noche} />
      </g>
      <g>
        <circle cx="168" cy="-30" r="30" fill={C.noche} />
        <circle cx="168" cy="-30" r="13" fill={C.dorado} />
      </g>
    </g>
  );
}

function Siembra() {
  return (
    <g transform="translate(12 262)">
      {/* Sembradora */}
      <rect x="0" y="-74" width="150" height="16" rx="4" fill={C.campo} />
      {[10, 58, 106].map((x) => (
        <g key={x}>
          <path d={`M${x} -74 ${x + 4} -124h28l4 50Z`} fill={C.dorado} />
          <rect x={x + 2} y="-130" width="36" height="8" rx="3" fill={C.campo} />
          <rect x={x + 16} y="-58" width="6" height="26" fill={C.campo} />
          <circle cx={x + 19} cy="-20" r="16" fill={C.noche} />
          <circle cx={x + 19} cy="-20" r="6" fill={C.arena} />
        </g>
      ))}
      <path d="M150-66h40" stroke={C.noche} strokeWidth="6" />
      <g transform="translate(176 0)">
        <Tractor />
      </g>
    </g>
  );
}

function Pulverizacion() {
  return (
    <g transform="translate(150 262)">
      {/* Barra */}
      <rect x="-150" y="-104" width="160" height="8" rx="3" fill={C.campo} />
      {Array.from({ length: 8 }, (_, i) => -140 + i * 20).map((x) => (
        <g key={x}>
          <rect x={x} y="-98" width="4" height="12" fill={C.campo} />
          <path d={`M${x + 2} -84l-8 30h16Z`} fill={C.hexa} opacity="0.35" />
        </g>
      ))}
      {/* Tanque */}
      <rect x="-10" y="-150" width="60" height="70" rx="22" fill={C.crema} />
      <rect x="-10" y="-120" width="60" height="6" fill={C.dorado} />
      <Tractor />
    </g>
  );
}

/**
 * Versión liviana (un solo <img>) que se usa en el sitio. Los archivos viven en
 * public/art/ y son una copia exportada de MachineArtSvg. Son provisorios: se ven
 * solo mientras no exista la foto real en public/assets/.
 */
export default function MachineArt({ categoria }: { categoria: CategoriaMaquina }) {
  return (
    <img src={`/art/maquina-${categoria}.svg`} alt="" aria-hidden="true" loading="lazy" decoding="async" className="h-full w-full object-cover" />
  );
}
