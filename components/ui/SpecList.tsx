import type { Maquina } from "@/content/site";

/** Lista de especificaciones técnicas en formato de definición. */
export default function SpecList({
  specs,
  limit,
  dark,
}: {
  specs: Maquina["specs"];
  limit?: number;
  dark?: boolean;
}) {
  const items = limit ? specs.slice(0, limit) : specs;
  const line = dark ? "border-[var(--linea-oscura)]" : "border-[var(--linea-clara)]";
  return (
    <dl className={`divide-y border-y ${line} ${dark ? "divide-[var(--linea-oscura)]" : "divide-[var(--linea-clara)]"}`}>
      {items.map((s) => (
        <div key={s.label} className="flex items-baseline justify-between gap-4 py-2.5 text-sm">
          <dt className={dark ? "text-crema/75" : "text-verde-noche/75"}>{s.label}</dt>
          <dd className="text-right font-semibold">{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}
