"use client";

import { useEffect, useRef, useState } from "react";
import { proceso } from "@/content/site";
import { gsap, MQ, SplitText, useGSAP } from "@/lib/gsap";
import { afterIdle } from "@/lib/idle";
import { C } from "@/components/illustrations/palette";
import Planta from "@/components/illustrations/Planta";
import Cosechadora from "@/components/illustrations/Cosechadora";
import Camion from "@/components/illustrations/Camion";
import Ruta from "@/components/illustrations/Ruta";

/* ==========================================================================
   Geometría de la escena de escritorio (viewBox 1600 x 900)
   ========================================================================== */

const GROUND = 640;
const PLANTS_X = Array.from({ length: 12 }, (_, i) => 140 + i * 80);
const HARVESTER_X = 660; // posición final de la cosechadora
const HARVESTER_FRONT = 455; // largo de la cosechadora hasta el cabezal
const HARVESTER_FROM = -1180; // desplazamiento inicial (fuera de pantalla)
const TRUCK_X = 236; // posición final del camión (caja bajo el tubo)
const TRUCK_FROM = -900;

// Tiempos del timeline (1 unidad = 1 etapa, 6 en total).
const T = {
  harvestStart: 2.1,
  harvestEnd: 3.0,
};

/* ==========================================================================
   Componente
   ========================================================================== */

export default function ProcesoScroll() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  // La escena pineada solo se monta en escritorio con movimiento: en celular
  // no cargamos esos ~1.000 nodos SVG (menos trabajo al hidratar y al pintar).
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(MQ.desktop);
    const update = () => setDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useGSAP(
    () => {
      // Se prepara cuando el navegador está libre (ver lib/idle.ts).
      const mm = gsap.matchMedia(root.current!);
      const cancelIdle = afterIdle(() => {

        /* ----------------------- ESCRITORIO: escena pineada ---------------------- */
        mm.add(MQ.desktop, () => {
          if (!desktop) return;
          const el = root.current!;
          const q = gsap.utils.selector(el.querySelector("[data-desktop]"));

          const seeds = q("[data-seed]");
          const mounds = q("[data-mound]");
          const plants = q("[data-scene-plant]");
          const leaves = q("[data-scene-plant] [data-leaf]");
          const harvester = q("[data-harvester]")[0];
          const truck = q("[data-truck]")[0];
          const panels = q("[data-stage-panel]");
          const headline = q("[data-final-title]")[0];

          const split = SplitText.create(headline, { type: "words,chars", mask: "chars" });

          // ---- Estados iniciales ----
          gsap.set(seeds, { y: -820 });
          gsap.set(mounds, { scaleY: 0, transformOrigin: "50% 100%" });
          gsap.set(plants, { scale: 0, transformOrigin: "50% 100%" });
          gsap.set(leaves, { fill: C.brote });
          gsap.set(harvester, { x: HARVESTER_FROM });
          gsap.set(q("[data-hopper-grain]"), { scaleY: 0, transformOrigin: "50% 100%" });
          gsap.set(q("[data-auger]"), { scaleX: 0.22, transformOrigin: "100% 25%" });
          gsap.set(q("[data-stream]"), { scaleY: 0, autoAlpha: 1, transformOrigin: "50% 0%" });
          gsap.set(truck, { x: TRUCK_FROM });
          gsap.set(q("[data-truck-grain]"), { scaleY: 0, transformOrigin: "50% 100%" });
          gsap.set(q("[data-top-layer]"), { autoAlpha: 0 });
          gsap.set(q("[data-trail]"), { strokeDashoffset: 1 });
          gsap.set(q("[data-final]"), { autoAlpha: 0 });
          gsap.set(panels.slice(1), { autoAlpha: 0, y: 40 });

          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: el,
              start: "top top",
              end: "+=400%",
              scrub: 1,
              pin: true,
              anticipatePin: 1,
              onUpdate: (self) => {
                const idx = Math.min(5, Math.floor(self.progress * 6 + 0.0001));
                setActive((prev) => (prev === idx ? prev : idx));
              },
            },
          });

          // ---- Textos de cada etapa ----
          panels.forEach((panel, i) => {
            if (i > 0) tl.to(panel, { autoAlpha: 1, y: 0, duration: 0.15, ease: "power2.out" }, i + 0.02);
            if (i < panels.length - 1)
              tl.to(panel, { autoAlpha: 0, y: -40, duration: 0.15, ease: "power2.in" }, i + 0.85);
          });

          // ---- 01 Siembra ----
          tl.to(seeds, { y: 0, duration: 0.3, ease: "power2.in", stagger: 0.035 }, 0.08)
            .to(seeds, { y: 14, duration: 0.15, ease: "power1.inOut", stagger: 0.02 }, 0.62)
            .to(mounds, { scaleY: 1, duration: 0.12, ease: "back.out(2)", stagger: 0.02 }, 0.7);

          // ---- 02 Crecimiento ----
          tl.to(mounds, { scaleY: 0, duration: 0.1 }, 1.05)
            .to(plants, { scale: 1, duration: 0.55, ease: "power2.out", stagger: 0.025 }, 1.05)
            .to(leaves, { fill: C.hexa, duration: 0.4 }, 1.35);

          // ---- 03 Cosecha ----
          // Las plantas maduran (dorado) en una ola de izquierda a derecha…
          tl.to(leaves, { fill: C.dorado, duration: 0.25, stagger: { amount: 0.25 } }, 2.0);
          // …y la cosechadora entra desde la izquierda.
          tl.to(harvester, { x: 0, duration: T.harvestEnd - T.harvestStart }, T.harvestStart)
            .to(q("[data-harvester] [data-wheel]"), { rotation: 1080, transformOrigin: "50% 50%", duration: T.harvestEnd - T.harvestStart }, T.harvestStart)
            .to(q("[data-reel]"), { rotation: 900, transformOrigin: "50% 50%", duration: 1.6 }, T.harvestStart)
            .to(q("[data-hopper-grain]"), { scaleY: 1, duration: 0.8 }, T.harvestStart + 0.1);

          // Cada planta desaparece justo cuando el cabezal pasa por encima.
          const travel = -HARVESTER_FROM;
          plants.forEach((plant, i) => {
            const px = PLANTS_X[i];
            const startFront = HARVESTER_X + HARVESTER_FRONT + HARVESTER_FROM;
            const f = (px - startFront) / travel;
            const t = T.harvestStart + (T.harvestEnd - T.harvestStart) * f;
            tl.to(plant, { scaleY: 0, autoAlpha: 0, duration: 0.05, ease: "power1.in" }, t);
          });

          // ---- 04 Descarga ----
          tl.to(truck, { x: 0, duration: 0.4, ease: "power2.out" }, 3.02)
            .to(q("[data-truck-wheel]"), { rotation: 1440, transformOrigin: "50% 50%", duration: 0.4, ease: "power2.out" }, 3.02)
            .to(q("[data-auger]"), { scaleX: 1, duration: 0.2, ease: "power2.inOut" }, 3.35)
            .to(q("[data-stream]"), { scaleY: 1, duration: 0.06 }, 3.55)
            .to(q("[data-truck-grain]"), { scaleY: 1, duration: 0.32 }, 3.58)
            .to(q("[data-hopper-grain]"), { scaleY: 0.1, duration: 0.32 }, 3.58)
            .to(q("[data-stream]"), { scaleY: 0, transformOrigin: "50% 100%", duration: 0.05 }, 3.92)
            .to(q("[data-auger]"), { scaleX: 0.22, duration: 0.12 }, 3.97);

          // ---- 05 Ruta: la cámara gira a vista cenital ----
          tl.to(q("[data-side-layer]"), { rotateX: 70, yPercent: -8, autoAlpha: 0, duration: 0.35, ease: "power2.in", transformOrigin: "50% 100%" }, 4.02)
            .fromTo(
              q("[data-top-layer]"),
              { rotateX: -50, scale: 1.3, autoAlpha: 0, transformOrigin: "50% 0%" },
              { rotateX: 0, scale: 1, autoAlpha: 1, duration: 0.4, ease: "power2.out" },
              4.2,
            )
            .to(
              q("[data-truck-top]"),
              {
                duration: 0.95,
                ease: "power1.inOut",
                motionPath: {
                  path: q("[data-road]")[0] as unknown as SVGPathElement,
                  align: q("[data-road]")[0] as unknown as SVGPathElement,
                  alignOrigin: [0.5, 0.5],
                  autoRotate: true,
                },
              },
              4.45,
            )
            .to(q("[data-trail]"), { strokeDashoffset: 0, duration: 0.95, ease: "power1.inOut" }, 4.45);

          // ---- 06 Destino ----
          tl.fromTo(q("[data-pulse]"), { scale: 0.4, autoAlpha: 1, transformOrigin: "50% 50%" }, { scale: 1.4, autoAlpha: 0, duration: 0.3, ease: "power2.out" }, 5.4)
            .to(q("[data-final]"), { autoAlpha: 1, duration: 0.25 }, 5.5)
            .to(q("[data-ui-panel]"), { autoAlpha: 0, duration: 0.2 }, 5.5)
            .from(split.chars, { yPercent: 110, duration: 0.35, stagger: 0.012, ease: "expo.out" }, 5.58)
            .to({}, { duration: 0.01 }, 5.99);

          return () => split.revert();
        });

        /* ------------------- CELULAR: escenas apiladas, sin pin ------------------- */
        mm.add(MQ.mobile, () => {
          const scenes = gsap.utils.toArray<HTMLElement>("[data-stack-scene]", root.current);
          scenes.forEach((scene) => {
            const q = gsap.utils.selector(scene);
            const tl = gsap.timeline({
              scrollTrigger: { trigger: scene, start: "top 75%", once: true },
            });
            const kind = scene.dataset.stackScene;

            if (kind === "siembra") {
              tl.from(q("[data-seed]"), { y: -260, duration: 0.7, ease: "power2.in", stagger: 0.1 })
                .from(q("[data-seed]"), { y: -12, duration: 0.3 }, ">")
                .from(q("[data-mound]"), { scaleY: 0, transformOrigin: "50% 100%", duration: 0.4, ease: "back.out(2)", stagger: 0.06 }, "<");
            }
            if (kind === "crecimiento") {
              tl.from(q("[data-plant]"), { scale: 0, transformOrigin: "50% 100%", duration: 1.1, ease: "power2.out", stagger: 0.1 })
                .from(q("[data-leaf]"), { fill: C.brote, duration: 0.8 }, 0.4);
            }
            if (kind === "cosecha") {
              const plants = q("[data-mplant]");
              tl.from(q("[data-harvester]"), { x: -700, duration: 1.8, ease: "power1.out" })
                .from(q("[data-wheel]"), { rotation: -900, transformOrigin: "50% 50%", duration: 1.8, ease: "power1.out" }, 0)
                .from(q("[data-reel]"), { rotation: -720, transformOrigin: "50% 50%", duration: 1.8 }, 0)
                .from(q("[data-hopper-grain]"), { scaleY: 0, transformOrigin: "50% 100%", duration: 1.6 }, 0.2)
                .fromTo(plants, { autoAlpha: 1, scaleY: 1 }, { autoAlpha: 0, scaleY: 0, transformOrigin: "50% 100%", duration: 0.15, stagger: 0.22 }, 0.35);
            }
            if (kind === "descarga") {
              tl.from(q("[data-auger]"), { scaleX: 0.22, transformOrigin: "100% 25%", duration: 0.6, ease: "power2.inOut" })
                .fromTo(q("[data-stream]"), { autoAlpha: 1, scaleY: 0, transformOrigin: "50% 0%" }, { scaleY: 1, duration: 0.2 })
                .from(q("[data-truck-grain]"), { scaleY: 0, transformOrigin: "50% 100%", duration: 1.2, ease: "power1.inOut" })
                .fromTo(q("[data-hopper-grain]"), { scaleY: 1, transformOrigin: "50% 100%" }, { scaleY: 0.15, duration: 1.2, ease: "power1.inOut" }, "<")
                .to(q("[data-stream]"), { autoAlpha: 0, duration: 0.2 });
            }
            if (kind === "ruta") {
              const road = q("[data-road]")[0] as unknown as SVGPathElement;
              tl.fromTo(q("[data-trail]"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2.2, ease: "power1.inOut" })
                .to(
                  q("[data-truck-top]"),
                  { duration: 2.2, ease: "power1.inOut", motionPath: { path: road, align: road, alignOrigin: [0.5, 0.5], autoRotate: true } },
                  0,
                );
            }
            if (kind === "destino") {
              const split = SplitText.create(q("[data-final-title]")[0], { type: "words,chars", mask: "chars" });
              tl.from(split.chars, { yPercent: 110, duration: 0.9, stagger: 0.025, ease: "expo.out" });
            }
          });
        });

      });
      return () => {
        cancelIdle();
        mm.revert();
      };
    },
    { scope: root, dependencies: [desktop], revertOnUpdate: true },
  );

  return (
    <section
      ref={root}
      id="proceso"
      aria-labelledby="proceso-title"
      className="proceso relative bg-arena text-verde-noche"
    >
      <h2 id="proceso-title" className="sr-only">
        {proceso.title}
      </h2>
      {desktop ? <DesktopScene active={active} /> : <div className="proceso-desktop h-svh" aria-hidden="true" />}
      <StackedScenes />
    </section>
  );
}

/* ==========================================================================
   Escritorio
   ========================================================================== */

function DesktopScene({ active }: { active: number }) {
  return (
    <div data-desktop className="proceso-desktop relative h-svh overflow-hidden">
      <div className="absolute inset-0 [perspective:1400px]">
        {/* Vista de perfil (etapas 1–4) */}
        <div data-side-layer className="absolute inset-0 will-change-transform">
          <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" className="h-full w-full" aria-hidden="true">
            <rect width="1600" height="900" fill={C.arena} />
            <circle cx="1270" cy="250" r="110" fill={C.dorado} opacity="0.9" />
            <circle cx="1270" cy="250" r="160" fill={C.dorado} opacity="0.12" />
            <path
              d="M0 640V590c120-40 220-50 340-20s220 10 330-10 260 0 360 20 240-30 330-20 160 30 240 20v60Z"
              fill={C.campo}
              opacity="0.2"
            />
            {/* Semillas (debajo del suelo para que "se entierren") */}
            <g>
              {PLANTS_X.map((x) => (
                <ellipse key={x} data-seed cx={x} cy={GROUND + 2} rx="7" ry="5" fill={C.grano} />
              ))}
            </g>
            {/* Suelo */}
            <rect y={GROUND} width="1600" height={900 - GROUND} fill={C.suelo} />
            <rect y={GROUND + 60} width="1600" height={900 - GROUND - 60} fill={C.sueloOscuro} />
            <g stroke={C.sueloOscuro} strokeWidth="4" opacity="0.5">
              {[GROUND + 20, GROUND + 40].map((y) => (
                <path key={y} d={`M0 ${y}H1600`} strokeDasharray="40 24" />
              ))}
            </g>
            {PLANTS_X.map((x) => (
              <ellipse key={x} data-mound cx={x} cy={GROUND} rx="16" ry="7" fill={C.sueloOscuro} />
            ))}
            {/* Plantas */}
            {PLANTS_X.map((x) => (
              <g key={x} transform={`translate(${x} ${GROUND})`}>
                <g data-scene-plant>
                  <Planta />
                </g>
              </g>
            ))}
            {/* Camión (detrás de la cosechadora) */}
            <g transform={`translate(${TRUCK_X} ${GROUND})`}>
              <g data-truck>
                <Camion />
              </g>
            </g>
            {/* Cosechadora */}
            <g transform={`translate(${HARVESTER_X} ${GROUND})`}>
              <g data-harvester>
                <Cosechadora />
              </g>
            </g>
          </svg>
        </div>

        {/* Vista cenital (etapas 5–6) */}
        <div data-top-layer className="absolute inset-0 will-change-transform">
          <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
            <Ruta />
          </svg>
        </div>
      </div>

      {/* Panel de texto por etapa */}
      <div data-ui-panel className="container-x pointer-events-none absolute inset-x-0 top-[calc(var(--header-h)+2rem)]">
        <div className="pointer-events-auto max-w-[26rem] rounded-[20px] border border-[var(--linea-clara)] bg-crema/95 p-8 backdrop-blur-sm">
          <p className="eyebrow mb-5 flex items-center gap-3 text-verde-campo">
            <span className="h-2 w-2 rotate-45 bg-verde-hexa" aria-hidden="true" />
            {proceso.eyebrow} · {proceso.title}
          </p>
          <ol className="grid">
            {proceso.stages.map((s) => (
              <li key={s.id} data-stage-panel className="col-start-1 row-start-1">
                <span className="display block text-6xl text-verde-campo">{s.number}</span>
                <h3 className="display mt-3 text-4xl">{s.title}</h3>
                <p className="mt-3 text-lg leading-snug text-verde-noche/85">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Progreso 01–06 */}
      <div data-ui-panel className="pointer-events-none absolute right-[clamp(1.25rem,4vw,3.5rem)] top-1/2 -translate-y-1/2">
        <ol className="flex flex-col gap-1 rounded-[20px] bg-crema/95 px-3 py-4" aria-label="Etapas del proceso">
          {proceso.stages.map((s, i) => (
            <li
              key={s.id}
              aria-current={i === active ? "step" : undefined}
              className={[
                "flex items-center gap-3 rounded-full px-3 py-1.5 text-sm font-semibold tabular-nums transition-colors duration-300",
                i === active ? "bg-verde-noche text-crema" : "text-verde-noche/75",
              ].join(" ")}
            >
              <span>{s.number}</span>
              <span
                className={[
                  "h-0.5 origin-left bg-current transition-[width] duration-500 ease-expo",
                  i === active ? "w-6" : i < active ? "w-3" : "w-0",
                ].join(" ")}
                aria-hidden="true"
              />
            </li>
          ))}
        </ol>
      </div>

      {/* Final */}
      <div data-final className="absolute inset-0 flex items-center justify-center bg-verde-noche/85 text-center text-crema">
        <div className="container-x">
          <p className="eyebrow mb-6 text-dorado">06 · {proceso.stages[5].title}</p>
          <p data-final-title className="display mx-auto max-w-[12ch] text-[clamp(4rem,9vw,10rem)]">
            {proceso.finalTitle}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   Celular / movimiento reducido: escenas apiladas
   Los SVG se dibujan en su estado FINAL; las animaciones parten "desde".
   ========================================================================== */

const VB = "0 0 400 260";
const VG = 200; // suelo de las viñetas

function Sky() {
  return (
    <>
      <rect width="400" height="260" fill={C.arena} />
      <circle cx="330" cy="70" r="34" fill={C.dorado} opacity="0.9" />
    </>
  );
}

function Soil() {
  return (
    <>
      <rect y={VG} width="400" height={260 - VG} fill={C.suelo} />
      <rect y={VG + 28} width="400" height={260 - VG - 28} fill={C.sueloOscuro} />
    </>
  );
}

function Vignette({ stage }: { stage: string }) {
  switch (stage) {
    case "siembra":
      return (
        <svg viewBox={VB} className="h-full w-full" aria-hidden="true">
          <Sky />
          {[70, 135, 200, 265, 330].map((x) => (
            <ellipse key={x} data-seed cx={x} cy={VG + 4} rx="6" ry="4.5" fill={C.grano} />
          ))}
          <Soil />
          {[70, 135, 200, 265, 330].map((x) => (
            <ellipse key={x} data-mound cx={x} cy={VG} rx="14" ry="6" fill={C.sueloOscuro} />
          ))}
        </svg>
      );
    case "crecimiento":
      return (
        <svg viewBox={VB} className="h-full w-full" aria-hidden="true">
          <Sky />
          <Soil />
          {[70, 135, 200, 265, 330].map((x, i) => (
            <g key={x} transform={`translate(${x} ${VG}) scale(${0.75 + (i % 2) * 0.12})`}>
              <Planta />
            </g>
          ))}
        </svg>
      );
    case "cosecha":
      return (
        <svg viewBox={VB} className="h-full w-full" aria-hidden="true">
          <Sky />
          <Soil />
          {[40, 80, 120, 160, 200, 250, 300, 345, 385].map((x) => (
            <g key={x} transform={`translate(${x} ${VG}) scale(0.6)`}>
              <g data-mplant={x < 240 ? "" : undefined}>
                <Planta color={C.dorado} />
              </g>
            </g>
          ))}
          <g transform={`translate(30 ${VG}) scale(0.48)`}>
            <g data-harvester>
              <Cosechadora showStream={false} />
            </g>
          </g>
        </svg>
      );
    case "descarga":
      return (
        <svg viewBox={VB} className="h-full w-full" aria-hidden="true">
          <Sky />
          <Soil />
          <g transform={`translate(4 ${VG}) scale(0.45)`}>
            <Camion />
          </g>
          <g transform={`translate(190 ${VG}) scale(0.45)`}>
            <Cosechadora />
          </g>
        </svg>
      );
    case "ruta":
      return (
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
          <Ruta truckScale={2} />
        </svg>
      );
    default:
      return null;
  }
}

function StackedScenes() {
  return (
    <div className="proceso-stack container-x section-y">
      <p className="eyebrow mb-6 flex items-center gap-3 text-verde-campo">
        <span className="h-2 w-2 rotate-45 bg-verde-hexa" aria-hidden="true" />
        {proceso.eyebrow}
      </p>
      <p className="display mb-12 max-w-[12ch] text-[clamp(2.6rem,12vw,5rem)]" aria-hidden="true">
        {proceso.title}
      </p>
      <ol className="grid grid-cols-1 gap-12 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-14">
        {proceso.stages.map((s) =>
          s.id === "destino" ? (
            <li
              key={s.id}
              data-stack-scene="destino"
              className="flex min-w-0 flex-col justify-center rounded-[18px] bg-verde-noche px-6 py-12 text-crema sm:col-span-2 sm:py-16"
            >
              <p className="eyebrow mb-4 text-dorado">
                {s.number} · {s.title}
              </p>
              <h3 data-final-title className="display text-[clamp(2.4rem,11vw,6rem)]">
                {proceso.finalTitle}
              </h3>
              <p className="mt-4 text-crema/85">{s.text}</p>
            </li>
          ) : (
            <li key={s.id} data-stack-scene={s.id}>
              <div className="aspect-[400/260] overflow-hidden rounded-[18px]">
                <Vignette stage={s.id} />
              </div>
              <div className="mt-5 flex items-baseline gap-4">
                <span className="display text-3xl text-verde-campo">{s.number}</span>
                <h3 className="display text-3xl">{s.title}</h3>
              </div>
              <p className="mt-2 text-lg leading-snug text-verde-noche/85">{s.text}</p>
            </li>
          ),
        )}
      </ol>
    </div>
  );
}

