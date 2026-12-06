/**
 * Colores de las ilustraciones en hex (GSAP necesita valores reales para
 * interpolar colores; no puede animar `var(--...)`).
 * Marrones del suelo y el verde pálido del brote son solo para ilustración.
 */
export const C = {
  noche: "#0F2A18",
  campo: "#1E4A26",
  hexa: "#7BC943",
  dorado: "#E2A72E",
  crema: "#F4F1E8",
  arena: "#E9E4D4",
  suelo: "#7A5432",
  sueloOscuro: "#5E3F24",
  brote: "#C6DE9F",
  grano: "#D69A22",
  ruta: "#2A2F28",
} as const;
