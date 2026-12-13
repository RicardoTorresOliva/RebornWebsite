---
type: Specification
title: Brandbook de Reborn Community v1
description: Concepto, logo, paleta, tipografía, tono de voz y reglas de uso de la marca Reborn; fuente de los tokens de la web.
tags: [marca, identidad, diseño, tokens]
status: draft
generated: { by: claude-code/web, at: 2026-12-13T15:35:00Z }
stale_after: 2027-06-13T00:00:00Z
sources:
  - id: kowalski-apple-design
    resource: vendor/kowalski-skills/apple-design/SKILL.md
    title: Apple Design (Emil Kowalski) — §12 materiales, §14 accesibilidad, §15 tipografía, §16 principios
  - id: kowalski-design-eng
    resource: vendor/kowalski-skills/emil-design-eng/SKILL.md
    title: Design Engineering (Emil Kowalski) — curvas, feedback, reduced motion
  - id: bricolage
    resource: https://github.com/ateliertriay/bricolage
    title: Bricolage Grotesque — Atelier Triay, licencia SIL OFL 1.1
  - id: research
    resource: https://claude.ai/artifact/Adb7fqxJUqMkaZEVqXWdid
    title: Deep research Reborn (posicionamiento y público)
  - id: wcag
    resource: https://www.w3.org/TR/WCAG22/#contrast-minimum
    title: WCAG 2.2 — 1.4.3 Contraste mínimo
---

# Brandbook de Reborn Community v1

Estado: propuesta v1, pendiente de aprobación de Ricardo. Los tokens ya están aplicados en `web/src/styles/global.css` para poder verla en contexto; cambiar un valor ahí cambia toda la web.

## 1. Concepto: "El reinicio"

Reborn existe porque la universidad forma para un mundo que ya cambió. La marca cuenta un solo gesto: **salir del ciclo y arrancar de nuevo**. El símbolo es un anillo que se abre (el ciclo de siempre: clases, examen, título) y una chispa que sale por la abertura (tú, con IA, construyendo algo real). También se lee como el botón de encendido: reiniciar.

Posicionamiento que sostiene: *aprende IA construyendo negocios reales*. Pilares: Aprender, Construir, Emprender, Conectar. Público: universitarios peruanos de 18 a 25 años, en Lima y online.

Personalidad en cuatro rasgos: **directa** (dice las cosas como son), **constructora** (habla de lo que se hace, no de lo que se sueña), **de par a par** (un compañero que va un paso adelante, no un profesor) y **optimista sin humo** (la IA es oportunidad, pero con datos y sin promesas mágicas).

## 2. Logo

| Archivo (`web/public/brand/`) | Uso |
|---|---|
| `reborn-lockup.svg` | Principal, sobre fondo oscuro |
| `reborn-lockup-on-light.svg` | Sobre fondo claro (Hueso o blanco) |
| `reborn-lockup-mono.svg` | Una tinta, hereda `currentColor` (sellos, merch, grabado) |
| `reborn-symbol.svg` / `-on-light` / `-mono` | Solo símbolo: avatar, sticker, espacios cuadrados |
| `reborn-app-icon.svg`, `../favicon.svg`, `../apple-touch-icon.png` | Ícono con fondo Noche; el favicon engrosa el anillo para 16 px |
| `../og.jpg` | Imagen para compartir (1200×630) |

- **Construcción:** grilla de 64. Anillo de radio 19 y trazo 8 con remates redondos, abierto 60° arriba a la derecha; chispa de radio 6 centrada en la bisectriz de la abertura, a 27 del centro. El wordmark es "reborn" en minúsculas, Bricolage Grotesque 700 en tamaño óptico 96, convertido a curvas.
- **Por qué minúsculas:** cercano y de par a par; la mayúscula queda para "Reborn" dentro de textos.
- **Área de respeto:** el diámetro de la chispa alrededor de todo el logo.
- **Tamaño mínimo:** lockup 80 px de ancho en pantalla (18 mm impreso); símbolo 16 px (usar `favicon.svg`).
- **La chispa siempre es Brasa**, salvo en la versión mono. Nunca cambiar el color del anillo a Brasa, rotar el símbolo, cerrar el anillo, separar la chispa, añadir sombras o degradados al logo, ni poner el logo sobre fotos sin una capa oscura.

## 3. Color

| Token (`--color-*`) | Nombre | Hex | Uso | Contraste sobre `ink` |
|---|---|---|---|---|
| `ink` | Noche | `#0B0A0E` | Fondo base | — |
| `surface` / `surface-2` | Noche 2 / 3 | `#141218` / `#1D1A22` | Tarjetas, campos | — |
| `text` | Hueso | `#F7F3EC` | Texto principal | 17.8:1 |
| `muted` | Ceniza | `#ABA4B0` | Texto secundario | 8.1:1 |
| `accent` | **Brasa** | `#FF5F2E` | Acción principal, chispa, datos destacados | 6.5:1 |
| `accent-hover` | Brasa clara | `#FF7A50` | Hover del botón primario | — |
| `accent-ink` | Carbón | `#190802` | Texto sobre Brasa | 6.4:1 sobre Brasa |
| `dawn` | Alba | `#FFB547` | Degradados "amanecer" | 11.2:1 |
| `brand` | Ocaso | `#7B6CF6` | Degradados; nunca texto pequeño | 5.0:1 |
| `danger` / `ok` | Error / Éxito | `#FF7A7A` / `#5EE08F` | Estados de formulario | 7.8:1 / 11.8:1 |

Reglas: proporción aproximada 80 % Noche, 15 % Hueso y Ceniza, 5 % Brasa. Brasa es para **una** acción o dato por vista, no para decorar. El degradado "amanecer" (Ocaso → Brasa → Alba, radial y difuso) solo va detrás de titulares grandes. Nunca texto blanco sobre Brasa (3.0:1, no pasa AA): siempre Carbón. Todo par de texto cumple WCAG 2.2 AA; verificado con la fórmula de luminancia relativa.

Por qué naranja brasa: "renacer" evoca el fénix y el fuego; es cálido y humano frente al azul y el verde lima habituales en marcas de IA, y guiña al rojo peruano sin copiar la bandera.

## 4. Tipografía

| Rol | Familia | Dónde |
|---|---|---|
| Display | **Bricolage Grotesque** (variable: peso 200–800, tamaño óptico 12–96) | `h1–h3`, `.t-display`, `.t-title`, `.t-heading`, cifras (`.t-num`) |
| Texto | Fuente del sistema (`system-ui`: SF en Apple, Segoe en Windows, Roboto en Android) | Cuerpo, UI, formularios |
| Código y etiquetas técnicas | Mono del sistema (`ui-monospace`) | Números de paso, fragmentos de prompt o código |

- apple-design §15 pide fuente del sistema salvo que haya motivo: el motivo es que los titulares cargan la voz de la marca; por eso Bricolage solo va en display y el cuerpo se queda en la del sistema.
- Bricolage tiene eje de tamaño óptico, así que se ajusta sola con `font-optical-sizing: auto`. En grande ya viene apretada: tracking −0.02em en display, −0.015em en títulos; cuerpo en 0.
- Se sirve desde el propio sitio (`@fontsource-variable`, solo latin), sin llamadas a Google: más rápido y sin enviar datos de visitantes a terceros (Ley 29733). Un fallback con métricas ajustadas evita saltos de layout al cargar.
- Licencia SIL OFL 1.1: uso comercial libre.

## 5. Tono de voz

Hablamos como un compañero de la U que ya está construyendo con IA y te jala. Tuteo siempre. Español peruano neutro: cercano, sin jerga que envejezca rápido.

| Hacemos | Evitamos |
|---|---|
| Frases cortas, verbos de acción: "Construye", "Lanza", "Cobra" | "Potencia tu sinergia transformacional" |
| Concreto: "en 6 semanas entregas un chatbot para una bodega" | Vago: "aprenderás las últimas tendencias" |
| Datos con fuente al lado | Cifras sin fuente o infladas |
| Reconocer el problema sin atacar: "tu universidad no te está preparando" | Burlarse de universidades o docentes |
| Optimismo realista: "es trabajo, y se puede" | "Hazte rico con IA", "sin esfuerzo", "garantizado" |
| Inclusivo: "para todas las carreras" | Jerga técnica sin explicar; asumir que eres de sistemas |
| Un emoji como máximo en redes, nunca en la web | Mayúsculas gritadas y signos de exclamación en serie |

Vocabulario propio: **construir** (no "aprender a programar"), **cohorte**, **demo day**, **demo night**, **proyecto real**, **MYPE**, **pares**. Escribimos "IA" (no "AI"), "Reborn" con mayúscula inicial y "Reborn Community" solo en contextos formales o legales.

Ejemplos por canal:

- Web (titular): "Tu universidad no te está preparando para la IA. Nosotros sí."
- Instagram/TikTok: "Semana 3 de la cohorte: Ana, de Derecho, ya automatizó las citas de un estudio de abogados. Tú puedes ser la próxima."
- Correo de bienvenida: "Ya estás dentro. El jueves es la demo night en Lima: trae una idea, aunque esté verde."
- Error de formulario: "Ese correo no parece completo. Revísalo y vuelve a intentar."

## 6. Movimiento y materiales

Se mantienen los criterios ya aplicados en la web (kowalski-skills): botones con escala 0.97 al presionar, entradas escalonadas lead > soporte > CTA, curvas `ease-out` fuertes y nunca `ease-in`, barra superior translúcida con desvanecido inferior, y respeto a `prefers-reduced-motion`, `prefers-reduced-transparency` y `prefers-contrast`. La chispa del logo no se anima en la web en v1; si se anima, será un solo gesto de salida al cargar y nunca en bucle (apple-design §14).

## 7. Pendiente

- Aprobación de Ricardo del concepto, el color Brasa y la tipografía.
- Búsqueda de anterioridad de marca en Indecopi para "Reborn" (clase 41, educación) antes de imprimir o registrar. `no-verificado`.
- Modo claro: los tokens están pensados para oscuro; el logo ya tiene versión para fondo claro.
- Plantillas para redes (post, historia, portada) cuando haya calendario de contenido.
