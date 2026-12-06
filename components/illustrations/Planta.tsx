import { C } from "./palette";

/**
 * Planta de soja de perfil. Origen (0,0) en la base; crece hacia arriba (~150 de alto).
 * `data-leaf` marca las partes que cambian de color (verde → dorado).
 */
export default function Planta({ color = C.hexa }: { color?: string }) {
  return (
    <g data-plant>
      <path data-leaf fill={color} d="M-2.5 0C-3-40-1-80-.5-118h3C3-80 3.5-40 2.5 0Z" />
      <path data-leaf fill={color} d="M0-38c-20-12-42-8-50 4 12 10 34 8 50-4Z" />
      <path data-leaf fill={color} d="M0-62c20-14 44-10 52 4-12 10-36 8-52-4Z" />
      <path data-leaf fill={color} d="M0-86c-18-14-40-12-46 2 12 10 32 8 46-2Z" />
      <path data-leaf fill={color} d="M0-104c14-14 34-14 40-2-10 10-28 10-40 2Z" />
      <path data-leaf fill={color} d="M0-118c-8-14-4-28 4-32 6 12 4 24-4 32Z" />
      <rect data-pod x="3" y="-56" width="6" height="18" rx="3" fill={C.campo} opacity="0.55" />
      <rect data-pod x="-9" y="-80" width="6" height="16" rx="3" fill={C.campo} opacity="0.55" />
    </g>
  );
}
