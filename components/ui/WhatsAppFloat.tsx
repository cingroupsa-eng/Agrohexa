"use client";

import { useEffect, useState } from "react";
import { ui, waMessages } from "@/content/site";
import WhatsAppLink from "@/components/ui/WhatsAppLink";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { whenIntroDone } from "@/lib/intro";

/**
 * Botón flotante de WhatsApp: siempre visible, pulso suave cada 6 segundos
 * y tooltip "¿Te ayudamos?" (al pasar el mouse/foco y una vez al entrar).
 */
export default function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);
  const [tip, setTip] = useState(false);
  // En la portada se muestra al pasar el hero, para no tapar sus botones.
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const update = () => {
      const hero = document.getElementById("inicio");
      setPastHero(!hero || window.scrollY > hero.offsetHeight * 0.6);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    let t1: ReturnType<typeof setTimeout>;
    let t2: ReturnType<typeof setTimeout>;
    const cancel = whenIntroDone(() => {
      setVisible(true);
      t1 = setTimeout(() => setTip(true), 4000);
      t2 = setTimeout(() => setTip(false), 8500);
    });
    return () => {
      cancel();
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <div
      className={[
        "fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-30 flex items-center gap-3 transition-[opacity,transform] duration-700 ease-expo lg:bottom-8 lg:right-8",
        visible && pastHero ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0",
      ].join(" ")}
    >
      <span
        role="tooltip"
        id="wa-float-tip"
        className={[
          "rounded-full bg-crema px-4 py-2 text-sm font-semibold text-verde-noche shadow-[0_6px_24px_-8px_rgb(15_42_24/0.35)] transition-[opacity,transform] duration-500 ease-expo",
          tip ? "translate-x-0 opacity-100" : "pointer-events-none translate-x-2 opacity-0",
        ].join(" ")}
      >
        {ui.whatsappTooltip}
      </span>
      <WhatsAppLink
        message={waMessages.float}
        source="flotante"
        aria-label={`${ui.whatsappButton}. ${ui.whatsappTooltip}`}
        aria-describedby="wa-float-tip"
        onMouseEnter={() => setTip(true)}
        onMouseLeave={() => setTip(false)}
        onFocus={() => setTip(true)}
        onBlur={() => setTip(false)}
        className="wa-pulse relative flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-verde-noche transition-transform duration-300 hover:scale-105 lg:h-16 lg:w-16"
      >
        <WhatsAppIcon className="h-7 w-7 lg:h-8 lg:w-8" />
      </WhatsAppLink>
    </div>
  );
}
