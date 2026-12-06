# Datos que faltan completar

Todo lo que figura entre corchetes `[ ... ]` en el sitio es un dato que tiene que aportar Agro Hexa.
Salvo que se indique otra cosa, todo está en **`content/site.ts`**.

Para encontrarlos todos de una vez: buscá `[` en `content/site.ts`, o en la terminal:

```bash
grep -n "\[" content/site.ts
```

---

## 1. Contacto y empresa (`site`)

| Dato | Campo | Ejemplo de formato |
| --- | --- | --- |
| Número de WhatsApp | `WHATSAPP` (primera línea) | `"595981123456"` |
| Teléfono | `site.phone` | `"+595 981 123 456"` |
| Dirección completa | `site.address.full` | |
| Calle y número | `site.address.street` | |
| Ciudad | `site.address.city` | |
| Departamento | `site.address.region` | `"Alto Paraná"` |
| Latitud y longitud | `site.geo.lat` / `site.geo.lng` | `"-25.5"` / `"-54.6"` |
| Mapa de Google | `site.mapEmbedUrl` | Google Maps → Compartir → Insertar mapa → copiar solo la URL del `src="..."` |
| Horario de atención | `site.hours` | `"Lunes a viernes de 7 a 17 h"` |
| Facebook / LinkedIn (opcional) | `site.facebook` / `site.linkedin` | URL completa, o dejar `null` |

## 2. Nosotros (`nosotros`)

- [ ] Párrafo sobre la historia, los fundadores o la zona de trabajo.
- [ ] Hectáreas trabajadas → `stats[1].value`
- [ ] Toneladas cosechadas → `stats[2].value`
- [ ] Máquinas en flota → `stats[3].value`

(Cambiar `value: null` por el número, sin puntos: `value: 1200`.)

## 3. Servicios (`servicios`)

**Granos**
- [ ] Descripción ampliada: zonas, superficie, variedades, comercialización.
- [ ] Otro cultivo o servicio (tercer ítem de la lista).

**Ganadería**
- [ ] Descripción ampliada.
- [ ] Cría / recría / engorde.
- [ ] Raza principal.
- [ ] Otro dato.

**Silvicultura**
- [ ] Descripción ampliada.
- [ ] Especie principal.
- [ ] Servicio forestal.
- [ ] Otro dato.

**Alquiler de maquinaria**
- [ ] Condiciones de alquiler.

## 4. Maquinaria (`maquinas`)

Por cada máquina (cosechadora 1, cosechadora 2, sembradora, pulverizadora):

- [ ] Modelo (`modelo` y el `alt` de su foto).
- [ ] Descripción breve.
- [ ] Ficha técnica — reemplazar cada `[X]`:
  - Cosechadoras: potencia (HP), plataforma (pies), tolva (litros), con / sin operador.
  - Sembradora: líneas, distancia entre líneas (cm), tolva (kg), con / sin operador.
  - Pulverizadora: ancho de barra (m), tanque (litros), autopropulsada (sí / no), con / sin operador.
- [ ] Precio (por ha o por día), o un texto como `"Consultar"`.

Si la flota es distinta, agregá o borrá bloques (ver README, punto 4).

## 5. Galería (`galeria`)

- [ ] Descripción (`alt`) de cada una de las 9 fotos.

## 6. Testimonios (`testimonios`)

- [ ] 3 testimonios **reales**: texto, nombre del cliente y cargo / empresa / zona.
  Si todavía no los tienen, ocultá la sección (README, punto 2).

## 7. Preguntas frecuentes (`faq`)

- [ ] ¿Alquilan maquinaria con operador? → condiciones con y sin operador.
- [ ] ¿En qué zonas trabajan? → departamentos y zonas.
- [ ] ¿Compran o comercializan granos? → si lo hacen y en qué condiciones.

(La respuesta sobre cómo pedir presupuesto ya está completa.)

## 8. Política de privacidad (`app/privacidad/page.tsx`)

- [ ] Revisar todo el texto con un asesor legal antes de publicar.
- [ ] Detallar las herramientas de medición activas (GA4, Meta Pixel) y cómo desactivarlas.
- [ ] Fecha de última actualización.

## 9. Archivos

- [ ] Fotos y video en `public/assets/` (lista de nombres en README, punto 4).
- [ ] Logo oficial en SVG → reemplazar `components/ui/LogoMark.tsx` y `app/icon.svg`.

## 10. Variables de entorno (en Vercel)

- [ ] `NEXT_PUBLIC_SITE_URL`
- [ ] `NEXT_PUBLIC_GA_ID` (opcional)
- [ ] `NEXT_PUBLIC_META_PIXEL_ID` (opcional)
- [ ] `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` (opcional: sin ellas el formulario abre WhatsApp)
