import type { FeaturePage } from './types';

export const page: FeaturePage = {
  title: 'Automatización de LinkedIn con email en un Flow | hubsell',
  metaDescription: 'Automatización de LinkedIn: solicitudes de conexión, mensajes, InMail, visitas al perfil y seguir a contactos, con email en un Flow y límites por remitente.',
  name: 'Automatización de LinkedIn',
  h1Pre: 'Automatización de LinkedIn que ', h1Accent: 'trabaja junto al email', h1Post: '',
  sub: 'Las solicitudes de conexión, los mensajes, los InMail, las visitas al perfil y el seguir a contactos se ejecutan como pasos de un Flow, junto a tus emails, desde la cuenta de LinkedIn de cada remitente y dentro de los límites diarios que fijas.',
  screenAlt: 'Un Flow en el editor de Flows de hubsell con pasos de LinkedIn y de email',
  blocks: [
    {
      eyebrow: 'Pasos de LinkedIn',
      titlePre: 'Cada paso de LinkedIn, ', titleAccent: 'como parte de un Flow', titlePost: '',
      sub: 'Cada paso es una acción en LinkedIn. Pon los pasos en el orden que quieras, con esperas y condiciones entre ellos.',
      points: [
        'Solicitud de conexión, con o sin nota',
        'Mensaje directo a una conexión',
        'InMail, gratuito a perfiles abiertos o de pago',
        'Visita al perfil',
        'Seguir y dejar de seguir a un contacto',
        'Invitar a una conexión a seguir la página de tu empresa',
        'Retirar una solicitud de conexión',
      ],
      alts: [],
    },
    {
      eyebrow: 'Condiciones',
      titlePre: 'Un Flow que comprueba ', titleAccent: 'antes de actuar', titlePost: '',
      sub: 'No todos los contactos tienen dirección de email, y no todo el mundo acepta una solicitud. Las condiciones llevan a cada persona por el camino que le corresponde.',
      points: [
        'Conexión aceptada, no aceptada o ya conectado',
        'Está conectado en LinkedIn, tiene perfil abierto',
        'Tiene email, tiene URL de LinkedIn',
        'Email abierto',
      ],
      note: 'Una respuesta en LinkedIn o por email detiene el Flow para ese contacto.',
      link: 'Ver la prospección multicanal',
      alts: ['Los contactos de un Flow con el estado de cada persona'],
    },
  ],
  steps: {
    eyebrow: 'Cómo funciona', pre: 'De una cuenta conectada a ', accent: 'la primera respuesta', post: '',
    items: [
      { title: 'Conecta LinkedIn', body: 'Cada remitente conecta su propia cuenta de LinkedIn, junto a su buzón de Gmail o Microsoft.' },
      { title: 'Crea el Flow', body: 'Añade pasos de LinkedIn y de email, esperas y condiciones en el editor, o pide a tu asistente de IA que lo cree.' },
      { title: 'Fija los límites', body: 'Contactos al día, acciones por remitente al día, días y horas de envío, un retraso aleatorio y la zona horaria.' },
      { title: 'Lee las respuestas', body: 'hubsell detecta las respuestas en LinkedIn y por email, detiene el Flow para ese contacto y avisa al remitente.' },
    ],
  },
  facts: {
    eyebrow: 'Precauciones', pre: 'Prudente con ', accent: 'tu cuenta de LinkedIn', post: '',
    items: [
      { title: 'Límites por remitente', body: 'Cada remitente tiene sus propios límites diarios, así que un Flow con mucha actividad no fuerza demasiado una cuenta.' },
      { title: 'Solo en horario laboral', body: 'Los días y horas de envío y un retraso aleatorio mantienen las acciones dentro del horario de trabajo y separadas entre sí.' },
      { title: 'Desde la cuenta del propio remitente', body: 'Las solicitudes y los mensajes salen del perfil del propio remitente, y las respuestas llegan a su bandeja de entrada de LinkedIn.' },
      { title: 'Envía en nombre de un compañero', body: 'A partir de Grow, una persona puede llevar Flows que envían desde las cuentas de sus compañeros.' },
      { title: 'El email en el mismo Flow', body: 'Cuando una solicitud no se acepta, el Flow puede seguir por email, y al revés.' },
      { title: 'Historial y Estadísticas', body: 'Cada acción está en el Historial del Flow, y las Estadísticas muestran las cifras por paso.' },
    ],
  },
  faq: {
    eyebrow: 'Preguntas', pre: 'Tus preguntas sobre la automatización de LinkedIn, ', accent: 'respondidas', post: '',
    items: [
      { question: '¿Es segura la automatización de LinkedIn para mi cuenta?', answer: 'Ninguna herramienta puede prometerlo: LinkedIn limita cuánto puede hacer cada miembro. hubsell mantiene a cada remitente dentro de los límites diarios que fijas y reparte las acciones a lo largo de tus horas de envío con un retraso aleatorio. Empieza con límites bajos y súbelos paso a paso.' },
      { question: '¿Qué acciones de LinkedIn puede hacer un Flow?', answer: 'Solicitudes de conexión con o sin nota, mensajes directos, InMail (gratuito a perfiles abiertos, o de pago), visitas al perfil, seguir y dejar de seguir a un contacto, invitar a una conexión a seguir la página de tu empresa y retirar una solicitud.' },
      { question: '¿Puedo combinar LinkedIn y email?', answer: 'Sí, para eso está un Flow. Los pasos de LinkedIn y de email están en un mismo Flow con condiciones entre ellos, por ejemplo: enviar una solicitud de conexión y, si no se acepta al cabo de una semana, enviar un email. Consulta la <a href="/es/platform/multichannel-outreach/">prospección multicanal</a>.' },
      { question: '¿Cómo detecta hubsell una respuesta en LinkedIn?', answer: 'hubsell lee los mensajes de la cuenta conectada, detiene el Flow para un contacto que ha respondido y avisa al remitente por email y en la aplicación.' },
      { question: '¿Puede un Flow enviar mensajes de voz de LinkedIn?', answer: 'No. hubsell no ofrece mensajes de voz.' },
      { question: '¿Puede mi asistente de IA crear un Flow de LinkedIn?', answer: 'Sí. Hannah en la aplicación, y cualquier <a href="/es/platform/ai-assistants/">asistente de IA que conectes</a>, pueden crear un Flow con pasos de LinkedIn y de email. Los pasos que añade empiezan desactivados, y lanzar el Flow necesita tu visto bueno.' },
    ],
  },
  closing: { pre: 'Pon LinkedIn y el email ', accent: 'en un solo Flow', post: '', sub: 'Reserva una demo para ver un Flow con pasos de LinkedIn y de email, o solicita una prueba.' },
};
