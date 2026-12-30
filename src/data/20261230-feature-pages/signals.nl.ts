import type { FeaturePage } from './types';

export const page: FeaturePage = {
  title: 'Koopsignalen van LinkedIn, omgezet in outreach | hubsell',
  metaDescription: 'hubsell vindt wie op LinkedIn over jouw onderwerpen post, commentaar geeft of reageert, toetst aan je doelgroep en voegt wie je accepteert toe aan een flow.',
  name: 'Signalen',
  h1Pre: 'Koopsignalen van LinkedIn die ', h1Accent: 'gesprekken', h1Post: ' worden',
  sub: 'Monitors volgen LinkedIn-posts, personen, bedrijfspagina’s en zoekwoorden. Iedereen die commentaar geeft, reageert of post, komt binnen als kaart met een fitscore en de post waar het signaal vandaan komt. Jij accepteert wie past, en hubsell verrijkt de contacten en voegt ze toe aan een flow.',
  plan: 'Onderdeel van Grow, Scale en Enterprise, zonder meerprijs. Als je iemand accepteert, wordt het contact verrijkt, en dat kost credits.',
  screenAlt: 'Signalen in hubsell: mensen die reageerden op posts over jouw onderwerpen, elk met een fitscore',
  blocks: [
    {
      eyebrow: 'Monitors',
      titlePre: 'Vier manieren om te zien ', titleAccent: 'wie nu interesse heeft', titlePost: '',
      sub: 'Een monitor is een doorlopende opdracht: volg dit, en laat zien wie erop reageert. hubsell voert hem op vaste tijden uit en brengt je mensen, geen paginaweergaven.',
      points: [
        'Zoekwoord: mensen die posts schrijven over een onderwerp dat jij opgeeft',
        'Post: mensen die commentaar geven op of reageren op één post',
        'Bedrijfspagina: mensen die reageren op de posts van een bedrijf, bijvoorbeeld van een concurrent',
        'Persoon: mensen die reageren op de posts van één persoon',
      ],
      note: 'Signalen komen alleen uit openbare LinkedIn-posts.',
      alts: ['Drie signaalkaarten, elk met de persoon, de post waarop die reageerde en een fitscore'],
    },
    {
      eyebrow: 'Beoordelen',
      titlePre: 'Jij bepaalt wie ', titleAccent: 'een contact', titlePost: ' wordt',
      sub: 'Iedereen wordt getoetst aan je doelgroep voordat je de kaart ziet. Mensen die niet passen, medewerkers van het bedrijf dat je volgt, je eigen collega’s, recruiters en studenten worden uitgefilterd, en je kunt iedereen terugzetten naar beoordelen als de controle het mis had.',
      points: [
        'Een fitscore van 0 tot 100 op elke kaart, met de reden',
        'Accepteer er één, accepteer alles, of laat een monitor accepteren vanaf een minimale score',
        'Geaccepteerde mensen worden verrijkt: alleen LinkedIn-gegevens, of LinkedIn-gegevens en een geverifieerd e-mailadres',
        'Ze komen in de lijst van de monitor, krijgen zijn tags en gaan zijn flow in',
      ],
      alts: ['De contactenlijst met de status van elke persoon', 'Een signaalkaart met de fitscore en de reden waarom de persoon past'],
    },
  ],
  steps: {
    eyebrow: 'Zo werkt het', pre: 'Van een LinkedIn-post naar ', accent: 'een eerste bericht', post: '',
    items: [
      { title: 'Zeg aan wie je verkoopt', body: 'Op Grow een korte beschrijving, op Scale de persona’s en markten van je playbooks. De fitcontrole leest die voor iedereen die een monitor vindt.' },
      { title: 'Stel een monitor in', body: 'Kies een zoekwoord, een post, een bedrijfspagina of een persoon. hubsell toont een schatting van het aantal signalen per maand voordat de monitor start, en jij stelt een maandlimiet in.' },
      { title: 'Beoordeel de kaarten', body: 'Elke kaart toont de persoon, de werkgever, de post en wat de persoon deed. Accepteer, wijs af, of zet automatisch accepteren aan.' },
      { title: 'Begin het gesprek', body: 'Geaccepteerde mensen worden verrijkt en toegevoegd aan de flow die je hebt gekozen, met e-mail- en LinkedIn-stappen vanuit de eigen accounts van je team.' },
    ],
  },
  facts: {
    eyebrow: 'De regels', pre: 'Wat geldt voor ', accent: 'elk signaal', post: '',
    items: [
      { title: 'Live gelezen, niet gekocht', body: 'hubsell leest openbare posts op het moment dat de monitor draait. Er zit geen gekochte intent-data achter.' },
      { title: 'Elk signaal houdt zijn bron', body: 'De post, de datum en het soort interactie blijven bij het contact, zodat je altijd weet waarom iemand op je lijst staat.' },
      { title: 'Gecontroleerd voordat het iets kost', body: 'De fitcontrole loopt voordat iemand een contact wordt. De schatting en de maandlimiet komen voordat een monitor start.' },
      { title: 'Je LinkedIn-account wordt niet gebruikt', body: 'Je eigen LinkedIn-account wordt nooit gebruikt om posts van anderen te lezen. Het wordt alleen gebruikt voor de outreach-stappen die je in een flow zet.' },
      { title: 'Gevoelige onderwerpen blijven erbuiten', body: 'Onderwerpen die iets prijsgeven over gezondheid, politiek, religie, vakbondslidmaatschap of seksualiteit worden niet gevolgd.' },
      { title: 'Niets stapelt zich op', body: 'Signalen die je niet accepteert, worden na 30 dagen verwijderd, en je signalen blijven in je eigen account.' },
    ],
  },
  faq: {
    eyebrow: 'Vragen', pre: 'Antwoorden over ', accent: 'Signalen', post: '',
    items: [
      { question: 'Wat is een koopsignaal?', answer: 'Een <a href="/nl/glossary/buying-signal/">koopsignaal</a> is iets wat een persoon of bedrijf doet en dat erop wijst dat een onderwerp nu voor hen speelt: commentaar geven op een post over een probleem dat jij oplost, reageren op een aankondiging van een concurrent, schrijven over een project. hubsell herkent met Signalen dit soort openbare interactie op LinkedIn en laat je de persoon erachter zien.' },
      { question: 'Welke signalen herkent hubsell?', answer: 'Interactie met openbare LinkedIn-posts: mensen die schrijven over een zoekwoord dat jij opgeeft, en mensen die commentaar geven op of reageren op een post, de posts van een bedrijfspagina of de posts van een persoon die je volgt.' },
      { question: 'Wat kost Signalen?', answer: 'Signalen is onderdeel van Grow, Scale en Enterprise, zonder meerprijs. Als je iemand accepteert, wordt het contact verrijkt. Dat kost credits, tegen dezelfde tarieven als verrijking elders in hubsell. Zie <a href="/nl/pricing/">prijzen</a>.' },
      { question: 'Gebruikt hubsell mijn LinkedIn-account om signalen te vinden?', answer: 'Nee. Signalen komen uit openbare LinkedIn-posts, en je eigen LinkedIn-account wordt niet gebruikt om ze te lezen. Je account wordt alleen gebruikt voor de LinkedIn-stappen van je flows, binnen de daglimieten die jij instelt.' },
      { question: 'Hoe werkt de fitscore?', answer: 'De AI van hubsell toetst de profielheadline van elke persoon en wat diegene schreef aan jouw beschrijving van aan wie je verkoopt, en geeft een score van 0 tot 100 met een reden. Bij een score van 60 of hoger telt iemand als passend. Alle anderen staan 7 dagen onder “Uitgefilterd”, waar je iemand kunt terugzetten naar beoordelen.' },
      { question: 'Kan mijn AI-assistent met Signalen werken?', answer: 'Ja. Hubert, de assistent in de app, en elke <a href="/nl/platform/ai-assistants/">AI-assistent die je koppelt</a> kunnen monitors instellen en wijzigen, signalen opvragen en ze accepteren of afwijzen. Voor het accepteren wordt eerst je akkoord gevraagd, omdat het credits kost en outreach kan starten.' },
    ],
  },
  closing: { pre: 'Zie wie ', accent: 'deze week', post: ' interesse heeft', sub: 'Plan een demo om Signalen te zien op een onderwerp uit jouw markt, of vraag een proefperiode aan.' },
};
