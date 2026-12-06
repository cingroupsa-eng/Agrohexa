import { NextResponse } from "next/server";
import { site } from "@/content/site";
import { validateContact, type ContactData } from "@/lib/contact";

export const runtime = "nodejs";

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/**
 * Recibe el formulario de contacto.
 * - Con RESEND_API_KEY configurada: envía un correo con Resend y responde { sent: true }.
 * - Sin clave: responde { sent: false } y el navegador abre WhatsApp con el mensaje armado.
 */
export async function POST(req: Request) {
  let body: ContactData;
  try {
    body = (await req.json()) as ContactData;
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const data: ContactData = {
    nombre: String(body.nombre ?? ""),
    telefono: String(body.telefono ?? ""),
    servicio: String(body.servicio ?? ""),
    hectareas: String(body.hectareas ?? ""),
    mensaje: String(body.mensaje ?? ""),
    empresa: String(body.empresa ?? ""),
  };

  // Bot que completó el campo trampa: respondemos OK sin hacer nada.
  if (data.empresa) return NextResponse.json({ ok: true, sent: true });

  const errors = validateContact(data);
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 422 });

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return NextResponse.json({ ok: true, sent: false });

  const rows = [
    ["Nombre", data.nombre],
    ["Teléfono", data.telefono],
    ["Servicio", data.servicio],
    ["Hectáreas", data.hectareas || "—"],
    ["Mensaje", data.mensaje || "—"],
  ];
  const html = `<h2>Nueva consulta desde el sitio web</h2><table cellpadding="6">${rows
    .map(([k, v]) => `<tr><td><strong>${esc(k)}</strong></td><td>${esc(v).replace(/\n/g, "<br>")}</td></tr>`)
    .join("")}</table>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || `${site.name} <onboarding@resend.dev>`,
        to: [process.env.CONTACT_TO_EMAIL || site.email],
        subject: `Consulta web: ${data.servicio} — ${data.nombre}`,
        html,
        text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
      }),
    });
    if (!res.ok) throw new Error(`Resend ${res.status}`);
    return NextResponse.json({ ok: true, sent: true });
  } catch (err) {
    console.error("[contacto] Error al enviar con Resend:", err);
    // Si falla el correo, el navegador ofrece WhatsApp como alternativa.
    return NextResponse.json({ ok: true, sent: false });
  }
}
