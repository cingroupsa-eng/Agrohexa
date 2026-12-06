import type { Metadata } from "next";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `Política de privacidad | ${site.name}`,
  description: `Cómo ${site.name} trata los datos que nos enviás a través del sitio web.`,
  alternates: { canonical: "/privacidad" },
};

/**
 * Texto base. [Revisar con un asesor legal antes de publicar.]
 */
export default function Privacidad() {
  return (
    <main id="contenido">
      <section className="bg-verde-noche pb-14 pt-[calc(var(--header-h)+3rem)] text-crema">
        <div className="container-x">
          <p className="eyebrow mb-4 text-dorado">Legal</p>
          <h1 className="display text-[clamp(2.6rem,9vw,7rem)]">Política de privacidad</h1>
        </div>
      </section>
      <section className="section-y bg-crema text-verde-noche">
        <div className="container-x max-w-3xl space-y-8 text-lg leading-relaxed text-verde-noche/85 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-black [&_h2]:text-verde-noche">
          <p className="rounded-2xl bg-arena p-4 text-base">[Revisar este texto con un asesor legal antes de publicar.]</p>
          <div>
            <h2>Quién es responsable de tus datos</h2>
            <p className="mt-3">
              {site.legalName}, con domicilio en {site.address.full}, contacto {site.email}.
            </p>
          </div>
          <div>
            <h2>Qué datos recopilamos</h2>
            <p className="mt-3">
              Solo los datos que nos enviás voluntariamente por el formulario de contacto o por WhatsApp: nombre,
              teléfono, servicio de interés, hectáreas y el mensaje que escribas.
            </p>
          </div>
          <div>
            <h2>Para qué los usamos</h2>
            <p className="mt-3">
              Para responder tu consulta y prepararte un presupuesto. No vendemos ni cedemos tus datos a terceros.
            </p>
          </div>
          <div>
            <h2>Medición y cookies</h2>
            <p className="mt-3">
              El sitio puede usar Google Analytics y Meta Pixel para medir visitas y mejorar nuestros anuncios.
              [Detallar las herramientas activas y cómo desactivarlas.]
            </p>
          </div>
          <div>
            <h2>Tus derechos</h2>
            <p className="mt-3">
              Podés pedirnos que consultemos, corrijamos o eliminemos tus datos escribiendo a {site.email}.
            </p>
          </div>
          <p className="text-base">Última actualización: [Fecha]</p>
        </div>
      </section>
    </main>
  );
}
