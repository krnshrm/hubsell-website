import type { FeaturePage } from './types';

export const page: FeaturePage = {
  title: 'Señales de compra de LinkedIn para tu prospección | hubsell',
  metaDescription: 'Señales de hubsell detecta quién publica, comenta o reacciona en LinkedIn sobre tus temas, lo compara con tu público objetivo y añade a un Flow a quien aceptas.',
  name: 'Señales',
  h1Pre: 'Señales de compra de LinkedIn que se convierten en ', h1Accent: 'conversaciones', h1Post: '',
  sub: 'Los monitores siguen publicaciones, personas, páginas de empresa y palabras clave de LinkedIn. Quien comenta, reacciona o publica llega como una tarjeta con una puntuación de encaje y la publicación de la que procede. Tú aceptas a quien encaja, y hubsell enriquece a esas personas y las añade a un Flow.',
  plan: 'Incluido en Grow, Scale y Enterprise, sin suplemento. Aceptar a una persona enriquece el contacto, lo que usa créditos.',
  screenAlt: 'Señales en hubsell: personas que interactuaron con publicaciones sobre tus temas, cada una con una puntuación de encaje',
  blocks: [
    {
      eyebrow: 'Monitores',
      titlePre: 'Cuatro formas de ver ', titleAccent: 'quién está interesado', titlePost: ' ahora',
      sub: 'Un monitor es una instrucción permanente: sigue esto y enséñame quién interactúa. hubsell lo ejecuta de forma periódica y te trae personas, no páginas vistas.',
      points: [
        'Palabra clave: personas que escriben publicaciones sobre un tema que indicas',
        'Publicación: personas que comentan o reaccionan a una publicación',
        'Página de empresa: personas que interactúan con las publicaciones de una empresa, por ejemplo las de un competidor',
        'Persona: personas que interactúan con las publicaciones de una persona',
      ],
      note: 'Las señales proceden solo de publicaciones públicas de LinkedIn.',
      alts: ['Tres tarjetas de señales, cada una con la persona, la publicación con la que interactuó y una puntuación de encaje'],
    },
    {
      eyebrow: 'Revisión',
      titlePre: 'Tú decides quién se convierte en ', titleAccent: 'contacto', titlePost: '',
      sub: 'Cada persona se comprueba con tu público objetivo antes de que veas la tarjeta. Las personas que no encajan, los empleados de la empresa que sigues, tus compañeros, los reclutadores y los estudiantes quedan filtrados, y puedes devolver a cualquiera a revisión si la comprobación se equivocó.',
      points: [
        'Una puntuación de encaje de 0 a 100 en cada tarjeta, con el motivo',
        'Acepta una, acéptalas todas o deja que un monitor acepte a partir de una puntuación mínima',
        'Las personas aceptadas se enriquecen: datos de LinkedIn, o datos de LinkedIn y email verificado',
        'Se añaden a la lista del monitor, reciben sus etiquetas y entran en su Flow',
      ],
      alts: ['La lista de contactos con el estado de cada persona', 'Una tarjeta de señal con la puntuación de encaje y el motivo por el que la persona encaja'],
    },
  ],
  steps: {
    eyebrow: 'Cómo funciona', pre: 'De una publicación de LinkedIn a ', accent: 'un primer mensaje', post: '',
    items: [
      { title: 'Di a quién vendes', body: 'En Grow, una descripción corta; en Scale, las personas y los mercados de tus playbooks. La comprobación de encaje lo lee para cada persona que encuentra un monitor.' },
      { title: 'Crea un monitor', body: 'Elige una palabra clave, una publicación, una página de empresa o una persona. hubsell muestra una estimación de señales por mes antes de que el monitor empiece, y tú fijas un límite mensual.' },
      { title: 'Revisa las tarjetas', body: 'Cada tarjeta muestra a la persona, la empresa en la que trabaja, la publicación y lo que hizo. Acepta, rechaza o activa la aceptación automática.' },
      { title: 'Empieza la conversación', body: 'Las personas aceptadas se enriquecen y se añaden al Flow que elegiste, con pasos de email y de LinkedIn desde las cuentas de tu equipo.' },
    ],
  },
  facts: {
    eyebrow: 'Las reglas', pre: 'Lo que vale para ', accent: 'cada señal', post: '',
    items: [
      { title: 'Leído en directo, no comprado', body: 'hubsell lee las publicaciones públicas cuando se ejecuta el monitor. No hay datos de intención comprados detrás.' },
      { title: 'Cada señal conserva su origen', body: 'La publicación, la fecha y el tipo de interacción se quedan con el contacto, así que siempre sabes por qué alguien está en tu lista.' },
      { title: 'Se comprueba antes de que cueste', body: 'La comprobación de encaje se hace antes de que una persona se convierta en contacto. La estimación y el límite mensual llegan antes de que empiece un monitor.' },
      { title: 'No se usa tu cuenta de LinkedIn', body: 'Tu propia cuenta de LinkedIn nunca se usa para leer publicaciones de otras personas. Solo se usa para los pasos de prospección que pones en un Flow.' },
      { title: 'Los temas sensibles quedan fuera', body: 'No se siguen temas que revelen salud, ideas políticas, religión, afiliación sindical o sexualidad.' },
      { title: 'Nada se acumula', body: 'Las señales que no aceptas se eliminan a los 30 días, y tus señales se quedan en tu propio espacio de trabajo.' },
    ],
  },
  faq: {
    eyebrow: 'Preguntas', pre: 'Tus preguntas sobre las señales, ', accent: 'respondidas', post: '',
    items: [
      { question: '¿Qué es una señal de compra?', answer: 'Una <a href="/es/glossary/buying-signal/">señal de compra</a> es algo que hace una persona o una empresa y que sugiere que un tema le importa ahora: comentar una publicación sobre un problema que resuelves, reaccionar al anuncio de un competidor, escribir sobre un proyecto. Las señales de hubsell detectan este tipo de interacción pública en LinkedIn y te muestran a la persona que hay detrás.' },
      { question: '¿Qué señales detecta hubsell?', answer: 'La interacción con publicaciones públicas de LinkedIn: personas que escriben sobre una palabra clave que indicas, y personas que comentan o reaccionan a una publicación, a las publicaciones de una página de empresa o a las de una persona que sigues.' },
      { question: '¿Cuánto cuestan las señales?', answer: 'Las señales forman parte de Grow, Scale y Enterprise, sin suplemento. Aceptar a una persona enriquece el contacto, lo que usa créditos con las mismas tarifas que el enriquecimiento en cualquier otra parte de hubsell. Consulta los <a href="/es/pricing/">precios</a>.' },
      { question: '¿Usa hubsell mi cuenta de LinkedIn para encontrar señales?', answer: 'No. Las señales proceden de publicaciones públicas de LinkedIn, y tu propia cuenta de LinkedIn no se usa para leerlas. Tu cuenta solo se usa para los pasos de LinkedIn de tus Flows, dentro de los límites diarios que fijas.' },
      { question: '¿Cómo funciona la puntuación de encaje?', answer: 'La IA de hubsell compara el titular del perfil de cada persona y lo que escribió con tu descripción de a quién vendes, y da una puntuación de 0 a 100 con un motivo. Una puntuación de 60 o más cuenta como encaje. Todas las demás personas aparecen en «Filtrados» durante 7 días, y desde ahí puedes devolver a una persona a revisión.' },
      { question: '¿Puede mi asistente de IA trabajar con las señales?', answer: 'Sí. Hubert, el asistente de la aplicación, y cualquier <a href="/es/platform/ai-assistants/">asistente de IA que conectes</a> pueden crear y cambiar monitores, listar señales y aceptarlas o rechazarlas. Para aceptar, primero te pide el visto bueno, porque usa créditos y puede iniciar la prospección.' },
    ],
  },
  closing: { pre: 'Mira quién está interesado ', accent: 'esta semana', post: '', sub: 'Reserva una demo para ver las señales sobre un tema de tu mercado, o solicita una prueba.' },
};
