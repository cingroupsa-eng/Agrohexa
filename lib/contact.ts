/**
 * Validación del formulario de contacto, compartida entre el navegador y la API.
 */
export type ContactData = {
  nombre: string;
  telefono: string;
  servicio: string;
  hectareas: string;
  mensaje: string;
  /** Campo trampa anti-spam: debe quedar vacío. */
  empresa?: string;
};

export type ContactErrors = Partial<Record<keyof ContactData, string>>;

export function validateContact(d: ContactData): ContactErrors {
  const e: ContactErrors = {};
  if (!d.nombre || d.nombre.trim().length < 2) e.nombre = "Escribí tu nombre.";
  else if (d.nombre.length > 80) e.nombre = "El nombre es demasiado largo.";
  const digits = (d.telefono || "").replace(/\D/g, "");
  if (!digits) e.telefono = "Escribí tu teléfono.";
  else if (digits.length < 6 || digits.length > 15 || !/^[+\d\s()-]+$/.test(d.telefono))
    e.telefono = "Revisá el número (ej: 0981 123 456).";
  if (!d.servicio) e.servicio = "Elegí un servicio.";
  if (d.hectareas) {
    const n = Number(d.hectareas.replace(",", "."));
    if (!Number.isFinite(n) || n < 0 || n > 1_000_000) e.hectareas = "Escribí un número válido de hectáreas.";
  }
  if ((d.mensaje || "").length > 1500) e.mensaje = "El mensaje es demasiado largo (máx. 1500 caracteres).";
  return e;
}

/** Arma el texto para WhatsApp con los datos del formulario. */
export function contactToWhatsApp(d: ContactData): string {
  const lines = [
    "Hola Agro Hexa, les escribo desde el sitio web.",
    `Nombre: ${d.nombre.trim()}`,
    `Teléfono: ${d.telefono.trim()}`,
    `Servicio: ${d.servicio}`,
  ];
  if (d.hectareas) lines.push(`Hectáreas: ${d.hectareas}`);
  if (d.mensaje.trim()) lines.push(`Mensaje: ${d.mensaje.trim()}`);
  return lines.join("\n");
}
