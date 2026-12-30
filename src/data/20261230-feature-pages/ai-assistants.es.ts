import type { FeaturePage } from './types';

export const page: FeaturePage = {
  title: 'Asistentes de IA para outbound: Hubert, Hannah y MCP | hubsell',
  metaDescription: 'Lleva tu outbound desde un chat. Hubert y Hannah trabajan en hubsell, o conecta ChatGPT, Claude, Gemini o cualquier asistente MCP. Nada sale sin preguntar.',
  name: 'Asistentes de IA',
  h1Pre: 'Lleva tu prospección outbound ', h1Accent: 'desde un chat', h1Post: ', con las reglas que tú pones',
  sub: 'Hubert y Hannah son los asistentes dentro de hubsell. O conecta el asistente de IA que ya usas. En ambos casos trabajan con tus contactos, señales y Flows, con los mismos permisos que tú, y preguntan antes de enviar o gastar nada.',
  plan: 'Conectar tu propio asistente de IA forma parte de todos los planes. Hubert y Hannah vienen con Grow, Scale y Enterprise.',
  blocks: [
    {
      eyebrow: 'Hubert y Hannah',
      titlePre: 'Dos asistentes ', titleAccent: 'dentro de la aplicación', titlePost: '',
      sub: 'Abre el chat en cualquier página. Hubert se ocupa de los datos, su obtención y las señales. Hannah se ocupa de la prospección, los Flows y el contenido. Trabajan con los datos de tu cuenta, con los mismos permisos que tú.',
      points: [
        'Pregunta qué señales encajan mejor, qué hizo un Flow esta semana o qué contactos aún no tienen email',
        'Pídeles que etiqueten contactos, los muevan a una lista, creen un Flow o configuren un monitor',
        'Todo lo que envía emails a personas o usa créditos espera tu visto bueno',
        'Se paga con créditos de hubsell o con la clave de IA propia de tu cuenta',
      ],
      note: 'En los planes Grow, Scale y Enterprise.',
      alts: ['El chat de hubsell: Hubert ordena las mejores señales de la semana y pregunta antes de añadirlas a un Flow'],
    },
    {
      eyebrow: 'Tu propio asistente de IA',
      titlePre: 'O conecta el asistente ', titleAccent: 'que ya usas', titlePost: '',
      sub: 'hubsell es un conector para cualquier asistente de IA compatible con MCP: ChatGPT, Claude, Gemini, Mistral, Cursor y otros. Inicias sesión con tu cuenta de hubsell, eliges qué puede hacer el asistente y trabajas desde el chat que tienes abierto todo el día.',
      points: [
        'Buscar, importar, etiquetar y actualizar contactos, listas y campos personalizados',
        'Enriquecer contactos e iniciar búsquedas de LinkedIn',
        'Crear, comprobar, cambiar y lanzar Flows, incluidos el texto de los mensajes y la programación',
        'Leer la actividad, los resultados y las respuestas de los Flows',
        'Configurar monitores de señales y aceptar o rechazar señales',
        'Leer y escribir playbooks y componentes (Scale y Enterprise)',
      ],
      note: 'Usas tu propia suscripción de IA. hubsell no cobra créditos por la IA en sí, solo por el enriquecimiento, igual que en la aplicación.',
      link: 'Lee la guía de configuración',
      alts: [],
    },
  ],
  steps: {
    eyebrow: 'Conectar', pre: 'Tu propio asistente, ', accent: 'en tres pasos', post: '',
    items: [
      { title: 'Añade hubsell a tu aplicación de IA', body: 'Añade https://mcp.hubsell.com/mcp como conector en tu aplicación de IA e inicia sesión con tu cuenta de hubsell.' },
      { title: 'Elige los permisos', body: 'Lectura, Escritura, Gastar créditos y Enviar emails se marcan uno a uno. Deja sin marcar lo que aún no necesites.' },
      { title: 'Pide en lenguaje normal', body: '«¿Qué contactos respondieron de forma positiva este mes?» «Crea un Flow de tres pasos para esta lista.» El asistente hace el trabajo y pregunta antes de enviar o gastar.' },
    ],
  },
  facts: {
    eyebrow: 'Salvaguardas', pre: 'Un asistente puede hacer lo que tú puedes hacer, ', accent: 'y nada más', post: '',
    items: [
      { title: 'Los mismos permisos que tú', body: 'Un asistente actúa como tú, con tu rol. Lo que no puedes hacer en la aplicación, tampoco puede hacerlo desde un chat.' },
      { title: 'Una persona dice que sí', body: 'Enriquecer contactos, añadirlos a un Flow y lanzar un Flow esperan tu visto bueno explícito, con el número de contactos indicado.' },
      { title: 'Los pasos nuevos empiezan desactivados', body: 'Un paso que un asistente añade a un Flow no se ejecuta hasta que se activa.' },
      { title: 'Los Flows activos están protegidos', body: 'Para cambiar un Flow activo hace falta el nombre del Flow, escrito por ti.' },
      { title: 'Eliminar está desactivado por defecto', body: 'Un asistente solo puede eliminar si marcaste ese permiso, y solo una cosa cada vez.' },
      { title: 'Revoca cuando quieras', body: 'Tu perfil muestra cada aplicación conectada y cada token, y cuándo se usó por última vez. Un clic corta su acceso.' },
    ],
  },
  faq: {
    eyebrow: 'Preguntas', pre: 'Tus preguntas sobre los asistentes de IA, ', accent: 'respondidas', post: '',
    items: [
      { question: '¿Quiénes son Hubert y Hannah?', answer: 'Los dos asistentes de IA de hubsell en la aplicación. Hubert se ocupa de los datos, su obtención y las señales; Hannah, de la prospección, los Flows y el contenido. Hablas con ellos en el chat, en cualquier página. Vienen con Grow, Scale y Enterprise.' },
      { question: '¿Qué asistentes de IA puedo conectar?', answer: 'Cualquier aplicación que pueda añadir un servidor MCP remoto e iniciar sesión en él, como ChatGPT, Claude, Gemini, Mistral, Perplexity, Microsoft Copilot Studio y Cursor. Algunas aplicaciones solo ofrecen conectores en determinados planes o países. La <a href="/knowledge/use-hubsell-with-your-ai-assistant/">guía de configuración</a> tiene los pasos para cada aplicación.' },
      { question: '¿Qué es MCP?', answer: 'El Model Context Protocol es un estándar abierto que permite a un asistente de IA usar las herramientas de otro producto. hubsell tiene un servidor MCP, así que tu asistente trabaja con tu propia cuenta de hubsell y no con una copia de tus datos.' },
      { question: '¿Usa créditos de hubsell?', answer: 'Con tu propio asistente, solo el enriquecimiento, exactamente igual que en la aplicación; la IA funciona con tu propia suscripción. Hubert y Hannah se pagan con créditos de hubsell o con la clave de IA propia de tu cuenta.' },
      { question: '¿Puede un asistente enviar emails sin preguntar?', answer: 'Solo si le diste el permiso «Enviar emails», y hubsell indica a todos los asistentes que pregunten antes de añadir contactos a un Flow o de iniciar uno. Deja «Enviar emails» sin marcar hasta que lo necesites.' },
      { question: '¿Ve hubsell mis chats?', answer: 'No. Con tu propio asistente, la conversación se queda en tu aplicación de IA. hubsell solo recibe las peticiones que el asistente hace a tu cuenta.' },
    ],
  },
  closing: { pre: 'Dale a tu asistente de IA ', accent: 'una plataforma de ventas', post: ' con la que trabajar', sub: 'Reserva una demo o conecta tu asistente con la guía de configuración si ya tienes una cuenta de hubsell.' },
};
