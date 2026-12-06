"use client";

import { Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { contacto, site, waMessages } from "@/content/site";
import { contactToWhatsApp, validateContact, type ContactData, type ContactErrors } from "@/lib/contact";
import { waLink } from "@/lib/whatsapp";
import { track, trackWhatsApp } from "@/lib/analytics";
import RevealText from "@/components/ui/RevealText";
import MagneticButton from "@/components/ui/MagneticButton";
import WhatsAppLink from "@/components/ui/WhatsAppLink";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { InstagramIcon } from "@/components/ui/SocialIcons";

type Status = "idle" | "sending" | "sent" | "fallback" | "error";

const EMPTY: ContactData = { nombre: "", telefono: "", servicio: "", hectareas: "", mensaje: "", empresa: "" };

export default function Contacto() {
  return (
    <section id="contacto" aria-labelledby="contacto-title" className="section-y bg-verde-noche text-crema">
      <div className="container-x">
        <p className="eyebrow mb-6 flex items-center gap-3 text-dorado">
          <span className="h-2 w-2 rotate-45 bg-verde-hexa" aria-hidden="true" />
          {contacto.eyebrow}
        </p>
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <RevealText
            id="contacto-title"
            by="chars"
            className="display max-w-[11ch] text-[clamp(2.8rem,11vw,10rem)]"
          >
            {contacto.title}
          </RevealText>
          <MagneticButton strength={0.4} className="inline-block self-start lg:self-end">
            <WhatsAppLink
              message={waMessages.contacto}
              source="contacto-magnetico"
              className="flex h-40 w-40 flex-col items-center justify-center gap-2 rounded-full bg-whatsapp p-6 text-center text-sm font-semibold leading-tight text-verde-noche transition-colors hover:bg-verde-hexa lg:h-52 lg:w-52 lg:text-base"
            >
              <WhatsAppIcon className="h-8 w-8 lg:h-10 lg:w-10" />
              {contacto.whatsappCta}
            </WhatsAppLink>
          </MagneticButton>
        </div>
        <p className="mt-8 max-w-xl text-lg text-crema/85">{contacto.body}</p>

        <div className="mt-14 grid gap-6 lg:mt-20 lg:grid-cols-12 lg:gap-8">
          <ContactForm />
          <div className="flex flex-col gap-6 lg:col-span-5">
            <ContactInfo />
            <Mapa />
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactForm() {
  const [data, setData] = useState<ContactData>(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [waHref, setWaHref] = useState("");
  const f = contacto.form;

  const set = (k: keyof ContactData) => (e: { target: { value: string } }) => {
    setData((d) => ({ ...d, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errs = validateContact(data);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      document.getElementById(`cf-${first}`)?.focus();
      return;
    }
    setStatus("sending");
    const href = waLink(contactToWhatsApp(data));
    try {
      const res = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json()) as { ok: boolean; sent?: boolean; errors?: ContactErrors };
      if (!json.ok) {
        if (json.errors) setErrors(json.errors);
        setStatus("error");
        return;
      }
      track("form_submit", { servicio: data.servicio, via: json.sent ? "email" : "whatsapp" });
      if (json.sent) {
        setStatus("sent");
        setData(EMPTY);
      } else {
        // Sin correo configurado: abrimos WhatsApp con el mensaje armado.
        setWaHref(href);
        setStatus("fallback");
        trackWhatsApp("formulario");
        window.open(href, "_blank", "noopener,noreferrer");
      }
    } catch {
      setWaHref(href);
      setStatus("error");
    }
  };

  const field = "mt-2 w-full rounded-2xl border bg-crema px-4 py-3.5 text-base text-verde-noche outline-none transition-colors placeholder:text-verde-noche/50 focus-visible:border-verde-noche focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-verde-hexa";
  const border = (k: keyof ContactData) => (errors[k] ? "border-[#B3261E]" : "border-[var(--linea-clara)]");
  const err = (k: keyof ContactData) =>
    errors[k] ? (
      <p id={`cf-${k}-error`} className="mt-1.5 text-sm font-medium text-[#B3261E]">
        {errors[k]}
      </p>
    ) : null;
  const aria = (k: keyof ContactData) => ({
    id: `cf-${k}`,
    name: k,
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `cf-${k}-error` : undefined,
  });

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className="relative rounded-[20px] bg-crema p-6 text-verde-noche sm:p-8 lg:col-span-7 lg:p-10"
      aria-labelledby="form-title"
    >
      <h3 id="form-title" className="display mb-8 text-3xl">
        {f.title}
      </h3>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-nombre" className="text-sm font-semibold">
            {f.fields.nombre} <span aria-hidden="true">*</span>
          </label>
          <input {...aria("nombre")} type="text" autoComplete="name" required value={data.nombre} onChange={set("nombre")} className={`${field} ${border("nombre")}`} />
          {err("nombre")}
        </div>
        <div>
          <label htmlFor="cf-telefono" className="text-sm font-semibold">
            {f.fields.telefono} <span aria-hidden="true">*</span>
          </label>
          <input {...aria("telefono")} type="tel" inputMode="tel" autoComplete="tel" required placeholder="0981 123 456" value={data.telefono} onChange={set("telefono")} className={`${field} ${border("telefono")}`} />
          {err("telefono")}
        </div>
        <div>
          <label htmlFor="cf-servicio" className="text-sm font-semibold">
            {f.fields.servicio} <span aria-hidden="true">*</span>
          </label>
          <select {...aria("servicio")} required value={data.servicio} onChange={set("servicio")} className={`${field} ${border("servicio")} appearance-none bg-[length:1rem] bg-[right_1rem_center] bg-no-repeat`} style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%230F2A18' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")" }}>
            <option value="" disabled>
              Elegí una opción
            </option>
            {f.servicioOptions.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
          {err("servicio")}
        </div>
        <div>
          <label htmlFor="cf-hectareas" className="text-sm font-semibold">
            {f.fields.hectareas}
          </label>
          <input {...aria("hectareas")} type="text" inputMode="decimal" placeholder="Ej: 150" value={data.hectareas} onChange={set("hectareas")} className={`${field} ${border("hectareas")}`} />
          {err("hectareas")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="cf-mensaje" className="text-sm font-semibold">
            {f.fields.mensaje}
          </label>
          <textarea {...aria("mensaje")} rows={4} value={data.mensaje} onChange={set("mensaje")} className={`${field} ${border("mensaje")} resize-y`} placeholder="Contanos el tipo de trabajo y la ubicación del lote." />
          {err("mensaje")}
        </div>
        {/* Campo trampa anti-spam, oculto para personas. */}
        <div className="absolute -left-[9999px]" aria-hidden="true">
          <label htmlFor="cf-empresa">Empresa</label>
          <input id="cf-empresa" name="empresa" tabIndex={-1} autoComplete="off" value={data.empresa} onChange={set("empresa")} />
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-verde-noche/75">* Campos obligatorios</p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="btn bg-verde-noche text-crema hover:bg-verde-hexa hover:text-verde-noche disabled:opacity-60"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          {status === "sending" ? f.sending : f.submit}
        </button>
      </div>

      <div aria-live="polite" className="empty:hidden">
        {status === "sent" && <p className="mt-6 rounded-2xl bg-verde-hexa/25 p-4 font-medium">{f.success}</p>}
        {(status === "fallback" || status === "error") && (
          <div className="mt-6 rounded-2xl bg-arena p-4">
            <p className="font-medium">{status === "fallback" ? f.fallback : f.error}</p>
            {waHref && (
              <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn mt-3 bg-whatsapp text-verde-noche">
                <WhatsAppIcon className="h-4 w-4" />
                Abrir WhatsApp
              </a>
            )}
          </div>
        )}
      </div>
    </form>
  );
}

function ContactInfo() {
  const items = [
    { icon: Phone, label: "Teléfono", value: site.phone, href: site.phone.startsWith("[") ? undefined : `tel:${site.phone.replace(/\s/g, "")}` },
    { icon: Mail, label: "Correo", value: site.email, href: `mailto:${site.email}` },
    { icon: MapPin, label: "Dirección", value: site.address.full },
    { icon: Clock, label: "Horario", value: site.hours },
  ];
  return (
    <div className="rounded-[20px] bg-verde-campo p-6 sm:p-8">
      <ul className="space-y-5">
        {items.map(({ icon: Icon, label, value, href }) => (
          <li key={label} className="flex gap-4">
            <Icon className="mt-0.5 h-5 w-5 shrink-0 text-verde-hexa" aria-hidden="true" />
            <div>
              <p className="text-sm text-crema/75">{label}</p>
              {href ? (
                <a href={href} className="link-underline font-semibold">
                  {value}
                </a>
              ) : (
                <p className="font-semibold">{value}</p>
              )}
            </div>
          </li>
        ))}
      </ul>
      <a
        href={site.instagram.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex items-center gap-2 font-semibold link-underline"
      >
        <InstagramIcon className="h-4 w-4" />
        {site.instagram.handle}
      </a>
    </div>
  );
}

function Mapa() {
  const hasMap = site.mapEmbedUrl.startsWith("http");
  if (hasMap) {
    return (
      <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] lg:flex-1">
        <iframe
          src={site.mapEmbedUrl}
          title={`Ubicación de ${site.name} en Google Maps`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 h-full w-full border-0"
          allowFullScreen
        />
      </div>
    );
  }
  return (
    <div className="flex aspect-[4/3] flex-col items-center justify-center gap-3 rounded-[20px] border border-dashed border-[var(--linea-oscura)] p-6 text-center lg:flex-1">
      <MapPin className="h-8 w-8 text-verde-hexa" aria-hidden="true" />
      <p className="font-semibold">{site.address.full}</p>
      <p className="text-sm text-crema/75">{site.mapEmbedUrl}</p>
    </div>
  );
}
