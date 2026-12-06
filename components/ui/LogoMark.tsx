/**
 * Ícono de la marca (círculo con hojas). Es un placeholder vectorial:
 * reemplazar los paths por el SVG oficial del logo cuando esté disponible.
 * Los trazos usan `pathLength={1}` para poder animarlos con stroke-dashoffset.
 */
type Props = {
  className?: string;
  title?: string;
  strokeWidth?: number;
};

export default function LogoMark({ className, title = "Agro Hexa", strokeWidth = 3 }: Props) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      role="img"
      aria-label={title}
    >
      {/* Círculo + tres hojas, inspirado en el emblema de Instagram. Reemplazar por el SVG oficial. */}
      <path data-logo-stroke pathLength={1} d="M32 4a28 28 0 1 1 0 56a28 28 0 1 1 0-56Z" />
      <path data-logo-stroke pathLength={1} d="M32 47c-6.5-6-6.5-19 0-27c6.5 8 6.5 21 0 27Z" />
      <path data-logo-stroke pathLength={1} d="M29.5 47C19 47 13.5 39 14 28c10 .5 15.5 8 15.5 19Z" />
      <path data-logo-stroke pathLength={1} d="M34.5 47C45 47 50.5 39 50 28c-10 .5-15.5 8-15.5 19Z" />
    </svg>
  );
}
