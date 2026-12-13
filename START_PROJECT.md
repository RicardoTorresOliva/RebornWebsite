---
type: Intent
title: "Encargo del ADS: Reborn Community (web y proyecto)"
description: Documento de arranque de Reborn Community — visión, público, oferta, negocio, métricas, web, roadmap y riesgos; lo lee init-project.
tags: [encargo, init-project, reborn-community, start-project]
status: draft
generated: { by: claude-code/web, at: 2026-12-13T15:40:00Z }
stale_after: 2027-03-13T00:00:00Z
sources:
  - id: research-reborn
    resource: docs/analysis/research-reborn.md
    title: Deep research del proyecto — Formación en IA para universitarios (Perú y LatAm), 2026-12-13
  - id: dec-2024
    resource: https://campustechnology.com/articles/2024/08/28/survey-86-of-students-already-use-ai-in-their-studies.aspx
    title: Digital Education Council — Global AI Student Survey 2024 (vía Campus Technology)
  - id: gestion-2025
    resource: https://gestion.pe/peru/ia-y-los-jovenes-en-educacion-superior-uno-de-cada-dos-no-se-siente-preparado-para-los-desafios-que-presenta-la-tecnologia-noticia/
    title: Gestión — Uno de cada dos universitarios no se siente preparado para la IA (2025)
  - id: wef-foj-2025
    resource: https://www.weforum.org/press/2025/01/future-of-jobs-report-2025-78-million-new-job-opportunities-by-2030-but-urgent-upskilling-needed-to-prepare-workforces/
    title: WEF — Future of Jobs Report 2025 (nota de prensa)
  - id: wef-latam-2025
    resource: https://weforum.org/stories/2025/04/the-future-of-jobs-in-latin-america-and-the-caribbean-digital-skills-gap-must-close-quickly-to-satisfy-evolving-employer-demands
    title: WEF — The future of jobs in Latin America and the Caribbean (2025)
  - id: ms-wti-2024
    resource: https://news.microsoft.com/source/2024/05/08/microsoft-and-linkedin-release-the-2024-work-trend-index-on-the-state-of-ai-at-work/
    title: Microsoft y LinkedIn — 2024 Work Trend Index
  - id: pwc-2025
    resource: https://www.pwc.com/id/en/media-centre/press-release/2025/english/ai-linked-to-fourfold-productivity-growth-and-56-percent-wage-premium-jobs-grow-despite-automation-pwc-2025-global-ai-jobs-barometer.html
    title: PwC — 2025 Global AI Jobs Barometer
  - id: axpen-2026
    resource: https://gestion.pe/economia/empresas-peruanas-priorizan-uso-de-la-ia-pero-mas-de-la-mitad-aun-con-avances-limitados-que-les-falta-noticia/
    title: Gestión / Axpen — Empresas peruanas priorizan uso de la IA (2026)
  - id: cepal-ilia-2025
    resource: https://www.cepal.org/es/notas/ilia-2025-se-consolida-como-instrumento-diseno-politicas-inteligencia-artificial-la-region
    title: CEPAL — ILIA 2025
  - id: oit-2025
    resource: https://news.un.org/es/story/2025/12/1540898
    title: Noticias ONU / OIT — Panorama Laboral 2025
  - id: pe-datos
    resource: https://www.gob.pe/institucion/anpd/normas-legales/6554453-16-2024-jus
    title: Perú — D.S. 016-2024-JUS, Reglamento de la Ley 29733 de Protección de Datos Personales
  - id: pe-ia
    resource: https://www.gob.pe/institucion/pcm/normas-legales/7133522-115-2025-pcm
    title: Perú — D.S. 115-2025-PCM, Reglamento de la Ley que promueve el uso de la IA
  - id: kom-pagos
    resource: https://kom.pe/pasarelas-pago-tienda-virtual-peru-2026/
    title: KOM — Pasarelas de pago en Perú 2026
  - id: platzi-pricing
    resource: https://platzi.com/pricing
    title: Platzi — Precios
  - id: bid-bootcamps
    resource: https://publications.iadb.org/en/node/36038
    title: BID — Los bootcamps en acción (2025)
  - id: nextjs-blog
    resource: https://nextjs.org/blog
    title: Next.js — Blog (versión vigente)
  - id: vercel-pricing
    resource: https://vercel.com/pricing
    title: Vercel — Pricing
---

# Start Project — Reborn Community

> **Estado:** borrador **v0.2** para revisión de Ricardo. Integra el deep research del proyecto [^research-reborn]. Sustituye la plantilla de encargo de ABM; `init-project` lo usa como entrada.
> **Ubicación:** este es el encargo maestro del proyecto. El código del ADS (la web) vive en `site/`, y su `site/START_PROJECT.md` apunta a este documento para no duplicarlo.
> **Convenciones:** `[DR-n]` = respuesta del deep research, con su estado de verificación (tabla en §13). `[SUPUESTO]` = default elegido en modo turbo, reversible y pendiente de confirmar. `no-verificado` = dato sin fuente oficial comprobada.

---

## 0. Ficha del encargo (campos ABM)

| Campo | Valor |
|---|---|
| **Tipo de ADS** | App web — sitio de comunidad y marketing con captación (landing + contenido + formularios), evolucionable a plataforma de miembros |
| **Perfil ABM** | `software-app`, variante "sitio de contenido" (`stacks/cases/landing-marketing.md`) |
| **Ceremonia** | `mvp` para la v1 de la web `[SUPUESTO]` (el repo trae `producto` por defecto; se propone bajar a `mvp` hasta validar tracción) |
| **Modo** | `turbo`: lo reversible avanza; publicación en producción, dominio, pagos y envíos a terceros requieren aprobación humana (bloqueante b) |
| **Mercado inicial** | **Perú (Lima)**, presencial + online; apertura a Latinoamérica después `[DR-2]` (recomendación del research, a confirmar) |
| **Idioma** | Español (es-PE / es-419). Inglés en una fase posterior `[SUPUESTO]` |
| **Responsable humano** | Ricardo (fundador; consultoría en estrategia e implementación de IA) |
| **Repositorio** | `RicardoTorresOliva/RebornWebsite` |
| **Punto de partida** | Desde cero: no existe marca, textos ni web previa |

---

## 1. Contexto y problema

**El problema.** La IA está cambiando cómo se crean empresas, cómo se trabaja y qué habilidades se pagan. Las universidades actualizan sus mallas en ciclos de cinco años; la tecnología cambia cada mes. El estudiante ya usa IA, pero nadie le enseña a convertir ese uso en una habilidad profesional ni en un negocio.

**Evidencia** `[DR-1]` (verificado):

- **Uso alto, preparación baja.** El 86 % de los universitarios usa IA en sus estudios, pero el 58 % siente que no tiene conocimientos suficientes, el 48 % no se siente preparado para un trabajo con IA y el 72 % pide a su universidad más formación en IA (3.839 estudiantes, 16 países) [^dec-2024]. En Perú se resumió como "uno de cada dos no se siente preparado" [^gestion-2025].
- **El mercado ya lo exige.** El 66 % de los líderes no contrataría a alguien sin habilidades de IA y solo el 39 % de quienes la usan recibió formación de su empresa [^ms-wti-2024]. Los empleos que piden IA pagan en promedio un 56 % más [^pwc-2025]. *IA y big data* es la habilidad de más rápido crecimiento hacia 2030 [^wef-foj-2025].
- **Perú: demanda sin talento.** El 94 % de los ejecutivos peruanos tiene dificultades para encontrar personal calificado, más de la mitad cree que su equipo no está listo para aprovechar la IA y el 52 % la prioriza en los próximos 12 meses [^axpen-2026].
- **La región adopta rápido pero invierte poco.** América Latina capta solo el 1,12 % de la inversión global en IA; la escasez de formación avanzada es una brecha central. Perú figura como "Adoptante" en el ILIA 2025 [^cepal-ilia-2025].
- **Empleo juvenil frágil.** En la región, el desempleo juvenil es casi el triple que el adulto y la informalidad afecta al 56 % de los jóvenes ocupados [^oit-2025].
- **La oportunidad es emprender.** El 99,2 % de las empresas peruanas son micro o pequeñas (MYPEs): necesitan implementar IA y no tienen quién lo haga [^research-reborn].

**La consecuencia.** Una brecha entre los pocos estudiantes que aprenden por su cuenta a construir con IA y la mayoría, que egresa sin criterio, herramientas ni portafolio para competir o emprender.

---

## 2. Visión, misión, posicionamiento y valores

**Visión.** Una generación de universitarios peruanos y latinoamericanos que no espera a que su institución se actualice: usa la IA para crear empresas, empleos y soluciones reales.

**Misión.** Dar a jóvenes universitarios de cualquier carrera los conocimientos, herramientas, red y práctica para entrar al mundo de los negocios con IA, aprendiendo con proyectos reales.

**Posicionamiento** `[DR-4]`:

> **Reborn Community: aprende IA construyendo negocios reales, con otros universitarios que van en serio.**

Ni academia ni otro curso online: un puente práctico entre la universidad y el nuevo mercado, con proyectos para clientes reales (MYPEs), pares y mentores.

**Nombre y concepto.** *Reborn* = renacer profesional: el estudiante "renace" como constructor en la era de la IA. El tono transmite energía, pertenencia y acción, no miedo a ser reemplazado.

**Cuatro pilares** [^research-reborn]:

1. **Aprender:** fluidez en IA aplicada a la carrera.
2. **Construir:** proyectos reales, idealmente para un cliente real.
3. **Emprender:** lanzar un servicio o una startup con IA.
4. **Conectar:** comunidad, mentores, oportunidades y portafolio verificable.

**Valores propuestos** `[SUPUESTO]`:

1. **Construir antes que memorizar.** Cada aprendizaje termina en algo que funciona.
2. **Comunidad sobre competencia.** Se aprende en público y se comparte lo que funciona.
3. **Criterio y ética.** IA responsable: privacidad, sesgos, honestidad académica y la normativa peruana de IA [^pe-ia].
4. **Acceso.** Barreras económicas mínimas; herramientas gratuitas o de bajo costo primero; becas.
5. **Siempre al día.** Contenido revisado cada mes, no cada cinco años.

---

## 3. Público objetivo

### 3.1 Segmentos

| Segmento | Descripción | Rol en el modelo |
|---|---|---|
| **S1. Universitario (núcleo)** | 18–25 años, cualquier carrera, sobre todo de los últimos ciclos, que siente que su universidad no lo prepara para la IA | Usuario principal, miembro |
| **S2. Recién egresado y estudiante de instituto** | 0–2 años de egreso, o estudiante de educación técnica | Usuario secundario |
| **S3. Estudiante emprendedor** | Ya tiene una idea o quiere vender servicios de IA | Miembro avanzado (ruta Emprender) |
| **S4. MYPEs** | Micro y pequeñas empresas que necesitan automatizar atención, ventas, contabilidad o marketing | Clientes de proyectos reales |
| **S5. Empresas, mentores y empresas de IA** | Buscan talento joven, patrocinan o quieren llegar a desarrolladores jóvenes | Patrocinio, retos, mentoría, empleo |
| **S6. Universidades e institutos** | Quieren complementar su oferta | Canal de distribución, alianzas B2B2C |

### 3.2 Rutas profesionales que habilita Reborn [^research-reborn]

1. **Profesional aumentado con IA** (cualquier carrera): la ruta más grande.
2. **Implementador o automatizador** de IA para MYPEs y áreas de empresas.
3. **Builder o fundador** de un producto o startup con IA.
4. **Especialista técnico** (ML, datos): la más pequeña, y la que mejor cubren las universidades.

### 3.3 Personas (borrador)

- **Valentina, 21, Administración (UPC).** Usa chatbots para tareas, pero no sabe aplicarlos a un negocio. Quiere destacar para conseguir prácticas. *Necesita:* una ruta clara, proyectos para su portafolio y un certificado con proyecto.
- **Diego, 23, Ingeniería (UNI).** Ya programa algo y quiere vender automatizaciones a negocios locales. *Necesita:* clientes reales, mentoría, compañeros de equipo y un demo day.
- **Camila, 19, Comunicación (PUCP).** Teme que la IA "le quite el trabajo". *Necesita:* perder el miedo, ver casos de su área y una comunidad que la acompañe.

Las universidades son ejemplos ilustrativos. Faltan datos locales `[DR-3]`: validar con una encuesta a 100–200 universitarios de Lima y 10–15 entrevistas antes del lanzamiento.

---

## 4. Propuesta de valor y competencia

| Para el estudiante | Lo que ofrece Reborn | En lugar de |
|---|---|---|
| Saber qué herramientas usar y cómo | Ruta base práctica: asistentes, prompting, automatización sin código, agentes, datos, uso responsable | Tutoriales sueltos |
| Tener algo que mostrar | Proyectos para clientes reales y portafolio verificable ("prueba de trabajo") | Certificados que nadie revisa |
| No aprender solo | Comunidad de pares, cohortes y mentores | Aprender aislado frente a una pantalla |
| Ganar dinero o empleo | Proyectos pagados con MYPEs, retos con empresas, bolsa de oportunidades | Esperar al egreso |
| Hacerlo con criterio | Ética, privacidad y ley peruana de IA | Uso improvisado o prohibido |

**Competencia y referentes** `[DR-4]` (verificado):

| Referente | Qué hace | Qué aprende Reborn |
|---|---|---|
| Platzi y cursos gratuitos de big tech | Catálogo de cursos y certificados | No competir en catálogo: curar contenido y aplicarlo |
| Laboratoria / Henry | Bootcamps de empleabilidad | Lo que funciona: selección, mentores de la industria, comunidad y red de empleadores [^bid-bootcamps] |
| AI Tinkerers Lima, Global AI Lima, AI Salon Lima | Comunidades de profesionales, más técnicas | Formato *demo night*; posibles aliados |
| Buildspace (cerró en 2024) | Cohortes de 6 semanas, construir en público | La mecánica funciona, pero necesita ingresos propios |
| lablab.ai | Hackatones online patrocinados | Hackatones como motor de crecimiento e ingresos |
| Incubadoras universitarias (UTEC Ventures, Pre-IncUVa) | Programas cortos para fundadores | Aliados naturales para la ruta Emprender |

**Hueco de mercado:** nadie en Perú combina (a) universitarios de cualquier carrera, (b) IA aplicada a negocios, (c) proyectos con clientes reales y (d) comunidad de pares con identidad [^research-reborn].

---

## 5. Programas y oferta

Escalera de valor, de gratis a intensivo:

| Nivel | Programa | Formato | Resultado | Precio |
|---|---|---|---|---|
| 0 | **Comunidad abierta** | Grupo de WhatsApp o servidor de Discord, newsletter, guías | Entrar, perder el miedo, primeras herramientas | Gratis |
| 1 | **Reborn Sessions + Demo Nights** | Taller práctico mensual (presencial en Lima y online) y noche de demos | Una habilidad concreta y ver lo que construyen otros | Gratis o simbólico |
| 2 | **Hackatones Reborn** | 1–2 días, con retos de empresas patrocinadoras | Proyecto rápido, premios, visibilidad | Gratis (paga el patrocinador) |
| 3 | **Reborn Build (cohorte)** | 4–6 semanas, 2 sesiones por semana, proyecto para un cliente real (MYPE), mentores, demo day | Proyecto en portafolio y certificado con proyecto | Accesible, con becas `[DR-5]` |
| 4 | **Reborn Founders** | 8–10 semanas para lanzar un servicio o una startup: validación, primeras ventas, precios; conexión con incubadoras | Servicio o MVP con primeros clientes | `[DR-5]` / becado por patrocinadores |
| — | **Membresía Reborn** | Comunidad privada, biblioteca, oficina de proyectos con MYPEs, descuentos en herramientas | Acceso continuo a proyectos y oportunidades | `[DR-5]` |
| — | **Reborn Campus** | Talleres o programas para alumnos de universidades e institutos | Acceso institucional | Convenio B2B2C |

**Temario base de Reborn Build** `[DR-6]` (verificado):

1. Fundamentos y uso responsable: límites, sesgos, privacidad y ley peruana de IA.
2. Asistentes y prompting avanzado aplicados a tu carrera.
3. Automatización sin código e integración de herramientas.
4. Agentes simples para tareas de negocio (atención, ventas, back-office).
5. Datos para decidir: análisis y visualización con IA.
6. Del problema del cliente a la solución: discovery con una MYPE real.
7. Precio, propuesta y venta de un servicio de IA.
8. Demo day y portafolio.

Transversal: pensamiento creativo, resiliencia y liderazgo, las habilidades humanas más pedidas por los empleadores de la región [^wef-latam-2025].

---

## 6. Modelo de negocio

**Principio:** gratis para entrar, pago para profundizar, y las empresas financian parte del acceso. *Lección de Buildspace:* una comunidad gratuita crece rápido, pero sin ingresos propios no sobrevive, así que hay que diversificar desde el inicio.

| Fuente de ingreso | Descripción | Prioridad |
|---|---|---|
| **Cohortes pagadas** (Build, Founders) | Precio estudiantil con becas parciales | Alta (año 1) |
| **Patrocinios** de hackatones y eventos | Empresas de IA, cloud y tecnología | Alta (año 1) |
| **Proyectos para MYPEs** | Reborn intermedia y cobra una comisión; los miembros ganan dinero mientras aprenden | Alta (año 1, piloto) |
| **Alianzas B2B2C** con universidades e institutos | Talleres o programas para sus alumnos | Media (año 1–2) |
| **Membresía** | Suscripción accesible | Media (validar demanda) |
| **Reclutamiento** | Empresas que contratan talento formado | Baja (año 2+) |
| **Consultoría y formación corporativa** | Puente con la actividad de consultoría de Ricardo | Oportunista |
| **Fondos públicos y becas** | ProInnóvate / Startup Perú (convocatorias 2026 de hasta ~S/150 mil, `no-verificado`) | Oportunista |

**Precios** `[DR-5]` (no verificado): la referencia de mercado es Platzi Expert a US$199/año y Basic a US$49/mes [^platzi-pricing]. Hipótesis: nivel gratuito, cohortes de pago accesibles y becas financiadas por empresas. **Se valida con la encuesta de F0** antes de publicar precios.

**Forma jurídica** `[DR-7]` (no verificado): asociación sin fines de lucro, SAC/SACS o un modelo híbrido (asociación + empresa). Afecta a patrocinios, donaciones, facturación e impuestos. **Decisión de Ricardo con un abogado o contador.**

**Estructura de costos principal:** facilitación y contenido, plataforma (web, comunidad), marketing de captación, eventos en Lima, licencias de herramientas de IA y comisiones de la pasarela de pago.

---

## 7. Objetivos y métricas

**North Star Metric:** *estudiantes que entregan un proyecto real con IA y lo publican en su portafolio.*

### 7.1 Objetivos a 12 meses `[SUPUESTO]` (calibrar tras el piloto; referentes en `[DR-8]`)

| Objetivo | KR (resultado clave) | Meta 6 meses | Meta 12 meses |
|---|---|---|---|
| O1. Construir la comunidad | Miembros registrados (lista + comunidad) | 500 | 2 000 |
| | Asistentes por evento mensual | 40 | 100 |
| O2. Formar con resultados | Estudiantes que completan Reborn Build | 40 | 200 |
| | Tasa de finalización de cohorte | ≥ 70 % | ≥ 75 % |
| | Proyectos entregados (North Star) | 30 | 150 |
| | % de proyectos con cliente real | ≥ 30 % | ≥ 50 % |
| O3. Impacto en la carrera | Miembros con ingresos, prácticas o empleo gracias a Reborn | 10 | 60 |
| O4. Conectar con el mercado | Empresas aliadas o patrocinadoras | 3 | 10 |
| | Hackatones o retos realizados | 1 | 4 |
| O5. Sostenibilidad | Ingresos sobre costos operativos | 40 % | 100 % |
| O6. Satisfacción | NPS de programas | ≥ 50 | ≥ 60 |

### 7.2 Métricas de la web

| Métrica | Meta v1 |
|---|---|
| Conversión visita → registro (lista o comunidad) | ≥ 5 % |
| Conversión página de programa → postulación | ≥ 3 % |
| Core Web Vitals (LCP, INP, CLS) | "Bueno" en móvil en el p75 |
| Accesibilidad | WCAG 2.2 AA (`standards/a11y/`) |
| Tráfico orgánico | Crecimiento mes a mes tras lanzar el blog |

Instrumentación: analítica respetuosa con la privacidad (sin cookies de terceros si es posible), con eventos de conversión definidos en el plan.

---

## 8. La web

### 8.1 Objetivos de la v1

1. Explicar en 5 segundos qué es Reborn y para quién es.
2. Captar registros (comunidad o lista) e inscripciones a la próxima cohorte o evento.
3. Dar credibilidad: el problema con datos, el manifiesto, el equipo y los aliados (y más adelante, proyectos de miembros).
4. Atraer a MYPEs, empresas, mentores y universidades con un canal propio.
5. Ser la base de contenido (blog o recursos) para SEO y comunidad.

### 8.2 Mapa del sitio

```text
/                       Inicio
├── /por-que            Por qué Reborn: el problema con datos, visión, manifiesto
├── /programas          Escalera de programas y rutas (Aprender → Construir → Emprender → Conectar)
│   ├── /programas/build
│   ├── /programas/founders
│   └── /programas/hackatones
├── /eventos            Sessions, Demo Nights, hackatones, demo days
├── /proyectos          Proyectos de miembros (se activa con el primer cohort; vacío elegante antes)
├── /comunidad          Cómo funciona, normas, cómo unirse
├── /empresas           Para MYPEs (pide un proyecto), empresas (patrocina, contrata), universidades (alianzas), mentores
├── /recursos           Blog, guías, herramientas recomendadas
│   └── /recursos/[slug]
├── /nosotros           Equipo y mentores
├── /unete              Registro (CTA principal)
├── /faq
└── /legal/privacidad · /legal/terminos · /legal/cookies
```

### 8.3 Página de inicio (estructura)

1. **Hero:** *"Tu universidad no te está preparando para la IA. Nosotros sí."* CTA "Únete gratis" y CTA secundario "Próxima cohorte".
2. **El problema:** "1 de cada 2 universitarios no se siente preparado para la IA" [^dec-2024] y la demanda de las empresas peruanas [^axpen-2026].
3. **Los cuatro pilares:** Aprender, Construir, Emprender, Conectar.
4. **Programas:** tarjetas de la escalera de valor.
5. **Cómo funciona:** unirse → evento → cohorte con cliente real → demo day.
6. **Prueba social:** aliados, mentores y demos de proyectos (se activa cuando existan).
7. **Para empresas, MYPEs y universidades:** bloque con CTA propio.
8. **Próximos eventos.**
9. **Recursos destacados**, **FAQ breve** y **CTA final**.

### 8.4 Funcionalidades por fase

| Fase | Funcionalidad | Notas |
|---|---|---|
| v1 (MVP) | Páginas de contenido, registro, formulario para empresas y MYPEs, newsletter, enlace a la comunidad, blog en MDX, SEO técnico, analítica, páginas legales | Sin cuentas de usuario |
| v1.1 | Calendario de eventos, inscripción a cohortes, galería de proyectos | Contenido editable |
| v2 | Área de miembros (login), perfil y portafolio público, oficina de proyectos con MYPEs, CMS headless | Escala a SDD: auth + datos personales |
| v3 | Pagos de cohortes y membresía, panel para empresas, asistente de IA de orientación ("¿qué ruta me conviene?") | Escala a SDD: pagos; `prompt-contract` para el asistente |

### 8.5 Stack propuesto (a confirmar con `stack`, HITL)

Indicado por el encargo: **Next.js + Vercel**. Encaja con la columna "Pro/escalable" de `stacks/cases/landing-marketing.md` y deja camino a v2 y v3.

| Capa | Propuesta | Alternativa |
|---|---|---|
| Frontend | Next.js (App Router, rama 16.x vigente; versión exacta al hacer el scaffold) [^nextjs-blog] + TypeScript + Tailwind CSS | Astro (si la web se queda en contenido puro) |
| Contenido | MDX en el repo (v1) → CMS headless (v2) | Notion como CMS ligero |
| Formularios | Route Handler de Next.js + proveedor de email o lista + anti-spam | Servicio de formularios externo |
| Comunidad | WhatsApp (canal o comunidad) o Discord `[DR-3]`: elegir según dónde ya está el público | — |
| Hosting | Vercel (Hobby para desarrollo; Pro al lanzar si el uso es comercial, revisar términos vigentes) [^vercel-pricing] | Cloudflare Pages |
| Analítica | Analítica sin cookies de terceros | — |
| Auth (v2) | Proveedor de identidad gestionado | — |
| Pagos (v3) | **Culqi** (3,44 % + US$0,20, acepta Yape) o **Mercado Pago** (3,49 % + S/1, acepta Yape); Izipay o Niubiz por contrato. *Stripe no está disponible para cuentas peruanas* [^kom-pagos] `[DR-2]` | — |

**Decisión pendiente de Ricardo:** confirmar Next.js + Vercel y elegir el proveedor de email, la plataforma de comunidad y la analítica en la sesión `stack`.

### 8.6 Requisitos transversales

- **Rendimiento:** Core Web Vitals "bueno" en móvil; imágenes optimizadas; mayoría de páginas estáticas.
- **Accesibilidad:** WCAG 2.2 AA: contraste, foco visible, navegación por teclado.
- **SEO:** metadatos por página, Open Graph, sitemap, robots, datos estructurados (Organization, Event, Course); SEO local para Lima.
- **Privacidad y datos personales** `[DR-2]`: aplica la **Ley 29733** y su reglamento **D.S. 016-2024-JUS** (vigente desde el 31/03/2025) [^pe-datos]. Esto implica consentimiento explícito, finalidad declarada, informar si hay perfilamiento, plan para notificar brechas en 48 horas y, según el caso, inscribir el banco de datos y designar un oficial de datos. Se minimizan los datos (nombre, email, universidad, carrera, ciclo, ciudad). No hay secretos en el repo (`.env.example`). **Menores de edad:** hay estudiantes de 16–17 años; las reglas de consentimiento parental están `no-verificado`. Mientras se confirman, el registro exige 18 años o más `[SUPUESTO]`. Este módulo escala a **SDD con revisión humana**.
- **Uso de IA en la web:** si se añade un asistente (v3), se informa al usuario de que interactúa con una IA, en línea con el reglamento de IA [^pe-ia].
- **Mobile-first:** la mayor parte del público llegará desde el móvil, WhatsApp, Instagram y TikTok.
- **Superficie agéntica (Contrato ADS):** `ads.yaml`, `llms.txt` del sitio y contenido estructurado legible por agentes; nivel de contrato según la ceremonia.

### 8.7 Marca e identidad (dependencia)

No existe marca. En paralelo a la base técnica hace falta: nombre final y dominio (`.pe` o `.com`), logotipo, paleta, tipografía, tono de voz (cercano, peruano, de pares) y fotografía o ilustración. Entregable: `style_guide` (design doc LIGHT del perfil). **Dominio:** su compra es un pago y requiere aprobación humana.

---

## 9. Plan ABM: metodología y unidades

### 9.1 Metodología por módulo (propuesta para `methodology-map.md`)

| Módulo | Modo | Motivo |
|---|---|---|
| Páginas de contenido | VIBE / IDD | Bajo riesgo, reversible |
| Blog y recursos (MDX) | IDD | Contenido, sin datos sensibles |
| Registro y newsletter | **SDD** + revisión humana | Datos personales (Ley 29733) |
| Formulario para empresas y MYPEs | IDD | Contacto profesional, bajo volumen |
| Área de miembros y portafolio (v2) | **SDD** + revisión humana | Auth + datos personales |
| Pagos (v3) | **SDD** + revisión humana | Pagos |
| Asistente de orientación con IA (v3) | SPDD / AIDD + `prompt-contract` | Componente LLM |

### 9.2 Unidades de trabajo propuestas (v1)

| ID | Tipo | Unidad | Milestone |
|---|---|---|---|
| FU-01 | FU | Scaffold Next.js + TypeScript + Tailwind, lint, CI, preview en Vercel | M1 Base |
| FU-02 | FU | Design system básico (tokens de marca y componentes: botón, tarjeta, sección, formulario) | M1 Base |
| FU-03 | FU | Capa de contenido MDX + SEO base (metadatos, sitemap, OG) | M1 Base |
| DU-01 | DU | Inicio completo con CTA | M2 Páginas |
| DU-02 | DU | Por qué Reborn + Nosotros | M2 Páginas |
| DU-03 | DU | Programas (índice + 3 fichas) + Eventos | M2 Páginas |
| DU-04 | DU | Registro "Únete" (formulario, email de confirmación, consentimiento Ley 29733) | M3 Captación |
| DU-05 | DU | Empresas y MYPEs (formulario B2B) | M3 Captación |
| DU-06 | DU | Recursos o blog con 3 artículos iniciales | M4 Contenido |
| DU-07 | DU | FAQ + páginas legales (privacidad conforme a Ley 29733) | M4 Contenido |
| DU-08 | DU | Analítica y eventos de conversión | M5 Lanzamiento |
| DU-09 | DU | QA (a11y, rendimiento, seguridad) y publicación en producción **(aprobación humana)** | M5 Lanzamiento |

Tras cada milestone: `review` con revisor independiente.

---

## 10. Roadmap

| Fase | Horizonte `[SUPUESTO]` | Entregables clave |
|---|---|---|
| **F0. Validación** | Semanas 1–3 | Encuesta a 100–200 universitarios de Lima (problema, precio, formato y canal de comunidad); 10 entrevistas a dueños de MYPEs; decisión de nombre, dominio y forma jurídica |
| **F1. Marca + base técnica** | Semanas 2–4 | Identidad visual y tono, scaffold, design system, textos de la home |
| **F2. Web v1 + comunidad** | Semanas 4–7 | Sitio publicado con registro, programas y blog; comunidad abierta en marcha |
| **F3. Piloto** | Meses 2–3 | Primer evento (taller + demo night) para medir interés real; primera cohorte Reborn Build (20–30 estudiantes) con 3–5 MYPEs; primeros aliados |
| **F4. Ajuste** | Meses 4–6 | Testimonios y demos, ajuste de precios y temario, primer hackatón patrocinado, web v1.1 |
| **F5. Escala** | Meses 6–12 | Reborn Founders, alianzas con universidades e institutos, membresía, web v2 (miembros, portafolios y oficina de proyectos) |

---

## 11. Riesgos

| # | Riesgo | Prob. | Impacto | Mitigación |
|---|---|---|---|---|
| R1 | Competencia de cursos gratuitos de big tech y plataformas como Platzi | Alta | Alto | No competir en catálogo; foco en proyectos reales, comunidad y negocio `[DR-4]` |
| R2 | Sostenibilidad económica (caso Buildspace) | Alta | Alto | Diversificar ingresos desde el día 1: patrocinios, cohortes, MYPEs |
| R3 | Baja disposición de pago del estudiante | Alta | Alto | Freemium, becas financiadas por empresas, precio validado con encuesta `[DR-5]` |
| R4 | Contenido que se desactualiza rápido | Alta | Medio | Revisión mensual; enseñar criterio por encima de herramientas concretas |
| R5 | Calidad y disponibilidad de los mentores | Media | Alto | Selección, guía para mentores, red de AI Tinkerers y consultoría de Ricardo |
| R6 | Calidad de los proyectos para MYPEs (cliente insatisfecho) | Media | Alto | Alcance acotado, supervisión de mentores, acuerdo de expectativas por escrito |
| R7 | Comunidad que no se activa | Media | Alto | Ritual mensual, embajadores por universidad, retos cortos |
| R8 | Dependencia del fundador | Alta | Alto | Red de mentores y facilitadores, procesos documentados |
| R9 | Cumplimiento de datos personales (Ley 29733, menores de edad) | Media | Alto | Política de privacidad, consentimiento, registro solo para mayores de 18 mientras se confirma, SDD en formularios `[DR-2]` |
| R10 | Recelo de universidades ("competencia") | Media | Medio | Posicionarse como complemento; ofrecer alianzas B2B2C |
| R11 | IA percibida como trampa académica | Media | Medio | Módulo de ética y honestidad académica |
| R12 | Sobre-construir la web antes de validar | Media | Medio | v1 mínima centrada en captación; v2 y v3 solo con tracción |

---

## 12. Preguntas abiertas para Ricardo

1. **Mercado:** ¿confirmas Perú (Lima) como inicio, presencial + online? ¿Alguna universidad foco?
2. **Forma jurídica:** ¿asociación, SAC/SACS o híbrido? ¿Hay socios o equipo fundador además de ti?
3. **Nombre y dominio:** ¿"Reborn Community" es definitivo? ¿Prefieres `.pe` o `.com`?
4. **Primer programa:** ¿empezamos con un evento gratuito (taller + demo night) y después la primera cohorte?
5. **Comunidad:** ¿WhatsApp o Discord? ¿Ya existe algún grupo?
6. **Precio:** ¿qué rango te parece aceptable para una cohorte antes de la encuesta?
7. **Aliados:** ¿qué empresas, MYPEs, universidades o mentores de tu red ya están disponibles?
8. **Ceremonia:** ¿confirmas `mvp` para la v1 (propuesto) o mantenemos `producto`?

---

## 13. Estado del deep research

| Código | Pregunta | Estado | Dónde se usa |
|---|---|---|---|
| DR-1 | Brecha de formación en IA, con datos citables | **Verificado** | §1, home |
| DR-2 | País inicial, ley de datos, pasarelas de pago | **Verificado** (reglas sobre menores `no-verificado`) | §0, §8.5, §8.6, R9 |
| DR-3 | Necesidades de los estudiantes | **Parcial**: hay datos globales, falta la encuesta local (F0) | §3.3, §8.5 |
| DR-4 | Competidores y hueco de mercado | **Verificado** | §2, §4, R1 |
| DR-5 | Precios y disposición de pago | **No verificado**: requiere encuesta | §5, §6, R3 |
| DR-6 | Habilidades de IA demandadas para juniors | **Verificado** | §5 temario |
| DR-7 | Forma jurídica y financiación | **No verificado**: confirmar con abogado o contador | §6 |
| DR-8 | Benchmarks de comunidades | **Verificado** | §4, §7 |

Informe completo: [`docs/analysis/research-reborn.md`](docs/analysis/research-reborn.md) [^research-reborn].

---

## 14. Siguientes pasos

1. **Ricardo** revisa este documento y responde a las preguntas de §12 (puede ser en bloque).
2. Lanzar la validación F0 con los materiales listos: [encuesta a universitarios](docs/validacion/encuesta-universitarios.md) y [guía de entrevistas a MYPEs](docs/validacion/guia-entrevistas-mype.md). Crear el formulario y difundirlo lo hace Ricardo, o se aprueba antes.
3. `init-project` ya se aplicó en el ADS `site/` (perfil `software-app`, ceremonia `mvp`, `methodology-map.md` y tracker). Mantener `site/` alineado con este documento.
4. Sesión `stack` (HITL): confirmar Next.js + Vercel y elegir los proveedores de email, comunidad y analítica.
5. En paralelo: brief de marca (identidad, tono y textos de la home, a partir de §8.3).
6. Arrancar M1 (FU-01 a FU-03) en una rama, con previews en Vercel. La publicación en producción y la compra del dominio esperan aprobación.

---

[^research-reborn]: Deep research del proyecto, "Reborn Community: formación en IA para universitarios (Perú y Latinoamérica)", 13/12/2026. Contiene la lista completa de fuentes.
[^dec-2024]: Digital Education Council, Global AI Student Survey 2024 (3.839 estudiantes, 16 países).
[^gestion-2025]: Gestión, 01/04/2025.
[^wef-foj-2025]: World Economic Forum, Future of Jobs Report 2025.
[^wef-latam-2025]: World Economic Forum, The future of jobs in Latin America and the Caribbean, 22/04/2025.
[^ms-wti-2024]: Microsoft y LinkedIn, 2024 Work Trend Index.
[^pwc-2025]: PwC, 2025 Global AI Jobs Barometer.
[^axpen-2026]: Gestión / Axpen (Apoyo Consultoría y Vinatea & Toyama), 12/05/2026.
[^cepal-ilia-2025]: CEPAL / CENIA, Índice Latinoamericano de Inteligencia Artificial 2025.
[^oit-2025]: OIT, Panorama Laboral 2025, vía Noticias ONU.
[^pe-datos]: D.S. 016-2024-JUS, reglamento de la Ley 29733.
[^pe-ia]: D.S. 115-2025-PCM, reglamento de la ley que promueve el uso de la IA.
[^kom-pagos]: KOM, pasarelas de pago en Perú 2026; las comisiones pueden cambiar: verificar en la web de cada pasarela al contratar.
[^platzi-pricing]: Platzi, página de precios.
[^bid-bootcamps]: BID, "Los bootcamps en acción: abriendo la caja negra", 2025.
[^nextjs-blog]: Next.js Blog; la rama vigente a diciembre de 2026 es 16.x. La versión exacta se fija con el scaffold.
[^vercel-pricing]: Vercel, página de precios; revisar las condiciones de uso comercial del plan Hobby antes del lanzamiento.
