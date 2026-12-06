"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import { useLenis } from "@/components/layout/SmoothScroll";
import LogoMark from "@/components/ui/LogoMark";

/**
 * Transición entre páginas: una cortina verde con el ícono del logo cubre la
 * pantalla, se cambia de ruta y la cortina sale hacia arriba.
 * Solo para links internos a otra ruta; las anclas de la misma página las
 * maneja SmoothScroll. Con movimiento reducido, la navegación es directa.
 */
export default function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const lenis = useLenis();
  const curtain = useRef<HTMLDivElement>(null);
  const covered = useRef(false);
  const busy = useRef(false);
  const safety = useRef<ReturnType<typeof setTimeout>>(undefined);

  // 1) Interceptamos el clic antes que next/link y cubrimos la pantalla.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return;
      if (url.pathname.startsWith("/api/") || prefersReducedMotion()) return;

      e.preventDefault();
      e.stopPropagation();
      if (busy.current) return;
      busy.current = true;

      const el = curtain.current!;
      gsap
        .timeline()
        .set(el, { yPercent: 100, autoAlpha: 1 })
        .set(el.querySelectorAll("[data-logo-stroke]"), { strokeDasharray: 1, strokeDashoffset: 1 })
        .to(el, { yPercent: 0, duration: 0.6, ease: "expo.inOut" })
        .to(el.querySelectorAll("[data-logo-stroke]"), { strokeDashoffset: 0, duration: 0.5, stagger: 0.06, ease: "power2.out" }, "-=0.25")
        .add(() => {
          covered.current = true;
          router.push(url.pathname + url.search + url.hash);
          // Por si la navegación no cambia la ruta: nunca dejamos la cortina puesta.
          safety.current = setTimeout(reveal, 4000);
        });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router]);

  function reveal() {
    clearTimeout(safety.current);
    if (!covered.current) return;
    covered.current = false;
    gsap.to(curtain.current, {
      yPercent: -100,
      duration: 0.7,
      ease: "expo.inOut",
      delay: 0.1,
      onComplete: () => {
        gsap.set(curtain.current, { autoAlpha: 0 });
        busy.current = false;
      },
    });
  }

  // 2) Cuando cambió la ruta: posicionamos el scroll y descubrimos.
  useEffect(() => {
    if (!covered.current) return;
    const timers: ReturnType<typeof setTimeout>[] = [];

    const place = () => {
      lenis?.resize();
      const id = decodeURIComponent(window.location.hash.slice(1));
      const target = id ? document.getElementById(id) : null;
      const y = target ? target.getBoundingClientRect().top + window.scrollY : 0;
      if (Math.abs(window.scrollY - y) < 2) return;
      if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
      window.scrollTo(0, y);
    };

    const raf = requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        place();
        reveal();
        // Next.js, Lenis y ScrollTrigger pueden reajustar el scroll en los
        // frames siguientes (restauración, refresco de pins): reubicamos.
        timers.push(setTimeout(place, 120), setTimeout(place, 400), setTimeout(place, 900));
      }),
    );
    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <div
      ref={curtain}
      aria-hidden="true"
      className="invisible fixed inset-0 z-[95] flex items-center justify-center bg-verde-noche text-verde-hexa"
    >
      <LogoMark className="h-16 w-16" strokeWidth={2.5} title="" />
    </div>
  );
}
