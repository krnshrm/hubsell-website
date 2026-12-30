import type { FeaturePage } from './types';

export const page: FeaturePage = {
  title: 'AI-assistenten voor outbound: Hubert, Hannah, MCP | hubsell',
  metaDescription: 'Outbound vanuit een chat. Hubert en Hannah werken in hubsell, of koppel ChatGPT, Claude, Gemini of elke MCP-assistent. Er wordt niets ongevraagd verstuurd.',
  name: 'AI-assistenten',
  h1Pre: 'Stuur je outbound aan ', h1Accent: 'vanuit een chat', h1Post: ', met de regels die jij stelt',
  sub: 'Hubert en Hannah zijn de assistenten in hubsell. Of koppel de AI-assistent die je al gebruikt. Beide werken met je contacten, signalen en flows, met dezelfde rechten als jij, en vragen het eerst voordat er iets wordt verstuurd of uitgegeven.',
  plan: 'Je eigen AI-assistent koppelen hoort bij elk abonnement. Hubert en Hannah horen bij Grow, Scale en Enterprise.',
  blocks: [
    {
      eyebrow: 'Hubert en Hannah',
      titlePre: 'Twee assistenten ', titleAccent: 'in de app', titlePost: '',
      sub: 'Open de chat op elke pagina. Hubert gaat over data, sourcing en signalen. Hannah gaat over outreach, flows en content. Ze werken met de gegevens van je account, met dezelfde rechten als jij.',
      points: [
        'Vraag welke signalen het best passen, wat een flow deze week deed of welke contacten nog geen e-mailadres hebben',
        'Laat ze contacten taggen, naar een lijst verplaatsen, een flow bouwen of een monitor instellen',
        'Alles wat mensen mailt of credits kost, wacht op jouw akkoord',
        'Betaald met hubsell-credits, of met de eigen AI-sleutel van je account',
      ],
      note: 'Op Grow, Scale en Enterprise.',
      alts: ['De chat in hubsell: Hubert zet de beste signalen van deze week op een rij en vraagt het eerst voordat hij ze aan een flow toevoegt'],
    },
    {
      eyebrow: 'Je eigen AI-assistent',
      titlePre: 'Of koppel de assistent ', titleAccent: 'die je al gebruikt', titlePost: '',
      sub: 'hubsell is een connector voor elke AI-assistent die MCP ondersteunt: ChatGPT, Claude, Gemini, Mistral, Cursor en andere. Je logt in met je hubsell-account, kiest wat de assistent mag, en werkt vanuit de chat die je toch al de hele dag open hebt.',
      points: [
        'Contacten, lijsten en eigen velden zoeken, importeren, taggen en bijwerken',
        'Contacten verrijken en LinkedIn-zoekopdrachten starten',
        'Flows bouwen, controleren, wijzigen en starten, inclusief de berichttekst en de planning',
        'Activiteit, resultaten en antwoorden van flows lezen',
        'Signaalmonitors instellen, en signalen accepteren of afwijzen',
        'Playbooks en bouwstenen lezen en schrijven (Scale en Enterprise)',
      ],
      note: 'Je gebruikt je eigen AI-abonnement. hubsell rekent geen credits voor de AI zelf, alleen voor verrijking, net als in de app.',
      link: 'Lees de handleiding',
      alts: [],
    },
  ],
  steps: {
    eyebrow: 'Koppelen', pre: 'Je eigen assistent, ', accent: 'in drie stappen', post: '',
    items: [
      { title: 'Voeg hubsell toe aan je AI-app', body: 'Voeg https://mcp.hubsell.com/mcp toe als connector in je AI-app en log in met je hubsell-account.' },
      { title: 'Kies de rechten', body: 'Lezen, Schrijven, Credits gebruiken en E-mails versturen vink je één voor één aan. Laat uit wat je nog niet nodig hebt.' },
      { title: 'Vraag het in gewone taal', body: '“Welke contacten reageerden deze maand positief?” “Bouw een flow met drie stappen voor deze lijst.” De assistent doet het werk en vraagt het eerst voordat hij iets verstuurt of credits gebruikt.' },
    ],
  },
  facts: {
    eyebrow: 'Vangrails', pre: 'Een assistent kan wat jij kunt, ', accent: 'en niet meer', post: '',
    items: [
      { title: 'Dezelfde rechten als jij', body: 'Een assistent handelt namens jou, met jouw rol. Wat jij in de app niet kunt, kan hij vanuit een chat ook niet.' },
      { title: 'Een mens zegt ja', body: 'Contacten verrijken, ze aan een flow toevoegen en een flow starten wachten op je uitdrukkelijke akkoord, waarbij het aantal contacten wordt genoemd.' },
      { title: 'Nieuwe stappen staan eerst uit', body: 'Een stap die een assistent aan een flow toevoegt, loopt pas als hij wordt aangezet.' },
      { title: 'Actieve flows zijn beschermd', body: 'Om een actieve flow te wijzigen is de naam van de flow nodig, door jou zelf getypt.' },
      { title: 'Verwijderen staat standaard uit', body: 'Een assistent kan alleen verwijderen als je dat recht hebt aangevinkt, en maar één ding tegelijk.' },
      { title: 'Op elk moment intrekken', body: 'Je profiel toont elke gekoppelde app en elk token, en wanneer het voor het laatst is gebruikt. Eén klik beëindigt de toegang.' },
    ],
  },
  faq: {
    eyebrow: 'Vragen', pre: 'Antwoorden over ', accent: 'AI-assistenten', post: '',
    items: [
      { question: 'Wie zijn Hubert en Hannah?', answer: 'De twee AI-assistenten van hubsell in de app. Hubert gaat over data, sourcing en signalen; Hannah gaat over outreach, flows en content. Je praat met ze in de chat op elke pagina. Ze horen bij Grow, Scale en Enterprise.' },
      { question: 'Welke AI-assistenten kan ik koppelen?', answer: 'Elke app waarin je een MCP-server via een adres kunt toevoegen en erop kunt inloggen, zoals ChatGPT, Claude, Gemini, Mistral, Perplexity, Microsoft Copilot Studio en Cursor. Sommige apps bieden connectors alleen in bepaalde abonnementen of landen aan. In de <a href="/knowledge/use-hubsell-with-your-ai-assistant/">handleiding</a> staan de stappen per app.' },
      { question: 'Wat is MCP?', answer: 'Het Model Context Protocol is een open standaard waarmee een AI-assistent de tools van een ander product kan gebruiken. hubsell heeft een MCP-server, dus je assistent werkt met je hubsell-account zelf en niet met een kopie van je gegevens.' },
      { question: 'Kost het hubsell-credits?', answer: 'Met je eigen assistent kost alleen verrijking credits, precies zoals in de app; de AI draait op je eigen abonnement. Hubert en Hannah worden betaald met hubsell-credits, of met de eigen AI-sleutel van je account.' },
      { question: 'Kan een assistent e-mails versturen zonder te vragen?', answer: 'Alleen als je hem het recht “E-mails versturen” hebt gegeven, en hubsell vraagt elke assistent om het eerst te vragen voordat hij contacten aan een flow toevoegt of een flow start. Laat “E-mails versturen” uit tot je het nodig hebt.' },
      { question: 'Ziet hubsell mijn chats?', answer: 'Nee. Met je eigen assistent blijft het gesprek in je AI-app. hubsell ontvangt alleen de verzoeken die de assistent aan je account doet.' },
    ],
  },
  closing: { pre: 'Geef je AI-assistent ', accent: 'een salesplatform', post: ' om mee te werken', sub: 'Plan een demo, of koppel je assistent met de handleiding als je al een hubsell-account hebt.' },
};
