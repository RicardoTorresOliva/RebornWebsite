---
type: Guide
title: "Encuesta F0 a universitarios de Lima"
description: Cuestionario de validación (problema, formato, precio y canal) para 100–200 universitarios antes de lanzar Reborn.
tags: [validacion, f0, encuesta, reborn-community]
status: draft
generated: { by: claude-code/web, at: 2026-12-13T15:50:00Z }
---

# Encuesta F0: universitarios de Lima

**Objetivo.** Validar con datos locales lo que el research no pudo verificar: la intensidad del problema (DR-3), el formato preferido, la disposición de pago (DR-5) y el canal de comunidad (WhatsApp o Discord). Ver `START_PROJECT.md` §10 y §13.

**Meta.** Entre 100 y 200 respuestas completas, con al menos 3 universidades y 4 áreas de carrera. Duración: 5–6 minutos.

**Canal sugerido.** Formulario online (Google Forms, Tally o similar) difundido por centros de estudiantes, grupos de WhatsApp de la carrera, Instagram y TikTok. Crear el formulario y difundirlo es una publicación a terceros: lo hace Ricardo o se aprueba antes.

**Privacidad (Ley 29733).** Respuestas anónimas por defecto; el email solo se pide al final, con consentimiento explícito y finalidad declarada (avisar del lanzamiento). Solo mayores de 18 años.

---

## Texto de introducción

> Estamos creando **Reborn**, una comunidad para universitarios que quieren aprender IA construyendo proyectos y negocios reales. Esta encuesta anónima dura 5 minutos y nos ayuda a diseñarla contigo. Al final puedes dejar tu email si quieres enterarte primero.

## Bloque A. Perfil (filtro)

1. **¿Tienes 18 años o más?** Sí / No → *si "No", terminar con agradecimiento.*
2. **¿Qué estudias?** Administración y negocios · Ingeniería · Ciencias de la computación / sistemas · Economía / contabilidad / finanzas · Marketing / comunicación / diseño · Derecho · Salud · Educación · Otra (especificar)
3. **¿En qué universidad o instituto?** (texto)
4. **¿En qué ciclo estás?** 1–3 · 4–6 · 7–10 · Egresé hace menos de 2 años
5. **¿Dónde vives?** Lima Metropolitana · Callao · Otra región (especificar)

## Bloque B. El problema

6. **¿Con qué frecuencia usas herramientas de IA (ChatGPT, Claude, Gemini, Copilot…)?** Nunca · Alguna vez al mes · Semanalmente · A diario
7. **¿Para qué las usas?** (varias) Tareas y trabajos · Estudiar o resumir · Programar · Crear contenido · Proyectos personales o negocio · Prácticas o trabajo · Otro
8. **Del 1 al 5, ¿cuánto te prepara tu universidad para usar la IA en tu futuro trabajo?** (1 = nada, 5 = muy bien)
9. **Del 1 al 5, ¿qué tan preparado te sientes para un trabajo en el que se use IA?**
10. **¿Qué te frena más para aprender IA aplicada?** (máx. 2) No sé por dónde empezar · Falta de tiempo · Cuesta dinero · No veo cómo aplicarla a mi carrera · Me da miedo / desconfianza · Nadie con quien aprender · Nada, ya aprendo solo
11. **¿Qué te gustaría lograr con la IA en los próximos 12 meses?** (máx. 2) Conseguir prácticas o trabajo · Ganar dinero con proyectos o servicios · Crear mi propia startup · Ser más productivo en la universidad · Entender el tema y no quedarme atrás

## Bloque C. Formato

12. **¿Qué formato te atrae más?** (ordenar de 1 a 5) Talleres prácticos mensuales · Cohorte de 4–6 semanas con proyecto · Hackatón de 1–2 días · Comunidad online con recursos · Mentoría 1 a 1
13. **¿Te interesaría trabajar en un proyecto real para un pequeño negocio (MYPE) como parte del programa?** Sí, mucho · Tal vez · No
14. **¿Cuántas horas por semana podrías dedicar?** Menos de 2 · 2–4 · 5–8 · Más de 8
15. **¿Prefieres presencial u online?** Presencial en Lima · Online · Mixto
16. **¿Qué horario te funciona mejor?** Entre semana, noche · Sábado mañana · Sábado tarde · Domingo

## Bloque D. Precio (DR-5)

> Imagina una cohorte de 6 semanas con 2 sesiones por semana, un proyecto real para tu portafolio, mentores y un demo day final.

17. **¿A qué precio te parecería tan barata que dudarías de su calidad?** (S/)
18. **¿A qué precio te parecería una buena compra?** (S/)
19. **¿A qué precio empezaría a parecerte cara, aunque la pagarías?** (S/)
20. **¿A qué precio sería demasiado cara para pagarla?** (S/)
21. **Si existiera una beca parcial financiada por una empresa a cambio de presentarle tu proyecto, ¿postularías?** Sí · Tal vez · No
22. **¿Cómo preferirías pagar?** Yape / Plin · Tarjeta · Transferencia · En cuotas

*Preguntas 17–20: método Van Westendorp para estimar el rango de precio aceptable.*

## Bloque E. Comunidad y canal

23. **¿Dónde te unirías a una comunidad así?** WhatsApp · Discord · Telegram · Instagram (grupo o canal) · Otra
24. **¿Dónde te informas sobre cursos o eventos?** (varias) Instagram · TikTok · LinkedIn · WhatsApp de la carrera · Centro de estudiantes · Amigos
25. **¿Qué tan probable es que te unas a Reborn cuando lance?** (0–10)
26. **¿Qué tendría que tener Reborn para que te unas sí o sí?** (texto)

## Cierre

27. **¿Quieres que te avisemos del lanzamiento y la primera cohorte?** Si quieres, deja tu email. *Usaremos tu email solo para avisarte sobre Reborn; puedes darte de baja cuando quieras. Ver política de privacidad.* ☐ Acepto (casilla obligatoria si deja email)
28. **¿Aceptarías una entrevista de 20 minutos?** Sí (pedir WhatsApp o email con el mismo consentimiento) / No

---

## Análisis previsto

| Pregunta de negocio | Indicador | Umbral para seguir adelante `[SUPUESTO]` |
|---|---|---|
| ¿El problema existe en Lima? | % con P8 ≤ 2 | ≥ 50 % |
| ¿Hay intención real? | % con P25 ≥ 8 | ≥ 30 % |
| ¿El formato cohorte con MYPE atrae? | % "Sí, mucho" en P13 y posición media de la cohorte en P12 | ≥ 40 % y top 2 |
| ¿Qué precio? | Rango aceptable Van Westendorp (P17–P20) | Define el precio de la primera cohorte |
| ¿Qué canal? | Moda de P23 | Decide WhatsApp o Discord |
| ¿Por dónde captar? | Ranking de P24 | Prioriza canales de lanzamiento |

Cortes: por carrera, ciclo y universidad. Los resultados actualizan `START_PROJECT.md` (DR-3 y DR-5) y las metas de §7.
