import { C } from "./palette";

/**
 * Camión granelero de perfil, mirando a la derecha. Origen (0,0) en el suelo,
 * extremo trasero. Ancho ~460. Partes animables: data-truck-wheel, data-truck-grain.
 */
function Rueda({ cx }: { cx: number }) {
  return (
    <g data-truck-wheel>
      <circle cx={cx} cy={-30} r={30} fill={C.noche} />
      <circle cx={cx} cy={-30} r={12} fill={C.arena} />
      <path d={`M${cx - 12} -30h24M${cx} -42v24`} stroke={C.noche} strokeWidth="3" />
    </g>
  );
}

export default function Camion() {
  return (
    <g data-truck-body>
      {/* Grano en la caja */}
      <path data-truck-grain d="M8-198Q160-262 312-198Z" fill={C.grano} />
      {/* Caja */}
      <rect x="0" y="-202" width="320" height="124" rx="6" fill={C.campo} />
      <g stroke={C.noche} strokeWidth="3" opacity="0.35">
        {[50, 100, 150, 200, 250].map((x) => (
          <path key={x} d={`M${x} -196v112`} />
        ))}
      </g>
      <rect x="0" y="-206" width="320" height="10" rx="4" fill={C.hexa} />
      {/* Chasis */}
      <rect x="-6" y="-80" width="470" height="22" rx="5" fill={C.noche} />
      {/* Cabina */}
      <path d="M332-66v-136h88l42 58v78Z" fill={C.noche} />
      <path d="M346-188h68l30 44h-98Z" fill={C.arena} />
      <rect x="440" y="-100" width="22" height="14" rx="3" fill={C.dorado} />
      <Rueda cx={70} />
      <Rueda cx={150} />
      <Rueda cx={402} />
    </g>
  );
}
