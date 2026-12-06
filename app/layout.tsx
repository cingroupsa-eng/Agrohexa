import type { Metadata, Viewport } from "next";
import { Archivo, Inter, Yellowtail } from "next/font/google";
import SmoothScroll from "@/components/layout/SmoothScroll";
import MotionProvider from "@/components/layout/MotionProvider";
import Preloader from "@/components/layout/Preloader";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/ui/WhatsAppFloat";
import Cursor from "@/components/ui/Cursor";
import ScrollProgress from "@/components/ui/ScrollProgress";
import PageTransition from "@/components/layout/PageTransition";
import Analytics from "@/components/layout/Analytics";
import JsonLd from "@/components/seo/JsonLd";
import { localBusinessSchema } from "@/lib/seo";
import { site } from "@/content/site";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["700", "900"],
  variable: "--font-archivo",
  display: "swap",
});

// Manuscrita de acento: solo para las palabras destacadas del lema (como en Instagram).
const script = Yellowtail({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-yellowtail",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const BOOT_SCRIPT = `(function(){var d=document.documentElement;d.classList.add("js");try{if(sessionStorage.getItem("ah-preloaded")||matchMedia("(prefers-reduced-motion: reduce)").matches)d.classList.add("ah-seen")}catch(e){d.classList.add("ah-seen")}})();`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Granos, ganadería, silvicultura y alquiler de maquinaria en Paraguay`,
    template: `%s`,
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    locale: "es_PY",
    siteName: site.name,
    title: site.name,
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#0F2A18",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-PY" className={`${archivo.variable} ${inter.variable} ${script.variable}`} suppressHydrationWarning>
      <head>
        {/* Marca JS activo y si el preloader ya se vio en esta sesión, antes del primer pintado. */}
        <script dangerouslySetInnerHTML={{ __html: BOOT_SCRIPT }} />
        <noscript>
          <style>{"[data-preloader]{display:none!important}"}</style>
        </noscript>
      </head>
      <body>
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-verde-hexa focus:px-5 focus:py-3 focus:font-semibold focus:text-verde-noche"
        >
          Saltar al contenido
        </a>
        <SmoothScroll>
          <MotionProvider>
            <Preloader />
            <ScrollProgress />
            <PageTransition />
            <Header />
            {children}
            <Footer />
            <WhatsAppFloat />
            <Cursor />
          </MotionProvider>
        </SmoothScroll>
        <Analytics />
        <JsonLd data={localBusinessSchema()} />
      </body>
    </html>
  );
}
