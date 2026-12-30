import type { FeaturePage } from './types';

export const page: FeaturePage = {
  title: 'LinkedIn-automatisering met e-mail in één flow | hubsell',
  metaDescription: 'LinkedIn-automatisering in hubsell: connectieverzoeken, berichten, InMail, profielbezoeken en volgen, samen met e-mail in één flow, met limieten per afzender.',
  name: 'LinkedIn-automatisering',
  h1Pre: 'LinkedIn-automatisering die ', h1Accent: 'samenwerkt met e-mail', h1Post: '',
  sub: 'Connectieverzoeken, berichten, InMail, profielbezoeken en volgen lopen als stappen van een flow, naast je e-mails, vanuit het eigen LinkedIn-account van elke afzender en binnen de daglimieten die jij instelt.',
  screenAlt: 'Een flow in de flow-editor van hubsell met LinkedIn- en e-mailstappen',
  blocks: [
    {
      eyebrow: 'LinkedIn-stappen',
      titlePre: 'Elke LinkedIn-stap, ', titleAccent: 'als onderdeel van een flow', titlePost: '',
      sub: 'Elke stap is één actie op LinkedIn. Zet de stappen in de volgorde die jij wilt, met wachttijden en voorwaarden ertussen.',
      points: [
        'Connectieverzoek, met of zonder notitie',
        'Direct bericht aan een connectie',
        'InMail, gratis naar open profielen of betaald',
        'Profielbezoek',
        'Een contact volgen en ontvolgen',
        'Een connectie uitnodigen om je bedrijfspagina te volgen',
        'Een connectieverzoek intrekken',
      ],
      alts: [],
    },
    {
      eyebrow: 'Voorwaarden',
      titlePre: 'Een flow die controleert ', titleAccent: 'voordat hij iets doet', titlePost: '',
      sub: 'Niet elk contact heeft een e-mailadres, en niet iedereen accepteert een verzoek. Voorwaarden sturen elke persoon het pad op dat bij die persoon past.',
      points: [
        'Connectie geaccepteerd, niet geaccepteerd of al verbonden',
        'Is verbonden op LinkedIn, heeft open profiel',
        'Heeft e-mail, heeft LinkedIn-URL',
        'E-mail geopend',
      ],
      note: 'Een antwoord op LinkedIn of per e-mail stopt de flow voor dat contact.',
      link: 'Bekijk multichannel outreach',
      alts: ['De contacten van een flow met de status van elke persoon'],
    },
  ],
  steps: {
    eyebrow: 'Zo werkt het', pre: 'Van een gekoppeld account naar ', accent: 'het eerste antwoord', post: '',
    items: [
      { title: 'Koppel LinkedIn', body: 'Elke afzender koppelt het eigen LinkedIn-account, naast de eigen Gmail- of Microsoft-mailbox.' },
      { title: 'Bouw de flow', body: 'Voeg in de editor LinkedIn- en e-mailstappen, wachttijden en voorwaarden toe, of laat je AI-assistent de flow bouwen.' },
      { title: 'Stel de limieten in', body: 'Contacten per dag, acties per afzender per dag, verzenddagen en verzendtijden, een willekeurige vertraging en de tijdzone.' },
      { title: 'Lees de antwoorden', body: 'hubsell herkent antwoorden op LinkedIn en per e-mail, stopt de flow voor dat contact en meldt het aan de afzender.' },
    ],
  },
  facts: {
    eyebrow: 'Zorgvuldigheid', pre: 'Voorzichtig met ', accent: 'je LinkedIn-account', post: '',
    items: [
      { title: 'Limieten per afzender', body: 'Elke afzender heeft eigen daglimieten, zodat één drukke flow een account niet te ver drijft.' },
      { title: 'Alleen in werktijd', body: 'Verzenddagen, verzendtijden en een willekeurige vertraging houden de acties binnen werktijd en uit elkaar.' },
      { title: 'Vanuit het eigen account van de afzender', body: 'Verzoeken en berichten gaan uit vanaf het eigen profiel van de afzender, en antwoorden komen binnen in de eigen LinkedIn-inbox.' },
      { title: 'Versturen als teamgenoot', body: 'Vanaf Grow kan één persoon flows draaien die versturen vanuit de accounts van collega’s.' },
      { title: 'E-mail in dezelfde flow', body: 'Als een verzoek niet wordt geaccepteerd, kan de flow per e-mail verdergaan, en andersom.' },
      { title: 'Geschiedenis en Statistieken', body: 'Elke actie staat in de Geschiedenis van de flow, en Statistieken tonen de cijfers per stap.' },
    ],
  },
  faq: {
    eyebrow: 'Vragen', pre: 'Antwoorden over ', accent: 'LinkedIn-automatisering', post: '',
    items: [
      { question: 'Is LinkedIn-automatisering veilig voor mijn account?', answer: 'Dat kan geen enkele tool beloven: LinkedIn beperkt hoeveel een lid mag doen. hubsell houdt elke afzender binnen de daglimieten die jij instelt en spreidt de acties met een willekeurige vertraging over je verzendtijden. Begin laag en verhoog de limieten stap voor stap.' },
      { question: 'Welke LinkedIn-acties kan een flow uitvoeren?', answer: 'Connectieverzoeken met of zonder notitie, directe berichten, InMail (gratis naar open profielen, of betaald), profielbezoeken, een contact volgen en ontvolgen, een connectie uitnodigen om je bedrijfspagina te volgen, en een verzoek intrekken.' },
      { question: 'Kan ik LinkedIn en e-mail combineren?', answer: 'Ja, daar is een flow voor. LinkedIn- en e-mailstappen staan in één flow met voorwaarden ertussen, bijvoorbeeld: stuur een connectieverzoek, en stuur een e-mail als het na een week niet is geaccepteerd. Zie <a href="/nl/platform/multichannel-outreach/">multichannel outreach</a>.' },
      { question: 'Hoe merkt hubsell een antwoord op LinkedIn op?', answer: 'hubsell leest de berichten van het gekoppelde account, stopt de flow voor een contact dat heeft geantwoord en meldt het aan de afzender, per e-mail en in de app.' },
      { question: 'Kan een flow LinkedIn-spraakberichten versturen?', answer: 'Nee. hubsell biedt geen spraakberichten.' },
      { question: 'Kan mijn AI-assistent een LinkedIn-flow bouwen?', answer: 'Ja. Hannah in de app, en elke <a href="/nl/platform/ai-assistants/">AI-assistent die je koppelt</a>, kan een flow bouwen met LinkedIn- en e-mailstappen. De stappen die de assistent toevoegt staan eerst uit, en voor het starten van de flow is jouw akkoord nodig.' },
    ],
  },
  closing: { pre: 'Zet LinkedIn en e-mail ', accent: 'in één flow', post: '', sub: 'Plan een demo om een flow met LinkedIn- en e-mailstappen te zien, of vraag een proefperiode aan.' },
};
