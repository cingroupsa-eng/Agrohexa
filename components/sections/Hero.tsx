"use client";

import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import { hero } from "@/content/site";
import { gsap, MQ, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { whenIntroDone } from "@/lib/intro";
import HeroField from "@/components/illustrations/HeroField";
import Tagline from "@/components/ui/Tagline";
import MagneticButton from "@/components/ui/MagneticButton";

type Props = {
  /** true si existe public/assets/hero.mp4 */
  hasVideo: boolean;
  /** true si existe public/assets/hero-poster.jpg */
  hasPoster: boolean;
};

export default function Hero({ hasVideo, hasPoster }: Props) {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;

      // Con movimiento reducido: video quieto (se ve el poster) y nada animado.
      if (prefersReducedMotion()) {
        video.current?.pause();
        return;
      }

      const title = el.querySelector<HTMLElement>("[data-hero-title]")!;
      const fades = el.querySelectorAll<HTMLElement>("[data-hero-fade]");

      // ---- Entrada: letras de abajo hacia arriba, después lema y botones ----
      // Las letras ya vienen separadas desde el servidor (ver HeroTitle): así no se
      // crean nodos nuevos al animar y el título cuenta como LCP desde el primer pintado.
      const chars = title.querySelectorAll<HTMLElement>("[data-hero-char]");
      const cancelIntro = whenIntroDone(() => {
        gsap.set(title, { autoAlpha: 1 });
        gsap
          .timeline()
          .from(chars, { yPercent: 110, duration: 1.1, stagger: 0.04, ease: "expo.out" })
          .fromTo(
            fades,
            { autoAlpha: 0, y: 24 },
            { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08, ease: "power3.out" },
            0.35,
          );
      });

      // ---- Scroll: el video se achica a tarjeta y el título hace parallax ----
      const mm = gsap.matchMedia();
      const media = el.querySelector("[data-hero-media]");
      const mediaInner = el.querySelector("[data-hero-media-inner]");
      const content = el.querySelector("[data-hero-content]");
      const hint = el.querySelector("[data-hero-hint]");

      mm.add(MQ.desktop, () => {
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: el, start: "top top", end: "+=75%", scrub: 1, pin: true },
          })
          .fromTo(
            media,
            { clipPath: "inset(0% 0% 0% 0% round 0px)" },
            { clipPath: "inset(12% 4% 14% 4% round 20px)" },
            0,
          )
          .fromTo(mediaInner, { scale: 1.12 }, { scale: 1 }, 0)
          .to(title, { yPercent: -35 }, 0)
          .to([content, hint], { autoAlpha: 0, y: -30, duration: 0.4 }, 0);
      });

      mm.add(MQ.mobile, () => {
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: 0.6 },
          })
          .fromTo(
            media,
            { clipPath: "inset(0% 0% 0% 0% round 0px)" },
            { clipPath: "inset(8% 4% 8% 4% round 18px)" },
            0,
          )
          // Baja más lento que el scroll: parallax.
          .to(title, { yPercent: 45 }, 0)
          .to([content, hint], { autoAlpha: 0, duration: 0.5 }, 0);
      });

      return () => {
        cancelIntro();
        mm.revert();
      };
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="inicio"
      aria-labelledby="hero-title"
      className="relative h-svh min-h-[620px] overflow-hidden bg-verde-noche text-crema"
    >
      <div data-hero-media className="absolute inset-0 overflow-hidden">
        <div data-hero-media-inner className="absolute inset-0 will-change-transform">
          <HeroField className="absolute inset-0 h-full w-full" />
          {hasVideo && (
            <video
              ref={video}
              className="absolute inset-0 h-full w-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster={hasPoster ? hero.poster : undefined}
              aria-hidden="true"
            >
              <source src={hero.video} type="video/mp4" />
            </video>
          )}
          {/* Velo para asegurar contraste del texto sobre cualquier foto/video. */}
          {hasVideo && <div className="absolute inset-0 bg-verde-noche/40" />}
          <div className="absolute inset-x-0 bottom-0 h-3/4 bg-linear-to-t from-verde-noche/90 via-verde-noche/30 to-transparent" />
        </div>
      </div>

      <div className="container-x relative z-10 flex h-full flex-col justify-end pb-[max(2rem,env(safe-area-inset-bottom))] pt-[calc(var(--header-h)+2rem)] lg:pb-12">
        <div className="mb-4 flex items-center justify-between lg:mb-2">
          <p data-hero-fade className="eyebrow text-dorado">
            {hero.eyebrow}
          </p>
          <ScrollHint className="lg:hidden" />
        </div>

        <h1
          id="hero-title"
          data-hero-title
          className="display -ml-[0.04em] text-[25.5vw] leading-[0.84] will-change-transform lg:whitespace-nowrap lg:text-[14.2vw]"
        >
          <span className="sr-only">Agro Hexa</span>
          <HeroWord word="Agro" /> <HeroWord word="Hexa" />
        </h1>

        <div
          data-hero-content
          className="mt-6 flex flex-col gap-6 lg:mt-8 lg:flex-row lg:items-end lg:justify-between"
        >
          <p data-hero-fade className="max-w-md text-xl leading-snug text-crema/90 lg:text-2xl">
            <Tagline />
          </p>
          <div data-hero-fade className="flex flex-col gap-3 sm:flex-row">
            <MagneticButton className="block sm:inline-block">
              <a href={hero.ctaPrimary.href} className="btn group w-full bg-dorado text-verde-noche hover:bg-crema">
                {hero.ctaPrimary.label}
                <ArrowRight className="h-4 w-4 transition-transform duration-500 ease-expo group-hover:translate-x-1" />
              </a>
            </MagneticButton>
            <MagneticButton className="block sm:inline-block">
              <a
                href={hero.ctaSecondary.href}
                className="btn w-full border border-crema/60 text-crema hover:border-crema hover:bg-crema hover:text-verde-noche"
              >
                {hero.ctaSecondary.label}
              </a>
            </MagneticButton>
          </div>
        </div>
      </div>

      <ScrollHint
        data-hero-hint
        className="absolute bottom-10 left-1/2 z-10 hidden -translate-x-1/2 lg:flex"
      />
    </section>
  );
}

function ScrollHint({ className = "", ...rest }: { className?: string; "data-hero-hint"?: boolean }) {
  return (
    <div className={`flex items-center gap-3 text-crema/80 ${className}`} aria-hidden="true" {...rest}>
      <span className="eyebrow text-[0.7rem]">{hero.scrollHint}</span>
      <span className="relative h-9 w-px overflow-hidden bg-crema/25">
        <span className="scroll-hint-line absolute inset-0 bg-verde-hexa" />
      </span>
    </div>
  );
}

/** Palabra del título con cada letra dentro de su propia máscara. */
function HeroWord({ word }: { word: string }) {
  return (
    <span className="block lg:inline" aria-hidden="true">
      {word.split("").map((ch, i) => (
        <span key={i} className="inline-block overflow-clip pb-[0.04em] align-top">
          <span data-hero-char className="inline-block will-change-transform">
            {ch}
          </span>
        </span>
      ))}
    </span>
  );
}
