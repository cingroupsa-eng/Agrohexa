import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { servicios, site, ui, waMessages } from "@/content/site";
import { getServicio, getServicios } from "@/lib/catalog.server";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Media from "@/components/ui/Media";
import ImageReveal from "@/components/ui/ImageReveal";
import RevealText from "@/components/ui/RevealText";
import ServiceArt from "@/components/illustrations/ServiceArt";
import WhatsAppLink from "@/components/ui/WhatsAppLink";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, serviceSchema } from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return servicios.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const s = servicios.find((x) => x.slug === slug);
  if (!s) return {};
  return {
    title: s.seoTitle,
    description: s.seoDescription,
    alternates: { canonical: `/servicios/${s.slug}` },
    openGraph: { title: s.seoTitle, description: s.seoDescription, url: `/servicios/${s.slug}`, siteName: site.name },
  };
}

export default async function ServicioPage({ params }: Params) {
  const { slug } = await params;
  const s = getServicio(slug);
  if (!s) notFound();
  const otros = getServicios().filter((x) => x.slug !== s.slug);
  const index = servicios.findIndex((x) => x.slug === s.slug) + 1;

  return (
    <main id="contenido">
      <JsonLd data={serviceSchema(s)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Inicio", path: "/" },
          { name: "Servicios", path: "/#servicios" },
          { name: s.title, path: `/servicios/${s.slug}` },
        ])}
      />
      <section className="bg-verde-noche pb-14 pt-[calc(var(--header-h)+3rem)] text-crema lg:pb-20">
        <div className="container-x">
          <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Servicios", href: "/#servicios" }, { label: s.title }]} />
          <p className="eyebrow mb-5 text-dorado">Servicio 0{index}</p>
          <RevealText as="h1" by="chars" start="top 95%" className="display text-[clamp(2.4rem,10vw,11rem)]">
            {s.title}
          </RevealText>
          <p className="mt-6 max-w-xl text-xl text-crema/85">{s.short}</p>
        </div>
      </section>

      <section className="bg-verde-noche pb-6 text-crema">
        <div className="container-x">
          <ImageReveal start="top 95%" className="relative aspect-[4/5] overflow-hidden rounded-[20px] sm:aspect-[16/9]">
            <Media
              src={s.image}
              alt={s.imageAlt}
              available={s.imageAvailable}
              fallback={<ServiceArt slug={s.slug} />}
              sizes="100vw"
              priority
            />
          </ImageReveal>
        </div>
      </section>

      <section className="section-y bg-crema text-verde-noche">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="space-y-6 text-lg leading-relaxed text-verde-noche/85 lg:col-span-7">
            {s.description.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <ul className="grid gap-3 pt-4 sm:grid-cols-2">
              {s.bullets.map((b) => (
                <li key={b} className="flex items-center gap-3 rounded-2xl bg-arena px-5 py-4 font-semibold text-verde-noche">
                  <span className="h-2 w-2 shrink-0 rotate-45 bg-verde-hexa" aria-hidden="true" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <aside className="lg:col-span-5">
            <div className="rounded-[20px] bg-verde-noche p-8 text-crema lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
              <p className="display text-3xl">¿Te interesa {s.title.toLowerCase()}?</p>
              <p className="mt-3 text-crema/85">
                Escribinos por WhatsApp con el tipo de trabajo, las hectáreas y la ubicación del lote.
              </p>
              <WhatsAppLink
                message={waMessages.servicio(s.title.toLowerCase())}
                source={`servicio:${s.slug}`}
                className="btn mt-6 w-full bg-whatsapp text-verde-noche hover:bg-verde-hexa"
              >
                <WhatsAppIcon className="h-5 w-5" />
                {ui.whatsappButton}
              </WhatsAppLink>
              <Link
                href="/#maquinaria"
                className="btn mt-3 w-full border border-crema/40 hover:border-crema hover:bg-crema hover:text-verde-noche"
              >
                Ver maquinaria
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-arena py-16 text-verde-noche lg:py-24" aria-labelledby="otros-servicios">
        <div className="container-x">
          <h2 id="otros-servicios" className="display mb-8 text-3xl lg:text-5xl">
            Otros servicios
          </h2>
          <ul className="grid gap-4 sm:grid-cols-3">
            {otros.map((o) => (
              <li key={o.slug}>
                <Link
                  href={`/servicios/${o.slug}`}
                  className="group flex items-center justify-between gap-4 rounded-[18px] border border-[var(--linea-clara)] bg-crema p-6 transition-colors hover:bg-verde-noche hover:text-crema"
                >
                  <span className="display text-2xl">{o.title}</span>
                  <ArrowUpRight className="h-5 w-5 transition-transform duration-500 ease-expo group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
