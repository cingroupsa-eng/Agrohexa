"use client";

import { AnimatePresence, m as motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { nav, site, ui, waMessages } from "@/content/site";
import { useLenis } from "@/components/layout/SmoothScroll";
import LogoMark from "@/components/ui/LogoMark";
import WhatsAppLink from "@/components/ui/WhatsAppLink";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import MagneticButton from "@/components/ui/MagneticButton";

const SOLID_AFTER = 40; // px de scroll para pasar a fondo sólido
const HIDE_AFTER = 400; // px de scroll a partir de los cuales se esconde al bajar

/**
 * Header: transparente sobre el hero, sólido con blur al bajar.
 * Se esconde al bajar y reaparece al subir. En celular abre un menú a pantalla completa.
 */
export default function Header() {
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const lenis = useLenis();
  const lastY = useRef(0);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const delta = y - lastY.current;
      setSolid(y > SOLID_AFTER);
      if (Math.abs(delta) > 6) {
        setHidden(delta > 0 && y > HIDE_AFTER);
        lastY.current = y;
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Bloquea el scroll del fondo con el menú abierto + cierre con Escape.
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    lenis?.stop();
    html.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      html.style.overflow = "";
      lenis?.start();
    };
  }, [open, lenis]);

  const closeMenu = useCallback(() => {
    // Liberamos el scroll de inmediato para que el ancla pueda desplazarse.
    document.documentElement.style.overflow = "";
    lenis?.start();
    setOpen(false);
  }, [lenis]);

  const closeAndFocus = useCallback(() => {
    setOpen(false);
    toggleRef.current?.focus();
  }, []);

  const isHidden = hidden && !open;

  return (
    <>
      <header
        className={[
          "fixed inset-x-0 top-0 z-50 text-crema transition-[transform,background-color,border-color] duration-500 ease-expo",
          isHidden ? "-translate-y-full" : "translate-y-0",
          solid && !open
            ? "border-b border-[var(--linea-oscura)] bg-verde-noche/85 backdrop-blur-md"
            : "border-b border-transparent bg-transparent",
        ].join(" ")}
      >
        <div className="container-x flex h-[var(--header-h)] items-center justify-between gap-6">
          <a href="/#inicio" className="flex items-center gap-3" aria-label={`${site.name}, inicio`}>
            <LogoMark className="h-9 w-9 text-verde-hexa" title="" />
            <span className="font-display text-xl font-black lowercase leading-none tracking-[-0.02em]">{site.name}</span>
          </a>

          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="link-underline text-[0.95rem] font-medium">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <MagneticButton strength={0.25} className="hidden sm:inline-block">
              <WhatsAppLink
                message={waMessages.header}
                source="header"
                className="btn min-h-11 bg-verde-hexa px-5 py-3 text-verde-noche hover:bg-crema"
              >
                <WhatsAppIcon className="h-4 w-4" />
                {ui.whatsappButton}
              </WhatsAppLink>
            </MagneticButton>
            <button
              ref={toggleRef}
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--linea-oscura)] lg:hidden"
              aria-expanded={open}
              aria-controls="menu-movil"
              aria-label={open ? ui.cerrar : ui.menu}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <MobileMenu onNavigate={closeMenu} onClose={closeAndFocus} />
        )}
      </AnimatePresence>
    </>
  );
}

const listVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
};
const itemVariants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const } },
};

function MobileMenu({ onNavigate, onClose }: { onNavigate: () => void; onClose: () => void }) {
  const firstLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    firstLink.current?.focus({ preventScroll: true });
  }, []);

  return (
    <motion.div
      id="menu-movil"
      role="dialog"
      aria-modal="true"
      aria-label="Menú"
      className="fixed inset-0 z-40 flex flex-col bg-verde-noche pt-[var(--header-h)] text-crema lg:hidden"
      initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
      animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
      exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
      transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
      }}
    >
      <nav aria-label="Menú móvil" className="container-x flex flex-1 flex-col justify-center">
        <motion.ul variants={listVariants} initial="hidden" animate="show" className="space-y-2">
          {nav.map((item, i) => (
            <li key={item.href} className="mask-line">
              <motion.a
                ref={i === 0 ? firstLink : undefined}
                variants={itemVariants}
                href={item.href}
                onClick={onNavigate}
                className="display flex items-baseline gap-4 py-1 text-[11vw] sm:text-7xl"
              >
                <span className="font-sans text-sm font-semibold tracking-normal text-dorado">
                  0{i + 1}
                </span>
                {item.label}
              </motion.a>
            </li>
          ))}
        </motion.ul>
      </nav>
      <motion.div
        className="container-x pb-[max(2rem,env(safe-area-inset-bottom))]"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0, transition: { delay: 0.5, duration: 0.5 } }}
      >
        <WhatsAppLink
          message={waMessages.header}
          source="menu-movil"
          onClick={onNavigate}
          className="btn w-full bg-verde-hexa text-verde-noche"
        >
          <WhatsAppIcon className="h-5 w-5" />
          {ui.whatsappButton}
        </WhatsAppLink>
        <p className="mt-6 flex justify-between text-sm text-crema/75">
          <a href={site.instagram.url} target="_blank" rel="noopener noreferrer">
            {site.instagram.handle}
          </a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      </motion.div>
    </motion.div>
  );
}
