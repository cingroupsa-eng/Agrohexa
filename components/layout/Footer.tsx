import Link from "next/link";
import { nav, servicios, site, ui, waMessages } from "@/content/site";
import LogoMark from "@/components/ui/LogoMark";
import Tagline from "@/components/ui/Tagline";
import Year from "@/components/ui/Year";
import WhatsAppLink from "@/components/ui/WhatsAppLink";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { FacebookIcon, InstagramIcon } from "@/components/ui/SocialIcons";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--linea-oscura)] bg-verde-noche pb-28 pt-16 text-crema lg:pb-32 lg:pt-24">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3" aria-label={`${site.name}, inicio`}>
              <LogoMark className="h-11 w-11 text-verde-hexa" title="" />
              <span className="font-display text-3xl font-black lowercase tracking-[-0.02em]">{site.name}</span>
            </Link>
            <p className="mt-6 max-w-sm text-2xl leading-snug text-crema/90">
              <Tagline />
            </p>
            <div className="mt-8 flex gap-3">
              <a
                href={site.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram ${site.instagram.handle}`}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--linea-oscura)] transition-colors hover:bg-crema hover:text-verde-noche"
              >
                <InstagramIcon className="h-5 w-5" />
              </a>
              {site.facebook && (
                <a
                  href={site.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--linea-oscura)] transition-colors hover:bg-crema hover:text-verde-noche"
                >
                  <FacebookIcon className="h-5 w-5" />
                </a>
              )}
              <WhatsAppLink
                message={waMessages.general}
                source="footer"
                aria-label={ui.whatsappButton}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--linea-oscura)] transition-colors hover:bg-whatsapp hover:text-verde-noche"
              >
                <WhatsAppIcon className="h-5 w-5" />
              </WhatsAppLink>
            </div>
          </div>

          <nav aria-label="Secciones" className="lg:col-span-2">
            <p className="eyebrow mb-5 text-dorado">Sitio</p>
            <ul className="space-y-3">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="link-underline text-crema/85 hover:text-crema">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Servicios" className="lg:col-span-2">
            <p className="eyebrow mb-5 text-dorado">Servicios</p>
            <ul className="space-y-3">
              {servicios.map((s) => (
                <li key={s.slug}>
                  <Link href={`/servicios/${s.slug}`} className="link-underline text-crema/85 hover:text-crema">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="eyebrow mb-5 text-dorado">Contacto</p>
            <ul className="space-y-3 text-crema/85">
              <li>
                <a href={`mailto:${site.email}`} className="link-underline hover:text-crema">
                  {site.email}
                </a>
              </li>
              <li>{site.phone}</li>
              <li>{site.address.full}</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-[var(--linea-oscura)] pt-8 text-sm text-crema/75 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <Year /> {site.legalName}. {ui.derechos}
          </p>
          <Link href="/privacidad" className="link-underline hover:text-crema">
            {ui.privacidad}
          </Link>
        </div>
      </div>
    </footer>
  );
}
