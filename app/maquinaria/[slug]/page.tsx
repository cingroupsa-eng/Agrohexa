import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { maquinariaIntro, maquinas, site, ui, waMessages } from "@/content/site";
import { getMaquina, getMaquinas } from "@/lib/catalog.server";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import MachineGallery from "@/components/ui/MachineGallery";
import SpecList from "@/components/ui/SpecList";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/seo";
import WhatsAppLink from "@/components/ui/WhatsAppLink";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return maquinas.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const m = maquinas.find((x) => x.slug === slug);
  if (!m) return {};
  const title = `Alquiler de ${m.tipo.toLowerCase()} ${m.modelo} en Paraguay | ${site.name}`;
  const description = `${m.tipo} ${m.modelo} disponible para alquiler. Ficha técnica y cotización por WhatsApp con ${site.name}.`;
  return {
    title,
    description,
    alternates: { canonical: `/maquinaria/${m.slug}` },
    openGraph: { title, description, url: `/maquinaria/${m.slug}`, siteName: site.name },
  };
}

export default async function MaquinaPage({ params }: Params) {
  const { slug } = await params;
  const m = getMaquina(slug);
  if (!m) notFound();
  const otras = getMaquinas().filter((x) => x.slug !== m.slug).slice(0, 3);

  return (
    <main id="contenido">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Inicio", path: "/" },
          { name: "Maquinaria", path: "/#maquinaria" },
          { name: `${m.tipo} ${m.modelo}`, path: `/maquinaria/${m.slug}` },
        ])}
      />
      <section className="bg-verde-noche pb-12 pt-[calc(var(--header-h)+3rem)] text-crema">
        <div className="container-x">
          <Breadcrumbs
            items={[{ label: "Inicio", href: "/" }, { label: "Maquinaria", href: "/#maquinaria" }, { label: m.modelo }]}
          />
          <p className="eyebrow mb-4 text-dorado">{m.tipo}</p>
          <h1 className="display text-[clamp(2.6rem,9vw,7rem)]">{m.modelo}</h1>
        </div>
      </section>

      <section className="section-y bg-crema text-verde-noche">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <MachineGallery maquina={m} priority />
          </div>
          <div className="lg:col-span-5">
            <p className="text-lg leading-relaxed text-verde-noche/85">{m.resumen}</p>
            <h2 className="eyebrow mb-3 mt-8 text-verde-campo">{maquinariaIntro.fichaTitle}</h2>
            <SpecList specs={m.specs} />
            <div className="mt-6 flex items-baseline justify-between gap-4">
              <span className="text-sm text-verde-noche/75">{maquinariaIntro.precioLabel}</span>
              <span className="display text-2xl">{m.precio}</span>
            </div>
            <WhatsAppLink
              message={waMessages.maquina(`${m.tipo.toLowerCase()} ${m.modelo}`)}
              source={`maquina-pagina:${m.slug}`}
              className="btn mt-8 w-full bg-whatsapp text-verde-noche hover:bg-verde-hexa"
            >
              <WhatsAppIcon className="h-5 w-5" />
              {ui.cotizar}
            </WhatsAppLink>
            <Link href="/#maquinaria" className="link-underline mt-6 inline-flex items-center gap-2 font-semibold">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Volver al catálogo
            </Link>
          </div>
        </div>
      </section>

      {otras.length > 0 && (
        <section className="bg-arena py-16 text-verde-noche lg:py-24" aria-labelledby="otras-maquinas">
          <div className="container-x">
            <h2 id="otras-maquinas" className="display mb-8 text-3xl lg:text-5xl">
              Otras máquinas
            </h2>
            <ul className="grid gap-4 sm:grid-cols-3">
              {otras.map((o) => (
                <li key={o.slug}>
                  <Link
                    href={`/maquinaria/${o.slug}`}
                    className="group flex items-center justify-between gap-4 rounded-[18px] border border-[var(--linea-clara)] bg-crema p-6 transition-colors hover:bg-verde-noche hover:text-crema"
                  >
                    <span>
                      <span className="eyebrow block text-[0.7rem] opacity-80">{o.tipo}</span>
                      <span className="display mt-1 block text-xl">{o.modelo}</span>
                    </span>
                    <ArrowUpRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </main>
  );
}
