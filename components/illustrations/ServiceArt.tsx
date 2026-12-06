import { C } from "./palette";
import Planta from "./Planta";
import Cosechadora from "./Cosechadora";

/**
 * Ilustraciones de respaldo para las tarjetas de servicios (viewBox 400x500).
 * Se muestran mientras no exista la foto real en public/assets/.
 */
export function ServiceArtSvg({ slug }: { slug: string }) {
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
      {slug === "granos" && <Granos />}
      {slug === "ganaderia" && <Ganaderia />}
      {slug === "silvicultura" && <Silvicultura />}
      {slug === "alquiler-de-maquinaria" && <MaquinariaArt />}
    </svg>
  );
}

function Granos() {
  return (
    <>
      <rect width="400" height="500" fill={C.arena} />
      <circle cx="290" cy="150" r="70" fill={C.dorado} />
      <rect y="380" width="400" height="120" fill={C.suelo} />
      {[20, 80, 140, 200, 260, 320, 380].map((x) => (
        <g key={`b${x}`} transform={`translate(${x + 25} 382) scale(0.7)`} opacity="0.55">
          <Planta color={C.dorado} />
        </g>
      ))}
      {[0, 60, 120, 180, 240, 300, 360, 420].map((x) => (
        <g key={x} transform={`translate(${x} 400) scale(1.25)`}>
          <Planta color={C.grano} />
        </g>
      ))}
    </>
  );
}

function Ganaderia() {
  return (
    <>
      <rect width="400" height="500" fill={C.arena} />
      <circle cx="90" cy="130" r="56" fill={C.dorado} />
      <path d="M0 330c80-30 160-36 240-20s120 10 160 0v190H0Z" fill={C.hexa} />
      <rect y="420" width="400" height="80" fill="#5FA634" />
      <g transform="translate(190 410)">
        {/* Cola */}
        <path d="M-96-128c-22 10-26 50-18 80" stroke={C.noche} strokeWidth="6" fill="none" strokeLinecap="round" />
        {/* Patas */}
        {[-78, -52, 38, 64].map((x) => (
          <rect key={x} x={x} y="-76" width="16" height="76" rx="5" fill={C.noche} />
        ))}
        {/* Cuerpo */}
        <rect x="-100" y="-168" width="196" height="104" rx="44" fill={C.crema} />
        <ellipse cx="-44" cy="-132" rx="30" ry="22" fill={C.noche} />
        <ellipse cx="34" cy="-98" rx="22" ry="16" fill={C.noche} />
        <ellipse cx="-70" cy="-90" rx="12" ry="9" fill={C.noche} />
        {/* Cabeza */}
        <g transform="translate(78 -200) rotate(12)">
          <path d="M8 4c-8-14-6-26 4-30M52 4c8-14 6-26-4-30" stroke={C.dorado} strokeWidth="7" fill="none" strokeLinecap="round" />
          <ellipse cx="-4" cy="18" rx="14" ry="8" fill={C.crema} />
          <ellipse cx="64" cy="18" rx="14" ry="8" fill={C.crema} />
          <rect x="0" y="0" width="60" height="80" rx="26" fill={C.crema} />
          <rect x="4" y="50" width="52" height="34" rx="16" fill="#E7C3A6" />
          <circle cx="18" cy="66" r="4" fill={C.noche} />
          <circle cx="42" cy="66" r="4" fill={C.noche} />
          <circle cx="16" cy="28" r="5" fill={C.noche} />
          <circle cx="44" cy="28" r="5" fill={C.noche} />
        </g>
      </g>
    </>
  );
}

function Arbol({ x, base, h, color }: { x: number; base: number; h: number; color: string }) {
  return (
    <g>
      <rect x={x - 4} y={base - h * 0.35} width="8" height={h * 0.35} fill={C.sueloOscuro} />
      <path d={`M${x} ${base - h}L${x + h * 0.26} ${base - h * 0.3}H${x - h * 0.26}Z`} fill={color} />
      <path d={`M${x} ${base - h * 0.82}L${x + h * 0.32} ${base - h * 0.22}H${x - h * 0.32}Z`} fill={color} opacity="0.85" />
    </g>
  );
}

function Silvicultura() {
  const back = [10, 60, 110, 160, 210, 260, 310, 360, 410];
  const front = [-10, 55, 120, 185, 250, 315, 380];
  return (
    <>
      <rect width="400" height="500" fill={C.arena} />
      <circle cx="300" cy="110" r="50" fill={C.dorado} />
      {back.map((x, i) => (
        <Arbol key={x} x={x} base={380} h={170 + (i % 3) * 30} color={C.hexa} />
      ))}
      <rect y="380" width="400" height="120" fill={C.campo} />
      {front.map((x, i) => (
        <Arbol key={x} x={x} base={470} h={250 + (i % 2) * 40} color={C.campo} />
      ))}
      <rect y="468" width="400" height="32" fill={C.noche} />
    </>
  );
}

function MaquinariaArt() {
  return (
    <>
      <rect width="400" height="500" fill={C.arena} />
      <circle cx="300" cy="140" r="64" fill={C.dorado} />
      <rect y="400" width="400" height="100" fill={C.suelo} />
      {[300, 340, 380].map((x) => (
        <g key={x} transform={`translate(${x} 400) scale(0.8)`}>
          <Planta color={C.dorado} />
        </g>
      ))}
      <g transform="translate(-50 400) scale(0.72)">
        <Cosechadora showStream={false} />
      </g>
    </>
  );
}

/**
 * Versión liviana (un solo <img>) que se usa en el sitio. Los archivos viven en
 * public/art/ y son una copia exportada de ServiceArtSvg. Son provisorios: se ven
 * solo mientras no exista la foto real en public/assets/.
 */
export default function ServiceArt({ slug }: { slug: string }) {
  return (
    <img src={`/art/servicio-${slug}.svg`} alt="" aria-hidden="true" loading="lazy" decoding="async" className="h-full w-full object-cover" />
  );
}
