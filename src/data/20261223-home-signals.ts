// Copy of the homepage rebuilt around Signals (HUB-1003, plan hubsell-website M21; approved
// through the mockup of 2026-12-20/21). One object per language. Terms follow the app
// (docs/20261113-1401-APP-TERMS.md): Signale/Signalen/Signaux/Señales/Sinais, Monitore/
// monitors/veilles/monitores, Fit-Score/fitscore/adéquation/encaje/aderência, Zielkunde/
// doelaccount/compte cible/cuenta objetivo/conta-alvo, Organigramm. Nothing here names a
// feature that has not shipped (brief, 2026-12-20): no command line, no AI or data steps.
import type { Locale } from '../i18n/ui';

export type TabId = 'define' | 'detect' | 'enrich' | 'organise' | 'target' | 'convert' | 'iterate' | 'log';

interface FeatureCopy {
  eyebrow: string; titlePre: string; titleAccent: string; titlePost: string; sub: string;
  points: string[]; note?: string; link?: string; alts: string[];
}

export interface HomeSignals {
  meta: { title: string; description: string };
  hero: { eyebrow: string; titlePre: string; titleAccent: string; titlePost: string; sub: string };
  windowLabel: string;
  tabs: Record<TabId, { label: string; alt: string }>;
  strip: { t: string; d: string }[];
  signals: FeatureCopy;
  accounts: FeatureCopy;
  outreach: FeatureCopy;
  ai: {
    eyebrow: string; titlePre: string; titleAccent: string; titlePost: string; sub: string;
    app: { h: string; p: string; alt: string };
    own: { h: string; p: string };
    points: { b: string; t: string }[];
    link: string;
  };
}

const en: HomeSignals = {
  meta: {
    title: 'Outbound sales platform with LinkedIn signals | hubsell',
    description: 'Outbound sales platform: hubsell finds people who engage with LinkedIn posts on your topics, scores their fit and runs email, LinkedIn and calls in one Flow.',
  },
  hero: {
    eyebrow: 'Outbound sales platform',
    titlePre: 'Reach buyers when they ', titleAccent: 'show interest', titlePost: ', not when your list says so.',
    sub: 'hubsell watches LinkedIn for the people who react to, comment on or write about what you sell, scores how well each one fits your target profile, and runs email, LinkedIn and call tasks in one Flow that writes back to your CRM. Work in the app, or from a chat.',
  },
  windowLabel: 'The hubsell loop',
  tabs: {
    define: { label: 'Define', alt: 'Playbooks in hubsell: one per persona and market, with the story to tell and the proof to use' },
    detect: { label: 'Detect', alt: 'Signals in hubsell: people who engaged with posts on your topics, scored against your target profile' },
    enrich: { label: 'Enrich', alt: 'A contact with a verified work email and company data' },
    organise: { label: 'Organise', alt: 'A company page with the organogram' },
    target: { label: 'Target', alt: 'The Flow “Q1 DACH outbound” in the flow editor' },
    convert: { label: 'Convert', alt: 'A positive reply in the contact’s timeline, sorted by sentiment' },
    iterate: { label: 'Iterate', alt: 'Flow statistics per step' },
    log: { label: 'Log', alt: 'The field mapping for HubSpot: contacts and activity written to the CRM' },
  },
  strip: [
    { t: 'Signals', d: 'People who react to, comment on or write posts on your topics, scored against your target profile.' },
    { t: 'Verified contact data', d: 'Work emails found and checked when you need them, catch-all domains included.' },
    { t: 'One Flow, every channel', d: 'Email, LinkedIn and call tasks in the order you set, from your team’s own accounts.' },
    { t: 'CRM sync', d: 'Contacts and accounts in HubSpot, Pipedrive or Salesforce, matched so nothing is duplicated.' },
  ],
  signals: {
    eyebrow: 'Signals',
    titlePre: 'Find the people who are ', titleAccent: 'already talking', titlePost: ' about your topic',
    sub: 'Monitors watch a LinkedIn post, a person, a company page or a keyword. Everyone who comments, reacts or posts arrives as a card for you to review, scored against your target profile, with the reason it fits.',
    points: ['Watch posts, people, company pages and keywords', 'A fit score and a reason on every card', 'Accept by hand, or automatically with a monthly cap', 'Accepted people go straight into the monitor’s Flow'],
    link: 'See how Signals works',
    alts: ['Signal cards with a fit score and the reason each person fits'],
  },
  accounts: {
    eyebrow: 'Accounts',
    titlePre: 'Know who you reach at every ', titleAccent: 'target account', titlePost: '',
    sub: 'Every company gets its own page: the people you have there, by department and seniority, where each one stands in your Flows, and the gaps in the buying committee.',
    points: ['A company page with owner, tags, notes and best status', 'The organogram by department and seniority', 'Contact scores and statuses on every card', 'On Enterprise: whom your team already knows there'],
    note: 'On Scale and Enterprise.',
    alts: ['A company page with owner, target account, tags and best status', 'The organogram of the company by department'],
  },
  outreach: {
    eyebrow: 'Outreach',
    titlePre: 'Then hubsell ', titleAccent: 'does the outreach', titlePost: '',
    sub: 'Accepted people become contacts with verified work emails, and run through email, LinkedIn and call tasks in one Flow. Every step and every reply goes back to your CRM.',
    points: ['Email, LinkedIn and call tasks in one Flow', 'Work emails checked, catch-all domains included', 'Replies detected and sorted for you', 'Contacts and accounts synced to HubSpot, Pipedrive or Salesforce'],
    link: 'See multichannel outreach',
    alts: ['The contacts list with each person’s status', 'A confirmation before hubsell emails people'],
  },
  ai: {
    eyebrow: 'AI chat',
    titlePre: 'Ask in plain language, and ', titleAccent: 'hubsell does the work', titlePost: '',
    sub: 'The AI chat works across all of hubsell: Signals, contacts, companies, Flows and the CRM sync. Use it inside the app, or from the AI assistant you already use.',
    app: {
      h: 'In the app',
      p: 'Open the chat on any page. Ask which signals fit best, what a Flow did this week, or who you know at a company, and have hubsell act on the answer.',
      alt: 'The AI chat in hubsell ranking this week’s best signals and asking before it adds them to a Flow',
    },
    own: { h: 'In your own AI assistant', p: 'Connect hubsell to the assistant your team already uses, through MCP. It works with your hubsell data, with only the permissions you allow.' },
    points: [
      { b: 'Nothing goes out unasked.', t: 'Anything that emails people or spends credits waits for your OK.' },
      { b: 'Your permissions, your call.', t: 'An assistant acts as you, with only what you allow, and you can revoke it at any time.' },
      { b: 'No credits for your own assistant.', t: 'You use your own subscription; hubsell charges nothing for the AI.' },
    ],
    link: 'Connect your AI assistant',
  },
};

const de: HomeSignals = {
  meta: {
    title: 'Outbound-Vertriebsplattform mit LinkedIn-Signalen | hubsell',
    description: 'Outbound-Vertriebsplattform: hubsell findet Personen, die mit LinkedIn-Beiträgen zu Ihren Themen interagieren, bewertet die Passung und steuert E-Mail, LinkedIn und Anrufe.',
  },
  hero: {
    eyebrow: 'Outbound-Vertriebsplattform',
    titlePre: 'Erreichen Sie Käufer, wenn sie ', titleAccent: 'Interesse zeigen', titlePost: ', nicht wenn Ihre Liste es sagt.',
    sub: 'hubsell beobachtet auf LinkedIn, wer auf Themen rund um Ihr Angebot reagiert, sie kommentiert oder darüber schreibt, bewertet, wie gut jede Person zu Ihrer Zielgruppe passt, und steuert E-Mail, LinkedIn und Anrufaufgaben in einem Flow, der in Ihr CRM zurückschreibt. Arbeiten Sie in der App oder per Chat.',
  },
  windowLabel: 'Der hubsell-Kreislauf',
  tabs: {
    define: { label: 'Definieren', alt: 'Playbooks in hubsell: eines pro Persona und Markt, mit der Story und den Belegen dazu' },
    detect: { label: 'Erkennen', alt: 'Signale in hubsell: Personen, die mit Beiträgen zu Ihren Themen interagiert haben, bewertet nach Ihrer Zielgruppe' },
    enrich: { label: 'Anreichern', alt: 'Ein Kontakt mit geprüfter geschäftlicher E-Mail-Adresse und Unternehmensdaten' },
    organise: { label: 'Ordnen', alt: 'Eine Unternehmensseite mit dem Organigramm' },
    target: { label: 'Ansprechen', alt: 'Der Flow „Q1 DACH outbound“ im Flow-Editor' },
    convert: { label: 'Gewinnen', alt: 'Eine positive Antwort in der Timeline des Kontakts, nach Stimmung eingeordnet' },
    iterate: { label: 'Verbessern', alt: 'Flow-Statistiken pro Schritt' },
    log: { label: 'Erfassen', alt: 'Die Feldzuordnung für HubSpot: Kontakte und Aktivitäten werden ins CRM geschrieben' },
  },
  strip: [
    { t: 'Signale', d: 'Personen, die auf Beiträge zu Ihren Themen reagieren, sie kommentieren oder selbst darüber schreiben, bewertet nach Ihrer Zielgruppe.' },
    { t: 'Geprüfte Kontaktdaten', d: 'Geschäftliche E-Mail-Adressen, gefunden und geprüft, wenn Sie sie brauchen, auch bei Catch-all-Domains.' },
    { t: 'Ein Flow, jeder Kanal', d: 'E-Mail, LinkedIn und Anrufaufgaben in der Reihenfolge, die Sie festlegen, über die eigenen Konten Ihres Teams.' },
    { t: 'CRM-Sync', d: 'Kontakte und Unternehmen in HubSpot, Pipedrive oder Salesforce, abgeglichen, damit nichts doppelt angelegt wird.' },
  ],
  signals: {
    eyebrow: 'Signale',
    titlePre: 'Finden Sie die Personen, die ', titleAccent: 'bereits über Ihr Thema sprechen', titlePost: '',
    sub: 'Monitore beobachten einen LinkedIn-Beitrag, eine Person, eine Unternehmensseite oder ein Stichwort. Wer kommentiert, reagiert oder postet, kommt als Karte zu Ihnen zur Prüfung, bewertet nach Ihrer Zielgruppe und mit dem Grund, warum die Person passt.',
    points: ['Beiträge, Personen, Unternehmensseiten und Stichwörter beobachten', 'Fit-Score und Begründung auf jeder Karte', 'Von Hand annehmen oder automatisch, mit einer monatlichen Obergrenze', 'Angenommene Personen kommen direkt in den Flow des Monitors'],
    link: 'So funktionieren Signale',
    alts: ['Signalkarten mit Fit-Score und dem Grund, warum jede Person passt'],
  },
  accounts: {
    eyebrow: 'Unternehmen',
    titlePre: 'Wissen, wen Sie bei jedem ', titleAccent: 'Zielkunden', titlePost: ' erreichen',
    sub: 'Jedes Unternehmen bekommt eine eigene Seite: Ihre Kontakte dort nach Abteilung und Hierarchieebene, wo jede Person in Ihren Flows steht und wo im Buying Center noch jemand fehlt.',
    points: ['Eine Unternehmensseite mit Verantwortlichem, Tags, Notizen und bestem Status', 'Das Organigramm nach Abteilung und Hierarchieebene', 'Kontakt-Score und Status auf jeder Karte', 'Im Enterprise-Tarif: wen Ihr Team dort schon kennt'],
    note: 'In den Tarifen Scale und Enterprise.',
    alts: ['Eine Unternehmensseite mit Verantwortlichem, Zielkunde, Tags und bestem Status', 'Das Organigramm des Unternehmens nach Abteilung'],
  },
  outreach: {
    eyebrow: 'Outreach',
    titlePre: 'Dann übernimmt hubsell ', titleAccent: 'die Ansprache', titlePost: '',
    sub: 'Angenommene Personen werden zu Kontakten mit geprüften geschäftlichen E-Mail-Adressen und durchlaufen E-Mail, LinkedIn und Anrufaufgaben in einem Flow. Jeder Schritt und jede Antwort landet in Ihrem CRM.',
    points: ['E-Mail, LinkedIn und Anrufaufgaben in einem Flow', 'Geschäftliche E-Mail-Adressen geprüft, auch bei Catch-all-Domains', 'Antworten werden erkannt und für Sie eingeordnet', 'Kontakte und Unternehmen synchron mit HubSpot, Pipedrive oder Salesforce'],
    link: 'Multichannel-Outreach ansehen',
    alts: ['Die Kontaktliste mit dem Status jeder Person', 'Eine Rückfrage, bevor hubsell Personen anschreibt'],
  },
  ai: {
    eyebrow: 'KI-Chat',
    titlePre: 'Fragen Sie in normaler Sprache, und ', titleAccent: 'hubsell erledigt den Rest', titlePost: '',
    sub: 'Der KI-Chat arbeitet in ganz hubsell: Signale, Kontakte, Unternehmen, Flows und der CRM-Sync. Nutzen Sie ihn in der App oder aus dem KI-Assistenten, den Sie schon verwenden.',
    app: {
      h: 'In der App',
      p: 'Öffnen Sie den Chat auf jeder Seite. Fragen Sie, welche Signale am besten passen, was ein Flow diese Woche erreicht hat oder wen Sie bei einem Unternehmen kennen, und lassen Sie hubsell danach handeln.',
      alt: 'Der KI-Chat in hubsell ordnet die besten Signale der Woche und fragt nach, bevor er sie einem Flow hinzufügt',
    },
    own: { h: 'In Ihrem eigenen KI-Assistenten', p: 'Verbinden Sie hubsell über MCP mit dem Assistenten, den Ihr Team schon nutzt. Er arbeitet mit Ihren hubsell-Daten, nur mit den Berechtigungen, die Sie erlauben.' },
    points: [
      { b: 'Nichts geht ungefragt raus.', t: 'Alles, was Personen anschreibt oder Credits verbraucht, wartet auf Ihr OK.' },
      { b: 'Ihre Berechtigungen, Ihre Entscheidung.', t: 'Ein Assistent handelt in Ihrem Namen, nur mit dem, was Sie erlauben, und Sie können den Zugang jederzeit widerrufen.' },
      { b: 'Keine Credits für Ihren eigenen Assistenten.', t: 'Sie nutzen Ihr eigenes Abo; hubsell berechnet nichts für die KI.' },
    ],
    link: 'Ihren KI-Assistenten verbinden',
  },
};

const nl: HomeSignals = {
  meta: {
    title: 'Outbound salesplatform met LinkedIn-signalen | hubsell',
    description: 'Outbound salesplatform: hubsell vindt mensen die reageren op LinkedIn-posts over jouw onderwerpen, beoordeelt de fit en voert e-mail, LinkedIn en bellen uit in één flow.',
  },
  hero: {
    eyebrow: 'Outbound salesplatform',
    titlePre: 'Bereik kopers wanneer ze ', titleAccent: 'interesse tonen', titlePost: ', niet wanneer je lijst het zegt.',
    sub: 'hubsell volgt op LinkedIn wie reageert op, commentaar geeft op of schrijft over wat jij verkoopt, beoordeelt hoe goed elke persoon bij je doelgroep past, en voert e-mail, LinkedIn en beltaken uit in één flow die terugschrijft naar je CRM. Werk in de app, of vanuit een chat.',
  },
  windowLabel: 'De hubsell-cyclus',
  tabs: {
    define: { label: 'Bepalen', alt: 'Playbooks in hubsell: één per persona en markt, met het verhaal en het bewijs erbij' },
    detect: { label: 'Opsporen', alt: 'Signalen in hubsell: mensen die reageerden op posts over jouw onderwerpen, beoordeeld tegen je doelgroep' },
    enrich: { label: 'Verrijken', alt: 'Een contact met een gecontroleerd zakelijk e-mailadres en bedrijfsgegevens' },
    organise: { label: 'Ordenen', alt: 'Een bedrijfspagina met het organogram' },
    target: { label: 'Benaderen', alt: 'De flow “Q1 DACH outbound” in de flow-editor' },
    convert: { label: 'Converteren', alt: 'Een positief antwoord in de tijdlijn van het contact, ingedeeld op sentiment' },
    iterate: { label: 'Verbeteren', alt: 'Flowstatistieken per stap' },
    log: { label: 'Vastleggen', alt: 'De veldkoppeling voor HubSpot: contacten en activiteit worden naar het CRM geschreven' },
  },
  strip: [
    { t: 'Signalen', d: 'Mensen die reageren op, commentaar geven op of schrijven over jouw onderwerpen, beoordeeld tegen je doelgroep.' },
    { t: 'Gecontroleerde contactgegevens', d: 'Zakelijke e-mailadressen gevonden en gecontroleerd wanneer je ze nodig hebt, ook bij catch-all-domeinen.' },
    { t: 'Eén flow, elk kanaal', d: 'E-mail, LinkedIn en beltaken in de volgorde die jij kiest, vanuit de eigen accounts van je team.' },
    { t: 'CRM-sync', d: 'Contacten en bedrijven in HubSpot, Pipedrive of Salesforce, gematcht zodat niets dubbel staat.' },
  ],
  signals: {
    eyebrow: 'Signalen',
    titlePre: 'Vind de mensen die ', titleAccent: 'al praten', titlePost: ' over jouw onderwerp',
    sub: 'Monitors volgen een LinkedIn-post, een persoon, een bedrijfspagina of een zoekwoord. Iedereen die reageert, commentaar geeft of post, komt binnen als kaart om te beoordelen, met een fitscore tegen je doelgroep en de reden waarom de persoon past.',
    points: ['Volg posts, personen, bedrijfspagina’s en zoekwoorden', 'Een fitscore en een reden op elke kaart', 'Accepteer met de hand, of automatisch met een maandlimiet', 'Geaccepteerde mensen gaan direct de flow van de monitor in'],
    link: 'Zo werken signalen',
    alts: ['Signaalkaarten met een fitscore en de reden waarom elke persoon past'],
  },
  accounts: {
    eyebrow: 'Accounts',
    titlePre: 'Weet wie je bereikt bij elk ', titleAccent: 'doelaccount', titlePost: '',
    sub: 'Elk bedrijf krijgt een eigen pagina: de mensen die je daar hebt, per afdeling en senioriteit, waar ieder staat in je flows, en de gaten in het inkoopteam.',
    points: ['Een bedrijfspagina met eigenaar, tags, notities en beste status', 'Het organogram per afdeling en senioriteit', 'Contactscore en status op elke kaart', 'Op Enterprise: wie je team daar al kent'],
    note: 'Op Scale en Enterprise.',
    alts: ['Een bedrijfspagina met eigenaar, doelaccount, tags en beste status', 'Het organogram van het bedrijf per afdeling'],
  },
  outreach: {
    eyebrow: 'Outreach',
    titlePre: 'Daarna ', titleAccent: 'doet hubsell de outreach', titlePost: '',
    sub: 'Geaccepteerde mensen worden contacten met gecontroleerde zakelijke e-mailadressen en doorlopen e-mail, LinkedIn en beltaken in één flow. Elke stap en elk antwoord gaat terug naar je CRM.',
    points: ['E-mail, LinkedIn en beltaken in één flow', 'Zakelijke e-mailadressen gecontroleerd, ook bij catch-all-domeinen', 'Antwoorden herkend en voor je ingedeeld', 'Contacten en bedrijven gesynchroniseerd met HubSpot, Pipedrive of Salesforce'],
    link: 'Bekijk multichannel outreach',
    alts: ['De contactenlijst met de status van elke persoon', 'Een bevestiging voordat hubsell mensen mailt'],
  },
  ai: {
    eyebrow: 'AI-chat',
    titlePre: 'Vraag het in gewone taal, en ', titleAccent: 'hubsell doet het werk', titlePost: '',
    sub: 'De AI-chat werkt in heel hubsell: signalen, contacten, bedrijven, flows en de CRM-sync. Gebruik hem in de app, of vanuit de AI-assistent die je al gebruikt.',
    app: {
      h: 'In de app',
      p: 'Open de chat op elke pagina. Vraag welke signalen het best passen, wat een flow deze week deed of wie je kent bij een bedrijf, en laat hubsell op het antwoord handelen.',
      alt: 'De AI-chat in hubsell zet de beste signalen van deze week op een rij en vraagt het eerst voordat hij ze aan een flow toevoegt',
    },
    own: { h: 'In je eigen AI-assistent', p: 'Koppel hubsell via MCP aan de assistent die je team al gebruikt. Hij werkt met je hubsell-gegevens, met alleen de rechten die jij toestaat.' },
    points: [
      { b: 'Niets gaat ongevraagd de deur uit.', t: 'Alles wat mensen mailt of credits kost, wacht op jouw akkoord.' },
      { b: 'Jouw rechten, jouw keuze.', t: 'Een assistent handelt als jou, met alleen wat jij toestaat, en je kunt de toegang altijd intrekken.' },
      { b: 'Geen credits voor je eigen assistent.', t: 'Je gebruikt je eigen abonnement; hubsell rekent niets voor de AI.' },
    ],
    link: 'Koppel je AI-assistent',
  },
};

const fr: HomeSignals = {
  meta: {
    title: 'Plateforme de prospection outbound avec signaux LinkedIn | hubsell',
    description: 'Plateforme de prospection outbound : hubsell repère qui réagit aux publications LinkedIn sur vos sujets, évalue l’adéquation et mène e-mail, LinkedIn et appels dans un Flow.',
  },
  hero: {
    eyebrow: 'Plateforme de prospection outbound',
    titlePre: 'Touchez les acheteurs quand ils ', titleAccent: 'montrent de l’intérêt', titlePost: ', pas quand votre liste le dit.',
    sub: 'hubsell suit sur LinkedIn les personnes qui réagissent, commentent ou écrivent sur ce que vous vendez, évalue leur adéquation avec votre cible et mène e-mails, LinkedIn et tâches d’appel dans un seul Flow qui met à jour votre CRM. Travaillez dans l’application, ou depuis un chat.',
  },
  windowLabel: 'Le cycle hubsell',
  tabs: {
    define: { label: 'Définir', alt: 'Les playbooks dans hubsell : un par persona et par marché, avec le discours à tenir et les preuves à l’appui' },
    detect: { label: 'Repérer', alt: 'Les signaux dans hubsell : les personnes qui ont réagi aux publications sur vos sujets, évaluées selon votre cible' },
    enrich: { label: 'Enrichir', alt: 'Un contact avec une adresse e-mail professionnelle vérifiée et les données de son entreprise' },
    organise: { label: 'Organiser', alt: 'Une page entreprise avec l’organigramme' },
    target: { label: 'Cibler', alt: 'Le Flow « Q1 DACH outbound » dans l’éditeur de Flow' },
    convert: { label: 'Convertir', alt: 'Une réponse positive dans l’historique du contact, classée selon le ton' },
    iterate: { label: 'Améliorer', alt: 'Les statistiques du Flow par étape' },
    log: { label: 'Enregistrer', alt: 'Le mappage des champs pour HubSpot : contacts et activités écrits dans le CRM' },
  },
  strip: [
    { t: 'Signaux', d: 'Les personnes qui réagissent, commentent ou publient sur vos sujets, évaluées selon votre cible.' },
    { t: 'Données de contact vérifiées', d: 'Des adresses e-mail professionnelles trouvées et vérifiées au moment voulu, domaines catch-all compris.' },
    { t: 'Un Flow, tous les canaux', d: 'E-mail, LinkedIn et tâches d’appel dans l’ordre que vous choisissez, depuis les comptes de votre équipe.' },
    { t: 'Synchronisation CRM', d: 'Contacts et entreprises dans HubSpot, Pipedrive ou Salesforce, rapprochés pour éviter tout doublon.' },
  ],
  signals: {
    eyebrow: 'Signaux',
    titlePre: 'Trouvez les personnes qui ', titleAccent: 'parlent déjà', titlePost: ' de votre sujet',
    sub: 'Les veilles suivent une publication LinkedIn, une personne, une page entreprise ou un mot-clé. Chaque personne qui commente, réagit ou publie arrive sous forme de carte à examiner, évaluée selon votre cible, avec la raison de son adéquation.',
    points: ['Suivez des publications, des personnes, des pages entreprise et des mots-clés', 'Une adéquation et une raison sur chaque carte', 'Acceptez à la main, ou automatiquement avec un plafond mensuel', 'Les personnes acceptées entrent directement dans le Flow de la veille'],
    link: 'Découvrir les signaux',
    alts: ['Des cartes de signaux avec l’adéquation et la raison pour chaque personne'],
  },
  accounts: {
    eyebrow: 'Comptes',
    titlePre: 'Sachez qui vous touchez dans chaque ', titleAccent: 'compte cible', titlePost: '',
    sub: 'Chaque entreprise a sa propre page : vos contacts sur place par service et niveau hiérarchique, où chacun en est dans vos Flows, et les trous dans le comité d’achat.',
    points: ['Une page entreprise avec propriétaire, tags, notes et meilleur statut', 'L’organigramme par service et niveau hiérarchique', 'Score du contact et statut sur chaque carte', 'Avec Enterprise : qui votre équipe connaît déjà sur place'],
    note: 'Avec les formules Scale et Enterprise.',
    alts: ['Une page entreprise avec propriétaire, compte cible, tags et meilleur statut', 'L’organigramme de l’entreprise par service'],
  },
  outreach: {
    eyebrow: 'Prospection',
    titlePre: 'Puis hubsell ', titleAccent: 'mène la prospection', titlePost: '',
    sub: 'Les personnes acceptées deviennent des contacts avec des adresses e-mail professionnelles vérifiées et passent par e-mail, LinkedIn et tâches d’appel dans un seul Flow. Chaque étape et chaque réponse remonte dans votre CRM.',
    points: ['E-mail, LinkedIn et tâches d’appel dans un seul Flow', 'Adresses e-mail professionnelles vérifiées, domaines catch-all compris', 'Réponses détectées et classées pour vous', 'Contacts et entreprises synchronisés avec HubSpot, Pipedrive ou Salesforce'],
    link: 'Voir la prospection multicanale',
    alts: ['La liste des contacts avec le statut de chaque personne', 'Une confirmation avant que hubsell n’envoie des e-mails'],
  },
  ai: {
    eyebrow: 'Chat IA',
    titlePre: 'Demandez en langage courant, ', titleAccent: 'hubsell fait le travail', titlePost: '',
    sub: 'Le chat IA fonctionne dans tout hubsell : signaux, contacts, entreprises, Flows et synchronisation CRM. Utilisez-le dans l’application, ou depuis l’assistant IA que vous utilisez déjà.',
    app: {
      h: 'Dans l’application',
      p: 'Ouvrez le chat sur n’importe quelle page. Demandez quels signaux correspondent le mieux, ce qu’un Flow a donné cette semaine ou qui vous connaissez dans une entreprise, et laissez hubsell agir sur la réponse.',
      alt: 'Le chat IA de hubsell classe les meilleurs signaux de la semaine et demande votre accord avant de les ajouter à un Flow',
    },
    own: { h: 'Dans votre propre assistant IA', p: 'Connectez hubsell à l’assistant que votre équipe utilise déjà, via MCP. Il travaille avec vos données hubsell, avec seulement les droits que vous accordez.' },
    points: [
      { b: 'Rien ne part sans votre accord.', t: 'Tout ce qui envoie des e-mails ou consomme des crédits attend votre feu vert.' },
      { b: 'Vos droits, votre décision.', t: 'Un assistant agit en votre nom, avec seulement ce que vous autorisez, et vous pouvez retirer l’accès à tout moment.' },
      { b: 'Aucun crédit pour votre propre assistant.', t: 'Vous utilisez votre propre abonnement ; hubsell ne facture rien pour l’IA.' },
    ],
    link: 'Connecter votre assistant IA',
  },
};

const es: HomeSignals = {
  meta: {
    title: 'Plataforma de ventas outbound con señales de LinkedIn | hubsell',
    description: 'Plataforma de ventas outbound: hubsell encuentra a quien interactúa con publicaciones de LinkedIn sobre tus temas, valora su encaje y lleva email, LinkedIn y llamadas en un Flow.',
  },
  hero: {
    eyebrow: 'Plataforma de ventas outbound',
    titlePre: 'Llega a los compradores cuando ', titleAccent: 'muestran interés', titlePost: ', no cuando lo dice tu lista.',
    sub: 'hubsell sigue en LinkedIn a las personas que reaccionan, comentan o escriben sobre lo que vendes, valora cómo encaja cada una con tu público objetivo y lleva email, LinkedIn y tareas de llamada en un solo Flow que escribe de vuelta en tu CRM. Trabaja en la aplicación o desde un chat.',
  },
  windowLabel: 'El ciclo de hubsell',
  tabs: {
    define: { label: 'Definir', alt: 'Playbooks en hubsell: uno por persona y mercado, con el mensaje y las pruebas que lo respaldan' },
    detect: { label: 'Detectar', alt: 'Señales en hubsell: personas que interactuaron con publicaciones sobre tus temas, valoradas según tu público objetivo' },
    enrich: { label: 'Enriquecer', alt: 'Un contacto con un email de trabajo verificado y los datos de su empresa' },
    organise: { label: 'Organizar', alt: 'Una página de empresa con el organigrama' },
    target: { label: 'Dirigir', alt: 'El Flow «Q1 DACH outbound» en el editor de Flows' },
    convert: { label: 'Convertir', alt: 'Una respuesta positiva en la cronología del contacto, clasificada por tono' },
    iterate: { label: 'Mejorar', alt: 'Estadísticas del Flow por paso' },
    log: { label: 'Registrar', alt: 'El mapeo de campos para HubSpot: contactos y actividad escritos en el CRM' },
  },
  strip: [
    { t: 'Señales', d: 'Personas que reaccionan, comentan o publican sobre tus temas, valoradas según tu público objetivo.' },
    { t: 'Datos de contacto verificados', d: 'Emails de trabajo encontrados y comprobados cuando los necesitas, también en dominios catch-all.' },
    { t: 'Un Flow, todos los canales', d: 'Email, LinkedIn y tareas de llamada en el orden que tú decides, desde las cuentas de tu equipo.' },
    { t: 'Sincronización con el CRM', d: 'Contactos y empresas en HubSpot, Pipedrive o Salesforce, cruzados para que nada se duplique.' },
  ],
  signals: {
    eyebrow: 'Señales',
    titlePre: 'Encuentra a las personas que ', titleAccent: 'ya hablan', titlePost: ' de tu tema',
    sub: 'Los monitores siguen una publicación de LinkedIn, una persona, una página de empresa o una palabra clave. Quien comenta, reacciona o publica llega como una tarjeta por revisar, valorada según tu público objetivo y con el motivo de su encaje.',
    points: ['Sigue publicaciones, personas, páginas de empresa y palabras clave', 'Un encaje y un motivo en cada tarjeta', 'Acepta a mano, o automáticamente con un límite mensual', 'Las personas aceptadas entran directamente en el Flow del monitor'],
    link: 'Cómo funcionan las señales',
    alts: ['Tarjetas de señales con el encaje y el motivo de cada persona'],
  },
  accounts: {
    eyebrow: 'Cuentas',
    titlePre: 'Sabe a quién llegas en cada ', titleAccent: 'cuenta objetivo', titlePost: '',
    sub: 'Cada empresa tiene su propia página: tus contactos allí por departamento y nivel jerárquico, en qué punto está cada uno en tus Flows y qué falta en el comité de compra.',
    points: ['Una página de empresa con propietario, etiquetas, notas y mejor estado', 'El organigrama por departamento y nivel jerárquico', 'Puntuación del contacto y estado en cada tarjeta', 'En Enterprise: a quién conoce ya tu equipo allí'],
    note: 'En los planes Scale y Enterprise.',
    alts: ['Una página de empresa con propietario, cuenta objetivo, etiquetas y mejor estado', 'El organigrama de la empresa por departamento'],
  },
  outreach: {
    eyebrow: 'Prospección',
    titlePre: 'Después, hubsell ', titleAccent: 'hace la prospección', titlePost: '',
    sub: 'Las personas aceptadas se convierten en contactos con emails de trabajo verificados y pasan por email, LinkedIn y tareas de llamada en un solo Flow. Cada paso y cada respuesta vuelven a tu CRM.',
    points: ['Email, LinkedIn y tareas de llamada en un solo Flow', 'Emails de trabajo comprobados, también en dominios catch-all', 'Respuestas detectadas y clasificadas por ti', 'Contactos y empresas sincronizados con HubSpot, Pipedrive o Salesforce'],
    link: 'Ver la prospección multicanal',
    alts: ['La lista de contactos con el estado de cada persona', 'Una confirmación antes de que hubsell envíe emails'],
  },
  ai: {
    eyebrow: 'Chat con IA',
    titlePre: 'Pide en lenguaje normal y ', titleAccent: 'hubsell hace el trabajo', titlePost: '',
    sub: 'El chat con IA funciona en todo hubsell: señales, contactos, empresas, Flows y la sincronización con el CRM. Úsalo en la aplicación o desde el asistente de IA que ya usas.',
    app: {
      h: 'En la aplicación',
      p: 'Abre el chat en cualquier página. Pregunta qué señales encajan mejor, qué hizo un Flow esta semana o a quién conoces en una empresa, y deja que hubsell actúe sobre la respuesta.',
      alt: 'El chat con IA de hubsell ordena las mejores señales de la semana y pregunta antes de añadirlas a un Flow',
    },
    own: { h: 'En tu propio asistente de IA', p: 'Conecta hubsell al asistente que tu equipo ya usa, mediante MCP. Trabaja con tus datos de hubsell, solo con los permisos que tú das.' },
    points: [
      { b: 'Nada sale sin preguntar.', t: 'Todo lo que envía emails o gasta créditos espera tu visto bueno.' },
      { b: 'Tus permisos, tu decisión.', t: 'Un asistente actúa como tú, solo con lo que permites, y puedes retirarle el acceso cuando quieras.' },
      { b: 'Sin créditos para tu propio asistente.', t: 'Usas tu propia suscripción; hubsell no cobra nada por la IA.' },
    ],
    link: 'Conecta tu asistente de IA',
  },
};

const pt: HomeSignals = {
  meta: {
    title: 'Plataforma de vendas outbound com sinais do LinkedIn | hubsell',
    description: 'Plataforma de vendas outbound: a hubsell encontra quem interage com publicações do LinkedIn sobre seus temas, avalia a aderência e conduz e-mail, LinkedIn e ligações em um Flow.',
  },
  hero: {
    eyebrow: 'Plataforma de vendas outbound',
    titlePre: 'Alcance compradores quando eles ', titleAccent: 'demonstram interesse', titlePost: ', não quando sua lista manda.',
    sub: 'A hubsell acompanha no LinkedIn as pessoas que reagem, comentam ou escrevem sobre o que você vende, avalia a aderência de cada uma ao seu público-alvo e conduz e-mail, LinkedIn e tarefas de ligação em um único Flow que registra tudo no seu CRM. Trabalhe no aplicativo ou por um chat.',
  },
  windowLabel: 'O ciclo da hubsell',
  tabs: {
    define: { label: 'Definir', alt: 'Playbooks na hubsell: um por persona e mercado, com a história a contar e as provas que a sustentam' },
    detect: { label: 'Detectar', alt: 'Sinais na hubsell: pessoas que interagiram com publicações sobre seus temas, avaliadas pelo seu público-alvo' },
    enrich: { label: 'Enriquecer', alt: 'Um contato com e-mail corporativo verificado e dados da empresa' },
    organise: { label: 'Organizar', alt: 'Uma página de empresa com o organograma' },
    target: { label: 'Abordar', alt: 'O Flow “Q1 DACH outbound” no editor de Flows' },
    convert: { label: 'Converter', alt: 'Uma resposta positiva na linha do tempo do contato, classificada pelo tom' },
    iterate: { label: 'Melhorar', alt: 'Estatísticas do Flow por etapa' },
    log: { label: 'Registrar', alt: 'O mapeamento de campos do HubSpot: contatos e atividades gravados no CRM' },
  },
  strip: [
    { t: 'Sinais', d: 'Pessoas que reagem, comentam ou publicam sobre seus temas, avaliadas pelo seu público-alvo.' },
    { t: 'Dados de contato verificados', d: 'E-mails corporativos encontrados e verificados quando você precisa, inclusive em domínios catch-all.' },
    { t: 'Um Flow, todos os canais', d: 'E-mail, LinkedIn e tarefas de ligação na ordem que você define, a partir das contas da sua equipe.' },
    { t: 'Sincronização com o CRM', d: 'Contatos e empresas no HubSpot, Pipedrive ou Salesforce, cruzados para que nada se duplique.' },
  ],
  signals: {
    eyebrow: 'Sinais',
    titlePre: 'Encontre as pessoas que ', titleAccent: 'já estão falando', titlePost: ' sobre o seu tema',
    sub: 'Os monitores acompanham uma publicação do LinkedIn, uma pessoa, uma página de empresa ou uma palavra-chave. Quem comenta, reage ou publica chega como um cartão para revisar, avaliado pelo seu público-alvo, com o motivo da aderência.',
    points: ['Acompanhe publicações, pessoas, páginas de empresa e palavras-chave', 'Uma aderência e um motivo em cada cartão', 'Aceite manualmente, ou automaticamente com um limite mensal', 'As pessoas aceitas entram direto no Flow do monitor'],
    link: 'Como funcionam os sinais',
    alts: ['Cartões de sinais com a aderência e o motivo de cada pessoa'],
  },
  accounts: {
    eyebrow: 'Contas',
    titlePre: 'Saiba quem você alcança em cada ', titleAccent: 'conta-alvo', titlePost: '',
    sub: 'Cada empresa ganha sua própria página: seus contatos lá por departamento e senioridade, em que ponto cada um está nos seus Flows e as lacunas no comitê de compra.',
    points: ['Uma página de empresa com responsável, tags, notas e melhor status', 'O organograma por departamento e senioridade', 'Pontuação do contato e status em cada cartão', 'No Enterprise: quem sua equipe já conhece lá'],
    note: 'Nos planos Scale e Enterprise.',
    alts: ['Uma página de empresa com responsável, conta-alvo, tags e melhor status', 'O organograma da empresa por departamento'],
  },
  outreach: {
    eyebrow: 'Prospecção',
    titlePre: 'Depois, a hubsell ', titleAccent: 'faz a prospecção', titlePost: '',
    sub: 'As pessoas aceitas viram contatos com e-mails corporativos verificados e passam por e-mail, LinkedIn e tarefas de ligação em um único Flow. Cada etapa e cada resposta voltam para o seu CRM.',
    points: ['E-mail, LinkedIn e tarefas de ligação em um único Flow', 'E-mails corporativos verificados, inclusive em domínios catch-all', 'Respostas detectadas e classificadas para você', 'Contatos e empresas sincronizados com HubSpot, Pipedrive ou Salesforce'],
    link: 'Ver a prospecção multicanal',
    alts: ['A lista de contatos com o status de cada pessoa', 'Uma confirmação antes de a hubsell enviar e-mails'],
  },
  ai: {
    eyebrow: 'Chat com IA',
    titlePre: 'Peça em linguagem comum, e ', titleAccent: 'a hubsell faz o trabalho', titlePost: '',
    sub: 'O chat com IA funciona em toda a hubsell: sinais, contatos, empresas, Flows e a sincronização com o CRM. Use no aplicativo ou a partir do assistente de IA que você já usa.',
    app: {
      h: 'No aplicativo',
      p: 'Abra o chat em qualquer página. Pergunte quais sinais combinam melhor, o que um Flow fez nesta semana ou quem você conhece em uma empresa, e deixe a hubsell agir com base na resposta.',
      alt: 'O chat com IA da hubsell ordena os melhores sinais da semana e pergunta antes de adicioná-los a um Flow',
    },
    own: { h: 'No seu próprio assistente de IA', p: 'Conecte a hubsell ao assistente que sua equipe já usa, via MCP. Ele trabalha com seus dados da hubsell, só com as permissões que você liberar.' },
    points: [
      { b: 'Nada sai sem você pedir.', t: 'Tudo o que envia e-mails ou gasta créditos espera o seu OK.' },
      { b: 'Suas permissões, sua decisão.', t: 'Um assistente age como você, só com o que você permite, e você pode revogar o acesso a qualquer momento.' },
      { b: 'Sem créditos para o seu próprio assistente.', t: 'Você usa a sua própria assinatura; a hubsell não cobra nada pela IA.' },
    ],
    link: 'Conecte seu assistente de IA',
  },
};

const ALL: Record<Locale, HomeSignals> = { en, de, nl, fr, es, pt };
export const getHomeSignals = (l: Locale): HomeSignals => ALL[l] ?? en;
