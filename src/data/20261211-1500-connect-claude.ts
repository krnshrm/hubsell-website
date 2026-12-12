// Copy for the "Run hubsell from Claude" section (ConnectClaude.astro), all six
// locales in one file. Claude is named first because it is the assistant hubsell
// has tested; the line under the buttons names the others, which connect the same
// way over MCP. The chat is an example with sample data, and says so.
// Claims here repeat the guide (/knowledge/use-hubsell-with-your-ai-assistant/)
// and the /integrations page; change them together.
import { defaultLocale, type Locale } from '../i18n/ui';

export interface ConnectClaudeCopy {
  eyebrow: string;
  /** The homepage hero's link to the guide. It names no single assistant (owner,
      2026-12-12); the section below it on the page leads with Claude. */
  badge: string;
  hero: { text: string; cta: string };
  titlePre: string; titleAccent: string; titlePost: string;
  sub: string;
  points: string[];
  cta: string;
  others: string;
  allIntegrations: string;
  chat: {
    aria: string;
    you: string;
    question: string;
    tool: string;
    answerLead: string;
    rows: { label: string; value: string }[];
    answerClose: string;
    followUp: string;
    caption: string;
  };
}

const en: ConnectClaudeCopy = {
  eyebrow: 'AI assistants',
  badge: 'New',
  hero: { text: 'Run hubsell from a chat', cta: 'Connect your AI assistant' },
  titlePre: 'Run hubsell ', titleAccent: 'from Claude', titlePost: '',
  sub: 'Connect hubsell to Claude and ask in plain language. Find contacts, read Flow results, tag and enrich contacts, without opening the app.',
  points: [
    'Claude acts as you, with only the permissions you allow. You can revoke the connection at any time.',
    'You use your own Claude subscription. hubsell charges no credits for the AI.',
    'hubsell never sees your chats. Claude only sends the questions it needs answered.',
  ],
  cta: 'Connect Claude',
  others: 'ChatGPT, Gemini and other AI assistants that support MCP connect the same way.',
  allIntegrations: 'See all integrations',
  chat: {
    aria: 'Example conversation: asking Claude about a hubsell Flow',
    you: 'You',
    question: 'How is my UK Flow doing this month?',
    tool: 'hubsell · Flow statistics',
    answerLead: 'Your Flow "UK SaaS founders" this month:',
    rows: [
      { label: 'Contacts reached', value: '184' },
      { label: 'Replies', value: '31' },
      { label: 'Positive replies', value: '12' },
    ],
    answerClose: 'Most positive replies came after the LinkedIn message in step 3. Shall I tag those 12 contacts for follow-up?',
    followUp: 'Yes, tag them "Follow up"',
    caption: 'Example with sample data',
  },
};

const de: ConnectClaudeCopy = {
  eyebrow: 'KI-Assistenten',
  badge: 'Neu',
  hero: { text: 'hubsell per Chat steuern', cta: 'Ihren KI-Assistenten verbinden' },
  titlePre: 'hubsell ', titleAccent: 'aus Claude', titlePost: ' steuern',
  sub: 'Verbinden Sie hubsell mit Claude und fragen Sie in normaler Sprache. Kontakte finden, Flow-Ergebnisse lesen, Kontakte taggen und anreichern, ohne die App zu öffnen.',
  points: [
    'Claude handelt in Ihrem Namen, nur mit den Berechtigungen, die Sie freigeben. Sie können die Verbindung jederzeit widerrufen.',
    'Sie nutzen Ihr eigenes Claude-Abo. hubsell berechnet keine Credits für die KI.',
    'hubsell sieht Ihre Chats nie. Claude sendet nur die Fragen, die es beantwortet braucht.',
  ],
  cta: 'Claude verbinden',
  others: 'ChatGPT, Gemini und andere KI-Assistenten, die MCP unterstützen, verbinden sich auf dieselbe Weise.',
  allIntegrations: 'Alle Integrationen ansehen',
  chat: {
    aria: 'Beispielgespräch: Claude nach einem hubsell-Flow fragen',
    you: 'Sie',
    question: 'Wie läuft mein UK-Flow diesen Monat?',
    tool: 'hubsell · Flow-Statistiken',
    answerLead: 'Ihr Flow „UK SaaS founders“ in diesem Monat:',
    rows: [
      { label: 'Erreichte Kontakte', value: '184' },
      { label: 'Antworten', value: '31' },
      { label: 'Positive Antworten', value: '12' },
    ],
    answerClose: 'Die meisten positiven Antworten kamen nach der LinkedIn-Nachricht in Schritt 3. Soll ich diese 12 Kontakte für das Follow-up taggen?',
    followUp: 'Ja, mit „Follow-up“ taggen',
    caption: 'Beispiel mit Musterdaten',
  },
};

const nl: ConnectClaudeCopy = {
  eyebrow: 'AI-assistenten',
  badge: 'Nieuw',
  hero: { text: 'Gebruik hubsell vanuit een chat', cta: 'Je AI-assistent koppelen' },
  titlePre: 'Gebruik hubsell ', titleAccent: 'vanuit Claude', titlePost: '',
  sub: 'Koppel hubsell aan Claude en vraag het in gewone taal. Contacten vinden, Flow-resultaten lezen, contacten taggen en verrijken, zonder de app te openen.',
  points: [
    'Claude handelt namens jou, alleen met de rechten die je toestaat. Je kunt de koppeling op elk moment intrekken.',
    'Je gebruikt je eigen Claude-abonnement. hubsell rekent geen credits voor de AI.',
    'hubsell ziet je chats nooit. Claude stuurt alleen de vragen waarop het een antwoord nodig heeft.',
  ],
  cta: 'Claude koppelen',
  others: 'ChatGPT, Gemini en andere AI-assistenten die MCP ondersteunen, koppel je op dezelfde manier.',
  allIntegrations: 'Bekijk alle integraties',
  chat: {
    aria: 'Voorbeeldgesprek: Claude vragen naar een hubsell-Flow',
    you: 'Jij',
    question: 'Hoe loopt mijn UK-Flow deze maand?',
    tool: 'hubsell · Flow-statistieken',
    answerLead: 'Je Flow "UK SaaS founders" deze maand:',
    rows: [
      { label: 'Bereikte contacten', value: '184' },
      { label: 'Reacties', value: '31' },
      { label: 'Positieve reacties', value: '12' },
    ],
    answerClose: 'De meeste positieve reacties kwamen na het LinkedIn-bericht in stap 3. Zal ik die 12 contacten taggen voor opvolging?',
    followUp: 'Ja, tag ze met "Opvolgen"',
    caption: 'Voorbeeld met voorbeelddata',
  },
};

const fr: ConnectClaudeCopy = {
  eyebrow: 'Assistants IA',
  badge: 'Nouveau',
  hero: { text: 'Pilotez hubsell depuis un chat', cta: 'Connecter votre assistant IA' },
  titlePre: 'Pilotez hubsell ', titleAccent: 'depuis Claude', titlePost: '',
  sub: "Connectez hubsell à Claude et posez vos questions en langage courant. Trouvez des contacts, consultez les résultats de vos Flows, ajoutez des tags et enrichissez des contacts, sans ouvrir l'application.",
  points: [
    'Claude agit en votre nom, uniquement avec les autorisations que vous accordez. Vous pouvez révoquer la connexion à tout moment.',
    "Vous utilisez votre propre abonnement Claude. hubsell ne facture aucun crédit pour l'IA.",
    "hubsell ne voit jamais vos conversations. Claude n'envoie que les questions auxquelles il lui faut une réponse.",
  ],
  cta: 'Connecter Claude',
  others: "ChatGPT, Gemini et les autres assistants IA compatibles MCP se connectent de la même façon.",
  allIntegrations: 'Voir toutes les intégrations',
  chat: {
    aria: "Exemple de conversation : interroger Claude sur un Flow hubsell",
    you: 'Vous',
    question: 'Comment se porte mon Flow UK ce mois-ci ?',
    tool: 'hubsell · statistiques du Flow',
    answerLead: 'Votre Flow « UK SaaS founders » ce mois-ci :',
    rows: [
      { label: 'Contacts touchés', value: '184' },
      { label: 'Réponses', value: '31' },
      { label: 'Réponses positives', value: '12' },
    ],
    answerClose: "La plupart des réponses positives sont arrivées après le message LinkedIn de l'étape 3. Voulez-vous que j'ajoute un tag à ces 12 contacts pour le suivi ?",
    followUp: 'Oui, ajoutez le tag « À relancer »',
    caption: "Exemple avec des données fictives",
  },
};

const es: ConnectClaudeCopy = {
  eyebrow: 'Asistentes de IA',
  badge: 'Nuevo',
  hero: { text: 'Usa hubsell desde un chat', cta: 'Conecta tu asistente de IA' },
  titlePre: 'Usa hubsell ', titleAccent: 'desde Claude', titlePost: '',
  sub: 'Conecta hubsell con Claude y pregunta en lenguaje normal. Encuentra contactos, consulta los resultados de tus Flows, etiqueta y enriquece contactos, sin abrir la app.',
  points: [
    'Claude actúa en tu nombre, solo con los permisos que concedas. Puedes revocar la conexión en cualquier momento.',
    'Usas tu propia suscripción de Claude. hubsell no cobra créditos por la IA.',
    'hubsell nunca ve tus chats. Claude solo envía las preguntas que necesita que se respondan.',
  ],
  cta: 'Conectar Claude',
  others: 'ChatGPT, Gemini y otros asistentes de IA compatibles con MCP se conectan de la misma forma.',
  allIntegrations: 'Ver todas las integraciones',
  chat: {
    aria: 'Conversación de ejemplo: preguntar a Claude por un Flow de hubsell',
    you: 'Tú',
    question: '¿Cómo va mi Flow de UK este mes?',
    tool: 'hubsell · estadísticas del Flow',
    answerLead: 'Tu Flow «UK SaaS founders» este mes:',
    rows: [
      { label: 'Contactos alcanzados', value: '184' },
      { label: 'Respuestas', value: '31' },
      { label: 'Respuestas positivas', value: '12' },
    ],
    answerClose: 'La mayoría de las respuestas positivas llegaron tras el mensaje de LinkedIn del paso 3. ¿Etiqueto esos 12 contactos para el seguimiento?',
    followUp: 'Sí, etiquétalos como «Seguimiento»',
    caption: 'Ejemplo con datos de muestra',
  },
};

const pt: ConnectClaudeCopy = {
  eyebrow: 'Assistentes de IA',
  badge: 'Novo',
  hero: { text: 'Use a hubsell por um chat', cta: 'Conecte seu assistente de IA' },
  titlePre: 'Use a hubsell ', titleAccent: 'pelo Claude', titlePost: '',
  sub: 'Conecte a hubsell ao Claude e pergunte em linguagem comum. Encontre contatos, veja os resultados dos seus Flows, adicione tags e enriqueça contatos, sem abrir o app.',
  points: [
    'O Claude age em seu nome, só com as permissões que você conceder. Você pode revogar a conexão a qualquer momento.',
    'Você usa a sua própria assinatura do Claude. A hubsell não cobra créditos pela IA.',
    'A hubsell nunca vê seus chats. O Claude só envia as perguntas que precisa que sejam respondidas.',
  ],
  cta: 'Conectar o Claude',
  others: 'ChatGPT, Gemini e outros assistentes de IA compatíveis com MCP se conectam do mesmo jeito.',
  allIntegrations: 'Ver todas as integrações',
  chat: {
    aria: 'Conversa de exemplo: perguntar ao Claude sobre um Flow da hubsell',
    you: 'Você',
    question: 'Como está o meu Flow do Reino Unido neste mês?',
    tool: 'hubsell · estatísticas do Flow',
    answerLead: 'Seu Flow "UK SaaS founders" neste mês:',
    rows: [
      { label: 'Contatos alcançados', value: '184' },
      { label: 'Respostas', value: '31' },
      { label: 'Respostas positivas', value: '12' },
    ],
    answerClose: 'A maioria das respostas positivas veio depois da mensagem do LinkedIn na etapa 3. Quer que eu adicione uma tag a esses 12 contatos para o follow-up?',
    followUp: 'Sim, adicione a tag "Follow-up"',
    caption: 'Exemplo com dados de amostra',
  },
};

const copy: Record<Locale, ConnectClaudeCopy> = { en, de, nl, fr, es, pt };

export function getConnectClaude(L: Locale): ConnectClaudeCopy {
  return copy[L] ?? copy[defaultLocale];
}
