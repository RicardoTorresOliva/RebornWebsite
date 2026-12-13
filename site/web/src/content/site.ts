/**
 * Contenido del sitio — BORRADOR v0.
 * Todo el texto vive aquí para que el frente de contenido lo reemplace sin tocar componentes.
 * Las cifras y testimonios NO se publican hasta tener datos reales (ver `placeholders`).
 */

export const site = {
  name: 'Reborn Community',
  tagline: 'Aprende IA construyendo negocios reales.',
  description:
    'Comunidad de universitarios peruanos que aprenden inteligencia artificial construyendo proyectos y negocios reales, con pares y mentores. Lo que tu carrera aún no te enseña, lo aprendes aquí.',
  locale: 'es',
  ogLocale: 'es_PE',
  contactEmail: 'hola@reborn-community.example', // pendiente: correo real
};

export const nav = [
  { href: '/programa', label: 'Programa' },
  { href: '/comunidad', label: 'Comunidad' },
  { href: '/aliados', label: 'Para empresas' },
];

export const home = {
  eyebrow: 'Comunidad universitaria de IA · Perú',
  title: 'Tu universidad no te está preparando para la IA. Nosotros sí.',
  lead:
    'Reborn es la comunidad donde universitarios de cualquier carrera aprenden IA construyendo negocios reales, con otros que van en serio.',
  primaryCta: { href: '/unete', label: 'Únete a la comunidad' },
  secondaryCta: { href: '/programa', label: 'Ver el programa' },
  problem: {
    eyebrow: 'Por qué Reborn',
    title: 'Ya usas IA. Nadie te enseñó a convertirla en tu ventaja.',
    body:
      'Casi todos los universitarios usan IA para estudiar, pero pocos saben convertirla en una habilidad profesional o en un negocio. Las mallas cambian cada cinco años; la IA cambia cada mes.',
  },
  closing: {
    title: 'Renace para la era de la IA.',
    body: 'Súmate gratis y recibe la invitación a la próxima cohorte, talleres y demo nights en Lima y online.',
  },
};

/** Datos con fuente. Mostrar siempre la fuente junto al dato. */
export const stats = [
  { value: '1 de 2', label: 'universitarios no se siente preparado para un trabajo con IA', source: 'Digital Education Council, 2024' },
  { value: '72%', label: 'pide a su universidad más formación en IA', source: 'Digital Education Council, 2024' },
  { value: '66%', label: 'de líderes no contrataría a alguien sin habilidades de IA', source: 'Microsoft y LinkedIn, Work Trend Index 2024' },
  { value: '94%', label: 'de ejecutivos peruanos tiene dificultades para encontrar talento calificado', source: 'Axpen / Apoyo, 2026' },
];

export const pillars = [
  {
    id: 'aprender',
    step: '01',
    title: 'Aprender',
    body: 'Fluidez en IA, sin humo: asistentes, prompting, automatización sin código, agentes, datos y uso responsable, incluida la ley peruana de IA.',
  },
  {
    id: 'construir',
    step: '02',
    title: 'Construir',
    body: 'Cohortes de 4 a 6 semanas donde entregas algo que funciona, idealmente para una MYPE real. Cierras con demo day.',
  },
  {
    id: 'emprender',
    step: '03',
    title: 'Emprender',
    body: 'Lanza tu servicio o startup con IA: valida, pon precio, consigue tus primeros clientes, con mentores a tu lado.',
  },
  {
    id: 'conectar',
    step: '04',
    title: 'Conectar',
    body: 'Pares, mentores, bolsa de proyectos y un portafolio público que demuestra lo que sabes hacer.',
  },
];

export const differentiators = [
  { title: 'Negocio primero', body: 'La IA como medio para resolver problemas reales, no como teoría.' },
  { title: 'Para todas las carreras', body: 'Administración, derecho, diseño, ingeniería o salud: la IA es para todos.' },
  { title: 'Prueba de trabajo', body: 'Un portafolio de proyectos reales vale más que un certificado.' },
  { title: 'Hecho por pares', body: 'Lenguaje, horarios y precios pensados para universitarios peruanos.' },
  { title: 'Siempre al día', body: 'Contenido que se actualiza cada mes, al ritmo de la IA.' },
];

export const program = {
  eyebrow: 'Programa',
  title: 'De usar IA a construir con IA.',
  lead: 'Un camino práctico en cuatro etapas. Empiezas donde estés y avanzas construyendo.',
  formats: [
    { title: 'Contenido abierto', body: 'Guías y newsletter para empezar hoy, gratis.', commitment: 'Libre' },
    { title: 'Talleres y demo nights', body: 'Cada mes, en Lima y online. Aprendes una herramienta y ves lo que otros construyen.', commitment: 'Mensual' },
    { title: 'Hackatones', body: 'Retos reales propuestos por empresas, en equipo y contra el reloj.', commitment: 'Intensivo' },
    { title: 'Reborn Build', body: 'Cohorte de 4 a 6 semanas con mentor, proyecto real y demo day.', commitment: '4–6 semanas' },
  ],
  curriculum: [
    { stage: 'Aprender', items: ['IA generativa: qué es y qué no es', 'Prompting y flujos de trabajo', 'Automatización sin código', 'Agentes y datos', 'Uso responsable y ley peruana de IA'] },
    { stage: 'Construir', items: ['Encontrar un problema real', 'Prototipar en días', 'Entregar a un cliente', 'Presentar en demo day'] },
    { stage: 'Emprender', items: ['Validar con usuarios', 'Precio y primeras ventas', 'Mentoría e incubadoras'] },
  ],
};

export const community = {
  eyebrow: 'Comunidad',
  title: 'Aprendemos juntos. Construimos en serio.',
  lead: 'Una red de universitarios que comparten lo que funciona y se abren puertas unos a otros.',
  activities: [
    { title: 'Demo nights', body: 'Miembros muestran lo que construyeron. Feedback directo, sin ego.' },
    { title: 'Talleres prácticos', body: 'Una herramienta o técnica por sesión, con algo funcionando al final.' },
    { title: 'Mentorías', body: 'Profesionales que ya aplican IA en su trabajo o su empresa.' },
    { title: 'Bolsa de proyectos', body: 'Proyectos de MYPEs y oportunidades de aliados para ganar experiencia y dinero.' },
  ],
  values: ['Aprender haciendo', 'Compartir sin ego', 'Usar la IA con criterio', 'Construir en comunidad'],
};

export const partners = {
  eyebrow: 'Para empresas y universidades',
  title: 'El talento que buscas se está formando aquí.',
  lead: 'Conecta con universitarios que ya construyen con IA y ayúdanos a formar a la próxima generación de profesionales peruanos.',
  offers: [
    { title: 'MYPEs', body: 'Trae un proceso que quieras automatizar. Un equipo de Reborn lo resuelve como proyecto real.' },
    { title: 'Empresas', body: 'Patrocina un hackatón, propón retos y conoce talento con portafolio demostrable.' },
    { title: 'Universidades e institutos', body: 'Complementa tu oferta con talleres y programas prácticos para tus estudiantes.' },
    { title: 'Empresas de IA y cloud', body: 'Llega a la próxima generación de usuarios y desarrolladores, con becas y créditos.' },
  ],
};

export const join = {
  eyebrow: 'Únete',
  title: 'Empieza hoy. Es gratis.',
  lead: 'Déjanos tus datos y te invitamos a la comunidad, a la próxima cohorte y a los próximos eventos.',
  interests: ['Aprender IA desde cero', 'Construir proyectos reales', 'Crear un negocio con IA', 'Ser mentor', 'Otro'],
  success: '¡Listo! Revisa tu correo: te enviamos un enlace para entrar a tu área de miembro.',
  closed: 'Las inscripciones abren muy pronto. Mientras tanto, escríbenos y te avisamos primero.',
};

/** Elementos que no deben publicarse hasta tener datos reales. */
export const placeholders = {
  stats: false,
  testimonials: false,
  partnerLogos: false,
};
