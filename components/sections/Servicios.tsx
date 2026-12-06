"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { serviciosIntro } from "@/content/site";
import type { ServicioConFoto } from "@/lib/catalog.server";
import { gsap, MQ, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { afterIdle } from "@/lib/idle";
import Media from "@/components/ui/Media";
import ServiceArt from "@/components/illustrations/ServiceArt";

/**
 * Servicios: en escritorio, lista horizontal con scroll lateral pineado.
 * En celular (y con movimiento reducido), tarjetas apiladas que entran escalonadas.
 */
export default function Servicios({ servicios }: { servicios: ServicioConFoto[] }) {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Se prepara cuando el navegador está libre (ver lib/idle.ts).
      const mm = gsap.matchMedia(root.current!);
      const cancelIdle = afterIdle(() => {

        mm.add(MQ.desktop, () => {
          const el = root.current!;
          const tr = track.current!;
          const distance = () => Math.max(0, tr.scrollWidth - window.innerWidth);

          const scrollTween = gsap.to(tr, {
            x: () => -distance(),
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top top",
              end: () => `+=${distance()}`,
              pin: true,
              scrub: 1,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          // Parallax de la imagen dentro de cada tarjeta mientras se desplaza.
          gsap.utils.toArray<HTMLElement>("[data-serv-parallax]", el).forEach((img) => {
            gsap.fromTo(
              img,
              { xPercent: -7 },
              {
                xPercent: 7,
                ease: "none",
                scrollTrigger: {
                  trigger: img.closest("[data-serv-card]"),
                  containerAnimation: scrollTween,
                  start: "left right",
                  end: "right left",
                  scrub: true,
                },
              },
            );
          });
        });

        mm.add(MQ.mobile, () => {
          ScrollTrigger.batch("[data-serv-card]", {
            start: "top 88%",
            once: true,
            onEnter: (batch) =>
              gsap.fromTo(
                batch,
                { autoAlpha: 0, y: 60 },
                { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.12, ease: "power3.out", overwrite: true },
              ),
          });
        });

      });
      return () => {
        cancelIdle();
        mm.revert();
      };
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="servicios"
      aria-labelledby="servicios-title"
      className="serv-section relative overflow-hidden bg-verde-noche text-crema"
    >
      <div ref={track} className="serv-track container-x section-y gap-6 lg:gap-8">
        <header className="serv-intro flex flex-col justify-center">
          <p className="eyebrow mb-6 flex items-center gap-3 text-dorado">
            <span className="h-2 w-2 rotate-45 bg-verde-hexa" aria-hidden="true" />
            {serviciosIntro.eyebrow}
          </p>
          <h2 id="servicios-title" className="serv-title display text-[clamp(2.6rem,7vw,6rem)]">
            {serviciosIntro.title}
          </h2>
          <p className="mt-6 max-w-md text-lg text-crema/85">{serviciosIntro.body}</p>
          <p className="serv-hint mt-10 hidden items-center gap-3 text-sm font-semibold text-crema/80">
            {serviciosIntro.hint}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </p>
        </header>

        <ul className="contents">
          {servicios.map((s, i) => (
            <li key={s.slug} data-serv-card className="serv-card">
              <Link
                href={`/servicios/${s.slug}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-[20px] bg-verde-campo"
              >
                <div className="serv-media relative aspect-[4/5] overflow-hidden">
                  <div className="absolute inset-0 transition-transform duration-[1.2s] ease-expo group-hover:scale-[1.06]">
                    <div data-serv-parallax className="absolute inset-y-0 -left-[10%] w-[120%]">
                      <Media
                        src={s.image}
                        alt={s.imageAlt}
                        available={s.imageAvailable}
                        fallback={<ServiceArt slug={s.slug} />}
                        sizes="(min-width: 1024px) 32vw, (min-width: 640px) 50vw, 100vw"
                      />
                    </div>
                  </div>
                  <span className="absolute left-5 top-5 rounded-full bg-verde-noche/85 px-3 py-1 text-sm font-semibold tabular-nums text-crema">
                    0{i + 1}
                  </span>
                  <span
                    className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full bg-dorado text-verde-noche transition-all duration-500 ease-expo lg:translate-y-2 lg:scale-75 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:scale-100 lg:group-hover:opacity-100 lg:group-focus-visible:opacity-100"
                    aria-hidden="true"
                  >
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </div>
                <div className="p-6 lg:p-7">
                  <h3 className="display text-3xl lg:text-4xl">{s.title}</h3>
                  <p className="mt-2 text-crema/85">{s.short}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
