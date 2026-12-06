import { hero } from "@/content/site";

/** Lema de la marca con las palabras clave en letra manuscrita verde. */
export default function Tagline({ className, scriptClassName = "text-verde-hexa" }: { className?: string; scriptClassName?: string }) {
  return (
    <span className={className}>
      {hero.taglineRich.map((part, i) =>
        "script" in part && part.script ? (
          <span
            key={i}
            className={`font-script inline-block -rotate-3 px-[0.05em] text-[1.45em] leading-[0.7] tracking-normal normal-case ${scriptClassName}`}
          >
            {part.text}
          </span>
        ) : (
          <span key={i}>{part.text}</span>
        ),
      )}
    </span>
  );
}
