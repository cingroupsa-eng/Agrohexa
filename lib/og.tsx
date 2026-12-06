import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const OG_SIZE = { width: 1200, height: 630 };

const C = { noche: "#0F2A18", hexa: "#7BC943", dorado: "#E2A72E", crema: "#F4F1E8" };

/** Imagen para compartir en redes (1200×630) con los colores de la marca. */
const fontFile = (w: number) =>
  readFile(path.join(process.cwd(), `node_modules/@fontsource/archivo/files/archivo-latin-${w}-normal.woff`));

export async function ogImage({ eyebrow, title }: { eyebrow: string; title: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: C.noche,
          color: C.crema,
          fontFamily: "Archivo",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke={C.hexa} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M32 4a28 28 0 1 1 0 56a28 28 0 1 1 0-56Z" />
            <path d="M32 47c-6.5-6-6.5-19 0-27c6.5 8 6.5 21 0 27Z" />
            <path d="M29.5 47C19 47 13.5 39 14 28c10 .5 15.5 8 15.5 19Z" />
            <path d="M34.5 47C45 47 50.5 39 50 28c-10 .5-15.5 8-15.5 19Z" />
          </svg>
          <div style={{ fontSize: 40, fontWeight: 900, letterSpacing: -1 }}>agro hexa</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: 5, textTransform: "uppercase", color: C.dorado }}>
            {eyebrow}
          </div>
          <div style={{ fontSize: 92, fontWeight: 900, lineHeight: 0.92, letterSpacing: -3, textTransform: "uppercase", maxWidth: 1000 }}>
            {title}
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, fontWeight: 700, color: "rgba(244,241,232,0.8)" }}>
          <span>{site.tagline}</span>
          <span style={{ color: C.hexa }}>{site.instagram.handle}</span>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Archivo", data: await fontFile(700), weight: 700, style: "normal" },
        { name: "Archivo", data: await fontFile(900), weight: 900, style: "normal" },
      ],
    },
  );
}
