import Hero from "@/components/sections/Hero";
import Nosotros from "@/components/sections/Nosotros";
import Marquee from "@/components/sections/Marquee";
import ProcesoScroll from "@/components/sections/ProcesoScroll";
import Servicios from "@/components/sections/Servicios";
import Maquinaria from "@/components/sections/Maquinaria";
import Galeria from "@/components/sections/Galeria";
import Testimonios from "@/components/sections/Testimonios";
import FAQ from "@/components/sections/FAQ";
import Contacto from "@/components/sections/Contacto";
import { hero } from "@/content/site";
import JsonLd from "@/components/seo/JsonLd";
import { faqSchema } from "@/lib/seo";
import { assetExists } from "@/lib/assets.server";
import { getGaleria, getMaquinas, getServicios } from "@/lib/catalog.server";

export default function Home() {
  return (
    <main id="contenido">
      <JsonLd data={faqSchema()} />
      <Hero hasVideo={assetExists(hero.video)} hasPoster={assetExists(hero.poster)} />
      <Nosotros />
      <Marquee />
      <ProcesoScroll />
      <Servicios servicios={getServicios()} />
      <Maquinaria maquinas={getMaquinas()} />
      <Galeria fotos={getGaleria()} />
      <Testimonios />
      <FAQ />
      <Contacto />
    </main>
  );
}
