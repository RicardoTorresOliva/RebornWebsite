---
type: Intent
title: "Encargo del ADS: Reborn Community (web y proyecto)"
description: Documento de arranque de Reborn Community — visión, público, oferta, negocio, métricas, web, roadmap y riesgos; lo lee init-project.
tags: [encargo, init-project, reborn-community, start-project]
status: draft
generated: { by: claude-code/web, at: 2026-12-13T15:30:00Z }
stale_after: 2027-03-13T00:00:00Z
sources:
  - id: wef-foj-2025
    resource: https://www.weforum.org/press/2025/01/future-of-jobs-report-2025-78-million-new-job-opportunities-by-2030-but-urgent-upskilling-needed-to-prepare-workforces/
    title: WEF — Future of Jobs Report 2025 (nota de prensa)
  - id: wef-foj-2025-skills
    resource: https://www.weforum.org/publications/the-future-of-jobs-report-2025/in-full/3-skills-outlook/
    title: WEF — Future of Jobs Report 2025, Skills outlook
  - id: unam-gaceta-ia
    resource: https://www.gaceta.unam.mx/la-inteligencia-artificial-ya-forma-parte-de-su-vida-academica/
    title: Gaceta UNAM — La IA ya forma parte de su vida académica (comparativa con 28 universidades de AL)
  - id: google-latam-unis
    resource: https://blog.google/intl/es-419/noticias-de-la-empresa/como-estan-integrando-las-universidades-de-america-latina-la-inteligencia-artificial/
    title: Google — Cómo están integrando las universidades de América Latina la IA
  - id: nextjs-blog
    resource: https://nextjs.org/blog
    title: Next.js — Blog (versión vigente)
  - id: vercel-pricing
    resource: https://vercel.com/pricing
    title: Vercel — Pricing
---

# Start Project — Reborn Community

> **Estado:** borrador v0.1 para revisión de Ricardo. Sustituye la plantilla de encargo de ABM; `init-project` lo usa como entrada.
> **Convenciones:** `[DR-n]` = depende del *deep research* de mercado que corre en paralelo (ver §13). `[SUPUESTO]` = default elegido en modo turbo, reversible y pendiente de confirmar. `no-verificado` = dato sin fuente oficial comprobada.

---

## 0. Ficha del encargo (campos ABM)

| Campo | Valor |
|---|---|
| **Tipo de ADS** | App web — sitio de comunidad y marketing con captación (landing + contenido + formularios), evolucionable a plataforma de miembros |
| **Perfil ABM** | `software-app`, variante "sitio de contenido" (`stacks/cases/landing-marketing.md`) |
| **Ceremonia** | `mvp` para la v1 de la web `[SUPUESTO]` (el repo trae `producto` por defecto; se propone bajar a `mvp` hasta validar tracción) |
| **Modo** | `turbo`: lo reversible avanza; publicación en producción, dominio, pagos y envíos a terceros requieren aprobación humana (bloqueante b) |
| **Idioma** | Español (es-419). Inglés como segunda fase `[SUPUESTO]` |
| **Responsable humano** | Ricardo (fundador; consultoría en estrategia e implementación de IA) |
| **Repositorio** | `RicardoTorresOliva/RebornWebsite` |
| **Punto de partida** | Desde cero: no existe marca, textos ni web previa |

---

## 1. Contexto y problema

**El problema.** La IA generativa está cambiando cómo se crean empresas, cómo se trabaja y qué habilidades se pagan, pero la mayoría de las universidades todavía no forma a sus estudiantes para usarla en contextos reales de negocio. Los planes de estudio se actualizan en ciclos de años; la tecnología cambia en meses.

**Evidencia disponible hoy:**

- El *Future of Jobs Report 2025* del Foro Económico Mundial estima que el 39 % de las habilidades clave cambiará hacia 2030, que se crearán ~170 M de empleos y se desplazarán ~92 M (neto ~78 M), y sitúa *IA y big data* como la habilidad de más rápido crecimiento [^wef-foj-2025] [^wef-foj-2025-skills].
- Los estudiantes ya usan IA en su vida académica de forma masiva, a menudo sin guía institucional; la UNAM reporta patrones similares a los de otras 28 universidades de América Latina [^unam-gaceta-ia]. Algunas universidades de la región empiezan a integrarla, pero de forma desigual [^google-latam-unis].
- **Pendiente de cuantificar** `[DR-1]`: brecha entre uso informal y formación formal en IA en universidades de la región objetivo; porcentaje de universidades con cursos o políticas de IA; empleabilidad de egresados con habilidades de IA.

**La consecuencia.** Se forma una brecha entre estudiantes que aprenden por su cuenta a construir con IA (y capturan oportunidades) y la mayoría, que egresa sin criterio ni herramientas para competir o emprender en este nuevo espacio.

---

## 2. Visión, misión y valores

**Visión.** Una generación de universitarios latinoamericanos que no espera a que su institución se actualice: que usa la IA para crear empresas, empleos y soluciones reales.

**Misión.** Dar a jóvenes universitarios los conocimientos, herramientas, red y práctica para entrar al mundo de los negocios con IA: aprender haciendo, construir proyectos reales y conectarse con oportunidades.

**Nombre y concepto.** *Reborn* = renacer profesional: el estudiante "renace" como constructor en la era de la IA. El tono de marca debe transmitir energía, pertenencia y acción, no miedo a ser reemplazado.

**Valores propuestos** `[SUPUESTO]`:

1. **Construir antes que memorizar.** Cada aprendizaje termina en algo que funciona.
2. **Comunidad sobre competencia.** Se aprende en público y se comparte lo que funciona.
3. **Criterio y ética.** Usar IA con responsabilidad: privacidad, sesgos, honestidad académica.
4. **Acceso.** Barreras económicas mínimas; herramientas gratuitas o de bajo costo primero.
5. **Velocidad práctica.** Contenido vigente, revisado cada trimestre.

---

## 3. Público objetivo

### 3.1 Segmentos

| Segmento | Descripción | Rol en el modelo |
|---|---|---|
| **S1. Estudiante universitario (núcleo)** | 18–26 años, cualquier carrera (no solo tecnología), pregrado o recién egresado, curioso por la IA y con poca guía formal | Usuario principal, miembro de la comunidad |
| **S2. Estudiante emprendedor** | Ya tiene una idea o proyecto y quiere usar IA para lanzarlo | Miembro avanzado, candidato a programas intensivos |
| **S3. Mentores y profesionales** | Profesionales que aplican IA en negocios y quieren devolver a la comunidad | Mentores, ponentes, jurados |
| **S4. Empresas y aliados** | Empresas que buscan talento joven con habilidades de IA o quieren patrocinar | Patrocinio, retos reales, empleo |
| **S5. Universidades y centros de estudiantes** | Instituciones o agrupaciones estudiantiles que quieren complementar su oferta | Canal de distribución, alianzas |

**Geografía** `[SUPUESTO]` `[DR-2]`: arrancar en un país hispanohablante de América Latina con base local de Ricardo y abrir a la región en remoto. Confirmar país inicial.

### 3.2 Personas (borrador)

- **Valentina, 21, Administración.** Usa chatbots para tareas, pero no sabe aplicarlos a un negocio. Quiere destacar al buscar prácticas. *Necesita:* ruta clara, proyectos para su portafolio, certificado.
- **Diego, 23, Ingeniería.** Ya programa algo y quiere lanzar un producto con IA. *Necesita:* mentoría, compañeros de equipo, demo day, contacto con inversores o clientes.
- **Camila, 19, Comunicación.** Teme que la IA "le quite el trabajo". *Necesita:* perder el miedo, ver casos reales de su área, una comunidad que la acompañe.

Validar con entrevistas (10–15 estudiantes) antes del lanzamiento `[DR-3]`.

---

## 4. Propuesta de valor

**Frase guía (borrador):** *"Lo que tu universidad todavía no te enseña sobre IA, lo aprendes construyendo con nosotros."*

| Para el estudiante | Lo que ofrece Reborn | En lugar de |
|---|---|---|
| Saber qué herramientas usar y cómo | Rutas prácticas por área (negocios, marketing, desarrollo, creatividad, datos) | Tutoriales sueltos y desordenados |
| Tener algo que mostrar | Proyectos reales y portafolio verificable | Certificados de cursos que nadie revisa |
| No aprender solo | Comunidad activa, *cohorts* y mentores | Aprender aislado frente a una pantalla |
| Llegar a oportunidades | Retos con empresas, demo days, bolsa de oportunidades | Esperar al egreso |
| Hacerlo con criterio | Módulos de ética, privacidad y uso responsable | Uso improvisado o prohibido |

**Diferenciadores** `[DR-4]` (contrastar con la competencia que identifique el research): foco en negocio y no solo en tecnología; para cualquier carrera; en español y con casos de la región; aprendizaje por proyectos con empresas reales; precio accesible para estudiantes.

---

## 5. Programas y oferta

Escalera de valor, de gratis a intensivo:

| Nivel | Programa | Formato | Resultado para el estudiante | Precio orientativo |
|---|---|---|---|---|
| 0 | **Comunidad abierta** | Canal de comunidad, newsletter, contenidos y recursos | Entrar, perder el miedo, primeras herramientas | Gratis |
| 1 | **Reborn Sessions** | Talleres mensuales en vivo (online o en campus), 90 min, temáticos | Una habilidad concreta aplicada | Gratis o simbólico |
| 2 | **Bootcamp "IA para Negocios"** | *Cohort* de 6 semanas, 2 sesiones semanales + proyecto | Proyecto de portafolio + certificado Reborn | `[DR-5]` (rango estudiantil, `no-verificado`) |
| 3 | **Reborn Builders** | Programa de 10–12 semanas para equipos con idea, con mentoría y demo day | MVP lanzado y presentado a empresas o inversores | `[DR-5]` / becado por patrocinadores |
| 4 | **Retos con empresas (Challenges)** | Retos reales de empresas aliadas, 2–4 semanas | Experiencia real, premios, posible contratación | Gratis para estudiantes (paga la empresa) |
| — | **Reborn Campus** | Alianzas con universidades y centros de estudiantes para llevar los programas al campus | Acceso institucional | Convenio B2B |

**Temario base del Bootcamp** `[SUPUESTO]` (a refinar con el research de habilidades más demandadas `[DR-6]`):

1. Fundamentos: qué es y qué no es la IA generativa; límites, sesgos y ética.
2. Productividad con IA: investigación, escritura, análisis y presentaciones.
3. Prompting y diseño de flujos de trabajo con asistentes.
4. Automatización sin código: conectar herramientas y crear agentes simples.
5. Construir un producto con IA: de la idea al prototipo (no-code / low-code).
6. Modelo de negocio, validación y venta de soluciones con IA.
7. Demo y portafolio.

**Ruta por áreas** (fase 2): Marketing y contenido · Finanzas y datos · Desarrollo de producto · Diseño y creatividad · Emprendimiento.

---

## 6. Modelo de negocio

**Principio:** gratis para entrar, pago para profundizar, y las empresas financian una parte del acceso estudiantil.

| Fuente de ingreso | Descripción | Prioridad |
|---|---|---|
| **Programas pagos** (Bootcamp, Builders) | Precio estudiantil con becas parciales | Alta (año 1) |
| **Patrocinios corporativos** | Empresas patrocinan *cohorts*, eventos o becas a cambio de marca y acceso a talento | Alta |
| **Retos con empresas** | La empresa paga por plantear un reto y acceder a soluciones y talento | Media |
| **Alianzas con universidades** | Licencia de programas para el campus o acuerdos de créditos | Media (año 2) |
| **Membresía premium** `[SUPUESTO]` | Acceso a biblioteca, plantillas, sesiones de mentoría | Baja (validar demanda) |
| **Consultoría y formación corporativa** | Puente con la actividad de consultoría de Ricardo (estrategia e implementación de IA) | Oportunista |
| **Reclutamiento/colocación** | Comisión por contratación de talento formado | Baja (año 2+) |

**Estructura de costos principal:** contenido y facilitación, plataforma (web, comunidad, LMS ligero), marketing de captación, eventos, licencias de herramientas de IA para estudiantes.

**Forma jurídica** `[SUPUESTO]` `[DR-7]`: definir si empresa social, asociación sin fines de lucro con brazo comercial o empresa con impacto. Afecta a patrocinios, donaciones e impuestos. Decisión humana.

**Unit economics** `[DR-5]`: precio por programa, costo de adquisición por estudiante, tasa de conversión de comunidad gratuita a programa pago y punto de equilibrio por *cohort*. Se completan con el research y los primeros datos reales.

---

## 7. Objetivos y métricas

**North Star Metric:** *número de estudiantes que completan un proyecto con IA y lo publican en su portafolio* (mide aprendizaje real, no solo registros).

### 7.1 Objetivos a 12 meses `[SUPUESTO]` (cifras a calibrar con `[DR-8]`)

| Objetivo | KR (resultado clave) | Meta 6 meses | Meta 12 meses |
|---|---|---|---|
| O1. Construir la comunidad | Miembros registrados (lista + comunidad) | 500 | 2 000 |
| | Miembros activos al mes (participan en algo) | 25 % | 30 % |
| O2. Formar con resultados | Estudiantes que completan Bootcamp | 40 | 200 |
| | Tasa de finalización del Bootcamp | ≥ 70 % | ≥ 75 % |
| | Proyectos publicados (North Star) | 30 | 150 |
| O3. Conectar con el mercado | Empresas aliadas o patrocinadoras | 3 | 10 |
| | Retos con empresas realizados | 1 | 4 |
| O4. Sostenibilidad | Ingresos cubren costos operativos | 40 % | 100 % |
| O5. Satisfacción | NPS de programas | ≥ 50 | ≥ 60 |

### 7.2 Métricas de la web

| Métrica | Meta v1 |
|---|---|
| Conversión visita → registro (lista de espera/comunidad) | ≥ 5 % |
| Conversión página de programa → postulación | ≥ 3 % |
| Core Web Vitals (LCP, INP, CLS) | "Bueno" en móvil en el p75 |
| Accesibilidad | WCAG 2.2 AA (`standards/a11y/`) |
| Tráfico orgánico | Crecimiento mes a mes tras el lanzamiento del blog |

Instrumentación: analítica respetuosa con la privacidad (sin cookies de terceros si es posible) con eventos de conversión definidos en el plan.

---

## 8. La web

### 8.1 Objetivos de la v1

1. Explicar en 5 segundos qué es Reborn y para quién es.
2. Captar registros (comunidad/lista de espera) y postulaciones a programas.
3. Dar credibilidad (manifiesto, equipo, aliados, testimonios cuando existan).
4. Atraer empresas, mentores y universidades con un canal propio.
5. Ser la base de contenido (blog/recursos) para SEO y comunidad.

### 8.2 Mapa del sitio

```text
/                       Inicio
├── /manifiesto         Por qué existimos (problema, visión, valores)
├── /programas          Escalera de programas
│   ├── /programas/bootcamp-ia-negocios
│   ├── /programas/builders
│   └── /programas/sessions          (calendario de talleres)
├── /comunidad          Cómo funciona, normas, cómo unirse
├── /retos              Retos con empresas (activos y pasados)
├── /recursos           Blog, guías, herramientas recomendadas
│   └── /recursos/[slug]
├── /eventos            Próximos eventos y demo days
├── /aliados            Para empresas, mentores y universidades (formulario B2B)
├── /nosotros           Equipo y mentores
├── /unete              Registro / lista de espera (CTA principal)
├── /contacto
├── /faq
└── /legal/privacidad · /legal/terminos · /legal/cookies
```

### 8.3 Página de inicio (estructura)

1. **Hero:** promesa + CTA "Únete gratis" + CTA secundario "Ver programas".
2. **El problema:** la brecha universidad ↔ mundo de la IA (1–2 datos con fuente).
3. **Qué hacemos:** aprender, construir, conectar (3 pilares).
4. **Programas:** tarjetas de la escalera de valor.
5. **Cómo funciona:** 3–4 pasos, de unirse a demo day.
6. **Prueba social:** aliados, mentores, testimonios (se activa cuando existan; vacío elegante mientras tanto).
7. **Para empresas y universidades:** bloque con CTA propio.
8. **Recursos destacados.**
9. **FAQ breve** y **CTA final**.

### 8.4 Funcionalidades por fase

| Fase | Funcionalidad | Notas |
|---|---|---|
| v1 (MVP) | Páginas estáticas de contenido, formulario de registro, formulario B2B, newsletter, blog en MDX, SEO técnico, analítica, páginas legales | Sin cuentas de usuario |
| v1.1 | Calendario de eventos, página de postulación a programas, testimonios | Contenido editable |
| v2 | Área de miembros (login), perfil y portafolio público de proyectos, CMS headless | Escala a SDD: auth + datos personales |
| v3 | Pagos de programas, panel para empresas (retos), asistente de IA de orientación ("¿qué programa me conviene?") | Escala a SDD: pagos; prompt contract para el asistente |

### 8.5 Stack propuesto (a confirmar con `stack`, HITL)

Indicado por el encargo: **Next.js + Vercel**. Encaja con la columna "Pro/escalable" de `stacks/cases/landing-marketing.md` y deja camino a v2/v3 (área de miembros, pagos, IA).

| Capa | Propuesta | Alternativa |
|---|---|---|
| Frontend | Next.js (App Router, rama 16.x vigente, versión exacta al hacer el scaffold) [^nextjs-blog] + TypeScript + Tailwind CSS | Astro (si la web se queda en contenido puro) |
| Contenido | MDX en el repo (v1) → CMS headless (v2) | Notion como CMS ligero |
| Formularios | Route Handler de Next.js + proveedor de email/lista + protección anti-spam | Servicio de formularios externo |
| Comunidad | Plataforma de chat de comunidad (categoría, a elegir) | — |
| Hosting | Vercel (Hobby para desarrollo; plan Pro al lanzar si el uso es comercial, revisar términos vigentes) [^vercel-pricing] | Cloudflare Pages |
| Analítica | Analítica sin cookies de terceros | — |
| Auth (v2) | Proveedor de identidad gestionado | — |
| Pagos (v3) | Checkout hospedado de una pasarela con cobertura en el país elegido `[DR-2]` | — |

**Decisión pendiente de Ricardo:** confirmar Next.js + Vercel (ya indicado) y elegir proveedores de email/lista, comunidad y analítica en la sesión de `stack`.

### 8.6 Requisitos transversales

- **Rendimiento:** Core Web Vitals "bueno" en móvil; imágenes optimizadas; mayoría de páginas estáticas.
- **Accesibilidad:** WCAG 2.2 AA; contraste, foco visible, navegación por teclado.
- **SEO:** metadatos por página, Open Graph, sitemap, robots, datos estructurados (Organization, Event, Course).
- **Privacidad y datos personales:** registro de estudiantes = datos personales. Consentimiento explícito, finalidad declarada, política de privacidad conforme a la ley del país elegido `[DR-2]`, minimización (solo nombre, email, universidad, carrera, país), sin secretos en el repo (`.env.example`). Este módulo escala a **SDD con revisión humana** (regla de metodología ABM).
- **Mobile-first:** la mayor parte del público llegará desde el móvil y redes sociales.
- **Superficie agéntica (Contrato ADS):** `ads.yaml`, `llms.txt` del sitio y contenido estructurado legible por agentes; nivel de contrato según ceremonia.

### 8.7 Marca e identidad (dependencia)

No existe marca. Se necesita, en paralelo a la base técnica: nombre final y dominio, logotipo, paleta, tipografía, tono de voz y fotografía/ilustración. Entregable: `style_guide` (design doc LIGHT del perfil). **Dominio:** su compra es un pago, requiere aprobación humana.

---

## 9. Plan ABM: metodología y unidades

### 9.1 Metodología por módulo (propuesta para `methodology-map.md`)

| Módulo | Modo | Motivo |
|---|---|---|
| Páginas de contenido (inicio, manifiesto, programas, etc.) | VIBE / IDD | Bajo riesgo, reversible |
| Blog/recursos (MDX) | IDD | Contenido, sin datos sensibles |
| Formulario de registro y newsletter | **SDD** + revisión humana | Datos personales |
| Formulario B2B | IDD | Datos de contacto profesional, bajo volumen |
| Área de miembros (v2) | **SDD** + revisión humana | Auth + datos personales |
| Pagos (v3) | **SDD** + revisión humana | Pagos |
| Asistente de orientación con IA (v3) | SPDD / AIDD + `prompt-contract` | Componente LLM |

### 9.2 Unidades de trabajo propuestas (v1)

| ID | Tipo | Unidad | Milestone |
|---|---|---|---|
| FU-01 | FU | Scaffold Next.js + TypeScript + Tailwind, lint, CI, preview en Vercel | M1 Base |
| FU-02 | FU | Design system básico (tokens de marca, componentes: botón, tarjeta, sección, formulario) | M1 Base |
| FU-03 | FU | Capa de contenido MDX + SEO base (metadatos, sitemap, OG) | M1 Base |
| DU-01 | DU | Inicio completo con CTA | M2 Páginas |
| DU-02 | DU | Manifiesto + Nosotros | M2 Páginas |
| DU-03 | DU | Programas (índice + 3 fichas) | M2 Páginas |
| DU-04 | DU | Registro "Únete" (formulario + email de confirmación + consentimiento) | M3 Captación |
| DU-05 | DU | Aliados (formulario B2B) + Contacto | M3 Captación |
| DU-06 | DU | Recursos/blog con 3 artículos iniciales | M4 Contenido |
| DU-07 | DU | FAQ + páginas legales | M4 Contenido |
| DU-08 | DU | Analítica y eventos de conversión | M5 Lanzamiento |
| DU-09 | DU | QA (a11y, rendimiento, seguridad) y publicación en producción **(aprobación humana)** | M5 Lanzamiento |

Tras cada milestone: `review` con revisor independiente.

---

## 10. Roadmap

| Fase | Horizonte `[SUPUESTO]` | Entregables clave |
|---|---|---|
| **F0. Descubrimiento** | Semanas 1–2 | Deep research de mercado, 10–15 entrevistas a estudiantes, decisión de país, nombre y dominio |
| **F1. Marca + base técnica** | Semanas 2–4 | Identidad visual y tono, scaffold, design system, textos de la home |
| **F2. Web v1 y lista de espera** | Semanas 4–7 | Sitio publicado con registro, programas y blog |
| **F3. Piloto** | Meses 2–3 | Primera Reborn Session + primera *cohort* piloto del Bootcamp (20–30 estudiantes), primeros aliados |
| **F4. Validación y ajuste** | Meses 4–6 | Testimonios, métricas, ajuste de precios y temario, web v1.1 (eventos, postulaciones) |
| **F5. Escala** | Meses 6–12 | Builders + demo day, retos con empresas, alianzas con universidades, web v2 (miembros y portafolios) |

---

## 11. Riesgos

| # | Riesgo | Prob. | Impacto | Mitigación |
|---|---|---|---|---|
| R1 | Mercado saturado de cursos de IA; diferenciación débil | Alta | Alto | Foco en proyectos reales, negocio, comunidad y región `[DR-4]` |
| R2 | Baja disposición de pago del estudiante | Alta | Alto | Modelo freemium, becas financiadas por empresas, precio estudiantil `[DR-5]` |
| R3 | Contenido obsoleto rápido | Alta | Medio | Revisión trimestral del temario; enseñar criterio por encima de herramientas concretas |
| R4 | Comunidad que no se activa (registros sin participación) | Media | Alto | Ritual mensual (Sessions), embajadores por universidad, retos cortos |
| R5 | Dependencia del fundador | Alta | Alto | Red de mentores, facilitadores formados, documentación de procesos |
| R6 | Cumplimiento de datos personales (menores de edad posibles, leyes locales) | Media | Alto | Política de privacidad, consentimiento, edad mínima declarada, SDD en formularios `[DR-2]` |
| R7 | Recelo de universidades ("competencia") | Media | Medio | Posicionarse como complemento; ofrecer alianzas y uso en campus |
| R8 | Uso de IA percibido como trampa académica | Media | Medio | Módulo de ética y honestidad académica; mensaje de uso responsable |
| R9 | Costo de herramientas de IA para estudiantes | Media | Medio | Priorizar planes gratuitos y educativos; acuerdos con proveedores |
| R10 | Sobre-construir la web antes de validar | Media | Medio | v1 mínima centrada en captación; funcionalidades de v2/v3 solo con tracción |

---

## 12. Supuestos y preguntas abiertas para Ricardo

1. **País inicial** y si el foco es una ciudad/universidad concreta o online en toda la región.
2. **Forma jurídica** y si habrá socios o equipo fundador además de Ricardo.
3. **Nombre definitivo** ("Reborn Community") y dominio deseado.
4. **Primer programa a lanzar:** ¿Bootcamp pago o Sessions gratuitas para construir la comunidad primero?
5. **Plataforma de comunidad** preferida (si ya hay un grupo existente).
6. **Rango de precios** que se considera aceptable para estudiantes.
7. **Aliados ya disponibles** (empresas, universidades o mentores de la red de Ricardo).
8. **Ceremonia:** confirmar `mvp` para la v1 (propuesto) o mantener `producto`.

---

## 13. Dependencias del deep research

El hilo de investigación de mercado debe aportar:

| Código | Pregunta | Se usa en |
|---|---|---|
| DR-1 | Tamaño de la brecha de formación en IA en universidades de la región; datos citables | §1, home |
| DR-2 | País inicial recomendado; ley de protección de datos aplicable; pasarelas de pago disponibles | §3, §8.5, §8.6, R6 |
| DR-3 | Necesidades, miedos y motivaciones de estudiantes (encuestas existentes) | §3.2 |
| DR-4 | Competidores y alternativas (bootcamps, comunidades, programas de universidades o big tech) y huecos de mercado | §4, R1 |
| DR-5 | Precios de referencia y disposición de pago; modelos de financiación por empresas | §5, §6, R2 |
| DR-6 | Habilidades de IA más demandadas por empleadores para perfiles junior | §5 temario |
| DR-7 | Formas jurídicas adecuadas y opciones de financiación (becas, fondos de impacto) | §6 |
| DR-8 | *Benchmarks* de comunidades similares (crecimiento, activación, finalización) | §7 |

Cuando el research esté disponible, se actualiza este documento (sube a v0.2) y se reemplazan las marcas `[DR-n]`.

---

## 14. Siguientes pasos

1. **Ricardo** revisa este documento y responde a las preguntas de §12 (puede ser en bloque).
2. Incorporar resultados del deep research (§13) → v0.2.
3. Ejecutar `init-project`: fijar perfil `software-app`, ceremonia, `methodology-map.md` y llenar `implementation/task_tracker.md` con las unidades de §9.2.
4. Sesión `stack` (HITL): confirmar Next.js + Vercel y elegir proveedores de email, comunidad y analítica.
5. En paralelo: brief de marca (identidad, tono, textos de la home).
6. Arrancar M1 (FU-01 a FU-03) en una rama; previews en Vercel. La publicación en producción y la compra de dominio esperan aprobación.

---

[^wef-foj-2025]: World Economic Forum, *Future of Jobs Report 2025*, nota de prensa (enero 2025).
[^wef-foj-2025-skills]: World Economic Forum, *Future of Jobs Report 2025*, cap. "Skills outlook".
[^unam-gaceta-ia]: Gaceta UNAM, "La inteligencia artificial ya forma parte de su vida académica".
[^google-latam-unis]: Google Blog (es-419), "¿Cómo están integrando las universidades de América Latina la inteligencia artificial?".
[^nextjs-blog]: Next.js Blog; la rama vigente a diciembre de 2026 es 16.x. La versión exacta se fija con el scaffold.
[^vercel-pricing]: Vercel, página de precios; revisar condiciones de uso comercial del plan Hobby antes del lanzamiento.
