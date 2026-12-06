import { nosotros } from "@/content/site";
import RevealText from "@/components/ui/RevealText";
import Counter from "@/components/ui/Counter";

export default function Nosotros() {
  return (
    <section id="nosotros" aria-labelledby="nosotros-title" className="section-y bg-crema text-verde-noche">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <p className="eyebrow mb-6 flex items-center gap-3 text-verde-campo">
              <span className="h-2 w-2 rotate-45 bg-verde-hexa" aria-hidden="true" />
              {nosotros.eyebrow}
            </p>
            <RevealText
              id="nosotros-title"
              className="display max-w-[14ch] text-[clamp(2.6rem,7.4vw,7.25rem)]"
            >
              {nosotros.title.join(" ")}
            </RevealText>
          </div>
          <div className="space-y-5 self-end text-lg leading-relaxed text-verde-noche/85 lg:col-span-4">
            {nosotros.body.map((p) => (
              <RevealText key={p} as="p" stagger={0.06} start="top 90%">
                {p}
              </RevealText>
            ))}
          </div>
        </div>

        <dl className="mt-20 grid grid-cols-2 border-t border-[var(--linea-clara)] lg:mt-28 lg:grid-cols-4">
          {nosotros.stats.map((s, i) => (
            <div
              key={s.label}
              className={[
                "flex flex-col-reverse gap-3 py-8 lg:py-10",
                i % 2 === 1 ? "border-l border-[var(--linea-clara)] pl-5" : "pr-5",
                i > 1 ? "border-t border-[var(--linea-clara)] lg:border-t-0" : "",
                i > 0 ? "lg:border-l lg:pl-8" : "",
              ].join(" ")}
            >
              <dt className="text-sm font-medium text-verde-noche/75 lg:text-base">{s.label}</dt>
              <dd className="display whitespace-nowrap text-[clamp(2.4rem,11vw,4rem)] text-verde-campo lg:text-[clamp(3rem,5.6vw,6rem)]">
                {s.value === null ? (
                  <span>
                    {s.placeholder}
                    {s.suffix}
                  </span>
                ) : (
                  <Counter value={s.value} suffix={s.suffix} plain={s.plain} />
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
