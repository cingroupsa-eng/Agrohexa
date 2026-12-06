import { C } from "./palette";

/**
 * Cosechadora de perfil, mirando a la derecha. Origen (0,0) en el suelo,
 * extremo trasero. Ancho ~455, alto ~345.
 * Partes animables: data-wheel, data-reel, data-hopper-grain, data-auger, data-stream.
 */
function Rueda({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <g data-wheel>
      <circle cx={cx} cy={cy} r={r} fill={C.noche} />
      <circle cx={cx} cy={cy} r={r * 0.42} fill={C.arena} />
      <path
        d={`M${cx - r * 0.42} ${cy}h${r * 0.84}M${cx} ${cy - r * 0.42}v${r * 0.84}`}
        stroke={C.noche}
        strokeWidth={r * 0.1}
      />
      <circle cx={cx} cy={cy} r={r * 0.12} fill={C.noche} />
    </g>
  );
}

export default function Cosechadora({ showStream = true }: { showStream?: boolean }) {
  return (
    <g data-harvester-body>
      {/* Tubo de descarga (se extiende desde el pivote, a la izquierda) */}
      <g data-auger>
        <rect x="-255" y="-290" width="330" height="20" rx="6" fill={C.campo} />
        <rect x="-262" y="-276" width="22" height="26" rx="4" fill={C.campo} />
        <path d="M-240-284h300" stroke={C.hexa} strokeWidth="3" strokeDasharray="10 14" opacity="0.6" />
      </g>
      {showStream && (
        <g data-stream opacity="0">
          <rect x="-258" y="-250" width="14" height="58" fill={C.grano} />
          <path d="M-254-248v54M-248-244v50" stroke={C.dorado} strokeWidth="2" strokeDasharray="4 6" />
        </g>
      )}

      {/* Tolva con grano */}
      <path data-hopper-grain d="M84-300Q160-350 236-300Z" fill={C.grano} />
      <path d="M70-232 80-302h160l10 70Z" fill={C.campo} />
      <path d="M80-302h160" stroke={C.dorado} strokeWidth="4" />

      {/* Cuerpo */}
      <rect x="40" y="-238" width="290" height="176" rx="14" fill={C.hexa} />
      <rect x="40" y="-150" width="290" height="10" fill={C.dorado} />
      <rect x="30" y="-92" width="320" height="30" rx="6" fill={C.campo} />
      <rect x="60" y="-220" width="70" height="40" rx="6" fill={C.campo} opacity="0.35" />
      {/* Escape */}
      <rect x="62" y="-268" width="10" height="34" rx="3" fill={C.noche} />

      {/* Cabina */}
      <path d="M252-236 260-334h82l14 98Z" fill={C.noche} />
      <path d="M268-246 274-322h60l10 76Z" fill={C.arena} opacity="0.9" />
      <rect x="254" y="-344" width="98" height="12" rx="5" fill={C.hexa} />

      {/* Embocador y cabezal */}
      <path d="M318-170h30l60 96-30 14Z" fill={C.campo} />
      <rect x="370" y="-66" width="86" height="34" rx="5" fill={C.dorado} />
      <g data-reel>
        <circle cx="420" cy="-104" r="30" fill="none" stroke={C.dorado} strokeWidth="5" />
        <path d="M390-104h60M420-134v60M399-125l42 42M441-125l-42 42" stroke={C.dorado} strokeWidth="3" />
      </g>

      <Rueda cx={95} cy={-38} r={38} />
      <Rueda cx={290} cy={-62} r={62} />
    </g>
  );
}
