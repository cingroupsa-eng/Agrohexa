# Agro Hexa — sitio web

Sitio de **Agro Hexa** (Paraguay, desde 2018): granos, ganadería, silvicultura y alquiler de maquinaria agrícola.

> *Cultivando el futuro, cosechando el presente.*

Hecho con Next.js 15 (App Router) + TypeScript, Tailwind CSS v4, GSAP (ScrollTrigger, SplitText, MotionPath), Lenis y Framer Motion.

---

## 1. Cómo correrlo en tu compu

Necesitás **Node.js 20 o más nuevo**.

```bash
npm install          # instala las dependencias (una sola vez)
cp .env.example .env.local   # variables de entorno (ver punto 5)
npm run dev          # modo desarrollo → http://localhost:3000
```

Para probar la versión final (la que se publica):

```bash
npm run build        # compila y revisa tipos
npm start            # sirve la versión compilada → http://localhost:3000
```

---

## 2. Cambiar textos, cifras y datos

**Todo el contenido está en un solo archivo: `content/site.ts`.**
No hace falta tocar ningún componente para cambiar un texto.

| Qué querés cambiar | Dónde (en `content/site.ts`) |
| --- | --- |
| Teléfono, dirección, horario, mapa, redes | `site` |
| Menú | `nav` |
| Mensajes prellenados de WhatsApp | `waMessages` |
| Hero (título, lema, botones) | `hero` |
| Nosotros y cifras (hectáreas, toneladas, máquinas) | `nosotros` |
| Cinta que se desplaza | `marquee` |
| Escena "De la semilla al camión" | `proceso` |
| Servicios (incluye título y descripción para Google) | `servicios` |
| Catálogo de maquinaria (modelo, ficha, precio, fotos) | `maquinas` |
| Galería | `galeria` |
| Testimonios | `testimonios` |
| Preguntas frecuentes | `faq` |
| Formulario de contacto | `contacto` |

**Regla de oro:** todo lo que está entre corchetes `[ ... ]` es un dato que falta completar.
Reemplazalo por el dato real. No inventes cifras, clientes ni testimonios.
La lista completa está en [`PLACEHOLDERS.md`](./PLACEHOLDERS.md).

Detalles útiles:

- **Cifras de Nosotros:** en `nosotros.stats`, cambiá `value: null` por el número real
  (por ejemplo `value: 1200`). El contador animado aparece solo cuando hay un número.
- **Preguntas frecuentes:** las respuestas que siguen entre corchetes no se publican en los datos
  para Google; en cuanto las completes, se agregan solas.
- **Testimonios:** usá solo testimonios reales, con permiso del cliente. Si todavía no los tienen,
  ocultá la sección borrando la línea `<Testimonios />` en `app/page.tsx` (y volvela a poner cuando estén).

---

## 3. Cambiar el número de WhatsApp

En `content/site.ts`, primera constante:

```ts
export const WHATSAPP = "595XXXXXXXXX";
```

Formato internacional, **sin `+`, sin espacios ni guiones**. Ejemplo para 0981 123 456 → `"595981123456"`.
Todos los botones del sitio usan este número, cada uno con su mensaje prellenado (`waMessages`).

---

## 4. Cambiar fotos y video

Las fotos van en **`public/assets/`** con estos nombres exactos.
Mientras una foto no exista, el sitio muestra una ilustración provisoria en su lugar (no se rompe nada).

| Archivo | Dónde se ve | Tamaño recomendado |
| --- | --- | --- |
| `hero.mp4` | Video de fondo del inicio (sin sonido, 10–20 s, en loop) | 1920×1080, H.264, menos de 6 MB |
| `hero-poster.jpg` | Imagen mientras carga el video | 1920×1080 |
| `servicio-granos.jpg` | Tarjeta y página de Granos | 1600×2000 (vertical) |
| `servicio-ganaderia.jpg` | Ganadería | 1600×2000 |
| `servicio-silvicultura.jpg` | Silvicultura | 1600×2000 |
| `servicio-maquinaria.jpg` | Alquiler de maquinaria | 1600×2000 |
| `maquina-cosechadora-1.jpg` | Catálogo (una por máquina) | 1600×1200 (horizontal) |
| `maquina-cosechadora-2.jpg` | | 1600×1200 |
| `maquina-sembradora-1.jpg` | | 1600×1200 |
| `maquina-pulverizadora-1.jpg` | | 1600×1200 |
| `galeria-1.jpg` … `galeria-9.jpg` | Galería | 1600 px del lado más largo |

- Formato **JPG** (o cambiá la extensión en `content/site.ts`). Next.js las optimiza y las convierte a AVIF/WebP solo.
- Para sumar más fotos a una máquina, agregá entradas en `images` de esa máquina.
- Para sumar una máquina nueva, copiá un bloque de `maquinas`, cambiale el `slug` (va en la URL, sin espacios ni tildes) y la foto.
- Cada foto tiene un texto `alt`: describí lo que se ve (ayuda a la accesibilidad y a Google).
- **Logo:** el ícono actual (`components/ui/LogoMark.tsx`, y el favicon `app/icon.svg`) es una versión vectorial provisoria inspirada en el emblema de Instagram. Reemplazalo por el SVG oficial cuando lo tengan.

---

## 5. Variables de entorno

Copiá `.env.example` a `.env.local` (en tu compu) o cargalas en Vercel (Settings → Environment Variables).

| Variable | Para qué | ¿Obligatoria? |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | URL pública (ej. `https://agrohexa.com`). Se usa en Google, sitemap e imágenes para redes. | Sí |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 (`G-XXXXXXXXXX`). Si está vacía, no se carga. | No |
| `NEXT_PUBLIC_META_PIXEL_ID` | Meta Pixel. Si está vacía, no se carga. | No |
| `RESEND_API_KEY` | Envía el formulario por correo con [Resend](https://resend.com). Si está vacía, el formulario abre WhatsApp con el mensaje armado. | No |
| `CONTACT_TO_EMAIL` | Casilla que recibe los mensajes del formulario. | Con Resend |
| `CONTACT_FROM_EMAIL` | Remitente, con dominio verificado en Resend (ej. `Agro Hexa <web@agrohexa.com>`). | Con Resend |

**Medición:** cada clic en un botón de WhatsApp envía el evento `whatsapp_click` (con el botón de origen en `source`)
a GA4, y `Contact` a Meta Pixel.

---

## 6. Publicar en Vercel

1. Subí el proyecto a un repositorio de GitHub.
2. Entrá a [vercel.com](https://vercel.com) → **Add New → Project** → importá el repositorio.
   Vercel detecta Next.js solo; no hace falta cambiar nada de la configuración de compilación.
3. En **Environment Variables**, cargá las del punto 5 (como mínimo `NEXT_PUBLIC_SITE_URL`).
4. **Deploy**. Cada vez que subas cambios a GitHub, Vercel publica una versión nueva sola.
5. Dominio propio: **Settings → Domains** → agregá `agrohexa.com` y seguí las instrucciones de DNS.
6. Después de publicar, cargá `https://agrohexa.com/sitemap.xml` en **Google Search Console**.

---

## 7. Qué incluye

- Preloader (solo en la primera visita de la sesión), cortina entre páginas, barra de progreso, scroll suave.
- Hero con video que se achica a tarjeta al bajar; título letra por letra.
- Escena pineada "De la semilla al camión" (escritorio) y versión en viñetas (celular).
- Servicios en recorrido horizontal (escritorio), catálogo de maquinaria con filtros y ficha lateral,
  galería con parallax y visor, testimonios deslizables, preguntas frecuentes, formulario con validación.
- Botones magnéticos y cursor con etiqueta solo en computadoras (en celulares no aparecen).
- **Movimiento reducido:** si el sistema lo pide, todo se muestra sin animaciones.
- **SEO:** títulos y descripciones por página, imágenes para compartir en redes generadas automáticamente,
  `sitemap.xml`, `robots.txt`, datos estructurados (LocalBusiness, Service, FAQ, Breadcrumbs).

### Estructura

```
app/                 páginas (inicio, servicios/[slug], maquinaria/[slug], privacidad, api/contacto)
components/sections  secciones del inicio
components/layout    header, footer, preloader, transiciones, analítica
components/ui        piezas reutilizables (botones, galería, ficha, etc.)
components/illustrations  ilustraciones provisorias (se reemplazan solas al subir fotos)
content/site.ts      ← TODO el contenido
lib/                 utilidades (GSAP, WhatsApp, analítica, SEO)
public/assets/       ← tus fotos y video
```

### Comandos

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Desarrollo con recarga automática |
| `npm run build` | Compila para producción |
| `npm start` | Sirve la versión compilada |
| `npm run typecheck` | Revisa tipos de TypeScript |

---

## 8. Antes de publicar

- [ ] Completar todos los `[ ... ]` de [`PLACEHOLDERS.md`](./PLACEHOLDERS.md).
- [ ] Cargar el número real de WhatsApp.
- [ ] Subir fotos y video a `public/assets/`.
- [ ] Reemplazar el logo provisorio por el oficial.
- [ ] Revisar la política de privacidad con un asesor legal.
- [ ] Cargar `NEXT_PUBLIC_SITE_URL` (y GA4 / Pixel / Resend si se usan) en Vercel.
