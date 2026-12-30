import type { FeaturePage } from './types';

export const page: FeaturePage = {
  title: 'Sales playbook: aan wie je verkoopt en wat je zegt | hubsell',
  metaDescription: 'Een hubsell-playbook bevat één persona in één markt voor één aanbod, met verhaal en bewijs. Begin met vijf vragen en suggesties van je eigen website.',
  name: 'Playbooks',
  h1Pre: 'Eén plek voor ', h1Accent: 'aan wie je verkoopt', h1Post: ' en wat je zegt',
  sub: 'Beschrijf één keer wat je verkoopt, aan wie, met welk verhaal en met welk bewijs. Een playbook is één persona in één markt voor één aanbod, zodat je team en je AI-assistent vanuit hetzelfde antwoord werken.',
  plan: 'Playbooks is onderdeel van Scale en Enterprise. Sjablonen horen bij elk abonnement.',
  screenAlt: 'Playbooks in hubsell: één per persona en markt, met het verhaal en het bewijs erbij',
  blocks: [
    {
      eyebrow: 'Bouwstenen',
      titlePre: 'Wat je aan wie verkoopt, ', titleAccent: 'één keer opgeschreven', titlePost: '',
      sub: 'Bouwstenen zijn de onderdelen waar elk playbook uit put. Een playbook combineert één aanbod, één persona en één markt met een verhaal en het bewijs dat erbij hoort. Een account kan meerdere playbooks hebben.',
      points: [
        'Aanbod: wat je verkoopt en het probleem dat het oplost',
        'Persona’s: de mensen die je wilt bereiken',
        'Markten: de soorten bedrijven waaraan je verkoopt',
        'Bewijs: resultaten en klantreferenties, elk met een bron',
        'Concurrenten: met wie je wordt vergeleken',
        'Toon: hoe je bedrijf schrijft',
      ],
      alts: [],
    },
    {
      eyebrow: 'In gebruik',
      titlePre: 'Waar je playbooks ', titleAccent: 'aan het werk zijn', titlePost: '',
      sub: 'Een playbook in hubsell is geen document op een gedeelde schijf. Andere delen van het product lezen het.',
      points: [
        'Sjablonen: Sjablonen is een tabblad van Playbooks, en een sjabloon kan bij een playbook horen, zodat het bericht voor een persona naast het verhaal en het bewijs staat',
        'Signalen: de fitcontrole leest de persona’s en markten van je playbooks om te bepalen wie jouw beoordeling waard is',
        'AI-assistenten: Hubert, Hannah en de AI-assistent die je koppelt kunnen playbooks lezen en schrijven, en het playbook opzoeken dat bij een contact past voordat ze iets opstellen',
      ],
      alts: [],
    },
  ],
  steps: {
    eyebrow: 'Begeleide start', pre: 'Vijf vragen, ', accent: 'één per scherm', post: '',
    items: [
      { title: 'Wat verkoop je?', body: 'Je aanbod en het probleem dat het oplost. Hubert stelt een antwoord voor op basis van je website.' },
      { title: 'Wie wil je bereiken?', body: 'De persona voor wie dit playbook is.' },
      { title: 'Bij welke bedrijven?', body: 'De markt: het soort bedrijf waar deze persona het probleem heeft.' },
      { title: 'Waarom zouden ze je geloven?', body: 'Je bewijs. Een suggestie komt altijd met de pagina waarop die is gevonden.' },
      { title: 'Controleer je playbook', body: 'Lees wat Hannah heeft geschreven, pas aan wat niet klopt en sla het playbook op.' },
    ],
    note: 'Bij elke vraag kun je zelf antwoorden of Hubert en Hannah laten beslissen. De suggesties komen van je homepage en maximaal vier pagina’s waarnaar die linkt.',
  },
  facts: {
    eyebrow: 'Waarom het helpt', pre: 'Wat een playbook ', accent: 'je team oplevert', post: '',
    items: [
      { title: 'Eén antwoord op “aan wie verkopen we?”', body: 'Nieuwe collega’s en AI-assistenten lezen dezelfde persona’s en markten, en hoeven niet meer te gokken op basis van oude e-mails.' },
      { title: 'Bewijs waar je achter kunt staan', body: 'Elk bewijs heeft een bron, en een klant wordt alleen genoemd als jij dat hebt toegestaan.' },
      { title: 'Meerdere playbooks, één set bouwstenen', body: 'Voeg een playbook toe als je een nieuwe markt betreedt of een nieuwe persona wilt bereiken, zonder de rest opnieuw te schrijven.' },
      { title: 'Een mens controleert het', body: 'Suggesties zijn voorstellen. Iemand van je team leest het playbook voordat het wordt opgeslagen.' },
      { title: 'Eén toon', body: 'Het account heeft één toon, dus een concept klinkt als jouw bedrijf, wie het ook schrijft.' },
      { title: 'Sjablonen naast het verhaal', body: 'Sjablonen staan op dezelfde plek en kunnen bij een playbook horen.' },
    ],
  },
  faq: {
    eyebrow: 'Vragen', pre: 'Antwoorden over ', accent: 'Playbooks', post: '',
    items: [
      { question: 'Wat is een sales playbook?', answer: 'Een sales playbook legt vast aan wie je verkoopt, wat je hun aanbiedt, welk verhaal je vertelt en welk bewijs je gebruikt, zodat iedereen die outreach doet vanuit hetzelfde antwoord werkt. In hubsell is een playbook één persona in één markt voor één aanbod.' },
      { question: 'Hoe verhoudt een playbook zich tot een Ideal Customer Profile?', answer: 'Een <a href="/nl/glossary/ideal-customer-profile/">Ideal Customer Profile</a> beschrijft de bedrijven die je wilt winnen. In hubsell is dat een markt, en de mensen die je daar bereikt zijn persona’s. Een playbook combineert één markt en één persona met een aanbod, een verhaal en bewijs.' },
      { question: 'Schrijft hubsell mijn outreach vanuit het playbook?', answer: 'Niet binnen een flow. Het playbook bewaart je verhaal, bewijs en toon, en sjablonen kunnen erbij horen. Een AI-assistent die je koppelt kan het playbook lezen dat bij een contact past en daarmee een concept schrijven. Jij bepaalt wat er wordt verstuurd.' },
      { question: 'Waar komen de suggesties vandaan?', answer: 'Van je eigen website: de homepage en maximaal vier pagina’s waarnaar die linkt. Bewijs wordt alleen voorgesteld samen met de pagina waarop het is gevonden, en een klant noemen is altijd jouw beslissing.' },
      { question: 'Bij welk abonnement hoort Playbooks?', answer: 'Scale en Enterprise. Het tabblad Sjablonen hoort bij elk abonnement; een sjabloon aan een playbook koppelen hoort bij Playbooks. Zie <a href="/nl/pricing/">prijzen</a>.' },
    ],
  },
  closing: { pre: 'Schrijf ', accent: 'één keer', post: ' op wat je aan wie verkoopt', sub: 'Plan een demo om te zien hoe een playbook wordt opgebouwd uit de eigen website van een bedrijf.' },
};
