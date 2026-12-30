import type { FeaturePage } from './types';

export const page: FeaturePage = {
  title: 'Playbook de ventas: a quién vendes y qué dices | hubsell',
  metaDescription: 'Un playbook de hubsell reúne una persona, un mercado y una oferta, con su historia y sus pruebas. Empieza con cinco preguntas y propuestas sacadas de tu web.',
  name: 'Playbooks',
  h1Pre: 'Un solo lugar para definir ', h1Accent: 'a quién vendes', h1Post: ' y qué dices',
  sub: 'Describe una vez qué vendes, a quién, con qué historia y con qué pruebas. Un playbook es una persona en un mercado para una oferta, así que tu equipo y tu asistente de IA trabajan a partir de la misma respuesta.',
  plan: 'Playbooks forma parte de Scale y Enterprise. Las plantillas forman parte de todos los planes.',
  screenAlt: 'Playbooks en hubsell: uno por persona y mercado, con la historia que se cuenta y las pruebas que se usan',
  blocks: [
    {
      eyebrow: 'Componentes',
      titlePre: 'Tu estrategia comercial, ', titleAccent: 'por escrito una sola vez', titlePost: '',
      sub: 'Los componentes son las piezas de las que se nutre cada playbook. Un playbook combina una oferta, una persona y un mercado con una historia y las pruebas que la acompañan. Una cuenta puede tener varios playbooks.',
      points: [
        'Ofertas: qué vendes y el problema que resuelve',
        'Personas: la gente a la que quieres llegar',
        'Mercados: los tipos de empresa a los que vendes',
        'Pruebas: resultados y referencias de clientes, cada uno con su fuente',
        'Competidores: con quién te comparan',
        'Voz: cómo escribe tu empresa',
      ],
      alts: [],
    },
    {
      eyebrow: 'En uso',
      titlePre: 'Dónde trabajan ', titleAccent: 'tus playbooks', titlePost: '',
      sub: 'Un playbook en hubsell no es un documento en una carpeta compartida. Otras partes del producto lo leen.',
      points: [
        'Plantillas: Plantillas es una pestaña de Playbooks, y una plantilla puede pertenecer a un playbook, así que el mensaje para una persona está junto a su historia y sus pruebas',
        'Señales: la comprobación de encaje lee las personas y los mercados de tus playbooks para decidir quién merece tu revisión',
        'Asistentes de IA: Hubert, Hannah y el asistente de IA que conectes pueden leer y escribir playbooks, y consultar el playbook que encaja con un contacto antes de redactar nada',
      ],
      alts: [],
    },
  ],
  steps: {
    eyebrow: 'Inicio guiado', pre: 'Cinco preguntas, ', accent: 'una por pantalla', post: '',
    items: [
      { title: '¿Qué vendes?', body: 'Tu oferta y el problema que resuelve. Hubert propone una respuesta a partir de tu sitio web.' },
      { title: '¿A quién quieres llegar?', body: 'La persona para la que es este playbook.' },
      { title: '¿En qué empresas?', body: 'El mercado: el tipo de empresa en el que esta persona tiene el problema.' },
      { title: '¿Por qué deberían creerte?', body: 'Tus pruebas. Una propuesta siempre viene con la página en la que se encontró.' },
      { title: 'Revisa tu playbook', body: 'Lee lo que escribió Hannah, cambia lo que no esté bien y guarda el playbook.' },
    ],
    note: 'En cada pregunta puedes responder tú o dejar que decidan Hubert y Hannah. Las propuestas salen de tu página de inicio y de hasta cuatro páginas a las que enlaza.',
  },
  facts: {
    eyebrow: 'Por qué ayuda', pre: 'Lo que un playbook ', accent: 'le da a tu equipo', post: '',
    items: [
      { title: 'Una sola respuesta a «¿a quién vendemos?»', body: 'Los nuevos compañeros y los asistentes de IA leen las mismas personas y los mismos mercados, y dejan de adivinar a partir de emails antiguos.' },
      { title: 'Pruebas que puedes defender', body: 'Cada prueba tiene una fuente, y un cliente solo se nombra si lo has permitido.' },
      { title: 'Varios playbooks, un solo conjunto de componentes', body: 'Añade un playbook cuando entres en un mercado nuevo o llegues a una persona nueva, sin reescribir el resto.' },
      { title: 'Lo revisa una persona', body: 'Las propuestas son solo propuestas. Alguien de tu equipo lee el playbook antes de guardarlo.' },
      { title: 'Una sola voz', body: 'La cuenta tiene una sola voz, así que un borrador suena a tu empresa, lo escriba quien lo escriba.' },
      { title: 'Las plantillas, junto a la historia', body: 'Las plantillas están en el mismo lugar y pueden pertenecer a un playbook.' },
    ],
  },
  faq: {
    eyebrow: 'Preguntas', pre: 'Tus preguntas sobre los playbooks, ', accent: 'respondidas', post: '',
    items: [
      { question: '¿Qué es un playbook de ventas?', answer: 'Un playbook de ventas pone por escrito a quién vendes, qué le ofreces, la historia que cuentas y las pruebas que usas, para que todas las personas que hacen prospección trabajen a partir de la misma respuesta. En hubsell, un playbook es una persona en un mercado para una oferta.' },
      { question: '¿Qué relación tiene un playbook con un perfil de cliente ideal?', answer: 'Un <a href="/es/glossary/ideal-customer-profile/">perfil de cliente ideal</a> describe las empresas que quieres ganar. En hubsell eso es un mercado, y la gente a la que llegas en él son las personas. Un playbook combina un mercado y una persona con una oferta, una historia y pruebas.' },
      { question: '¿Escribe hubsell mi prospección a partir del playbook?', answer: 'Dentro de un Flow, no. El playbook guarda tu historia, tus pruebas y tu voz, y las plantillas pueden pertenecer a él. Un asistente de IA que conectes puede leer el playbook que encaja con un contacto y redactar con él. Tú decides qué se envía.' },
      { question: '¿De dónde salen las propuestas?', answer: 'De tu propio sitio web: la página de inicio y hasta cuatro páginas a las que enlaza. Una prueba solo se propone junto con la página en la que se encontró, y nombrar a un cliente siempre es decisión tuya.' },
      { question: '¿Qué plan incluye Playbooks?', answer: 'Scale y Enterprise. La pestaña Plantillas forma parte de todos los planes; vincular una plantilla a un playbook viene con Playbooks. Consulta los <a href="/es/pricing/">precios</a>.' },
    ],
  },
  closing: { pre: 'Pon por escrito tu estrategia comercial ', accent: 'una sola vez', post: '', sub: 'Reserva una demo para ver cómo se crea un playbook a partir del sitio web de una empresa.' },
};
