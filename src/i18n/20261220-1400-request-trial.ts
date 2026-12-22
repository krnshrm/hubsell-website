// Copy for /request-a-trial in six languages. There is no self-serve trial (owner
// decision 2026-12-20): trials go to people who reply to our outreach and to anyone
// who asks here, and our team sets each one up. The page reuses the book-a-call
// layout and form (BookCallBody with kind="trial"), so the shape matches BookCallCopy
// plus the form lines that would otherwise speak of a meeting.
import type { BookCallCopy } from './pages';
import { asLocale } from './utils';

export interface RequestTrialCopy extends BookCallCopy {
  form: { consentPre: string; submit: string; doneTitle: string; doneText: string };
}

const COPY: Record<'en' | 'de' | 'nl' | 'fr' | 'es' | 'pt', RequestTrialCopy> = {
  en: {
    metaTitle: 'Request a trial | hubsell',
    metaDescription:
      'Ask for a trial of hubsell. Tell us about your team and your market, and our team sets up a trial with live-sourced contacts, email and LinkedIn in one Flow.',
    eyebrow: 'Get started',
    title: 'Request a trial',
    sub: 'Our team sets up every trial on your own market, so you judge hubsell on real contacts and real replies, not on an empty account. Tell us about your team and we will get back to you.',
    coversHeading: 'What the trial includes',
    covers: [
      'Live-sourced contacts on your ICP, not sample data.',
      'Email and LinkedIn steps in one Flow, sent from your own mailbox and LinkedIn profile.',
      'Full set-up by our team, from your first Flow to the CRM connection.',
      'Credits to source and enrich your first contacts.',
    ],
    note: 'We set up a limited number of trials each month, so we may suggest a short call first.',
    teamHeading: 'Meet our customer team',
    form: {
      consentPre: 'By requesting a trial of hubsell you are agreeing to our ',
      submit: 'Request a trial',
      doneTitle: 'Thank you. We will be in touch soon.',
      doneText: 'We will email you at the address you gave us about your trial.',
    },
  },
  de: {
    metaTitle: 'Testphase anfragen | hubsell',
    metaDescription:
      'Fragen Sie eine Testphase von hubsell an. Erzählen Sie uns von Ihrem Team und Ihrem Markt, und unser Team richtet eine Testphase mit live recherchierten Kontakten, E-Mail und LinkedIn in einem Flow ein.',
    eyebrow: 'Loslegen',
    title: 'Testphase anfragen',
    sub: 'Unser Team richtet jede Testphase in Ihrem eigenen Markt ein. So beurteilen Sie hubsell an echten Kontakten und echten Antworten, nicht an einem leeren Account. Erzählen Sie uns von Ihrem Team, und wir melden uns bei Ihnen.',
    coversHeading: 'Was die Testphase umfasst',
    covers: [
      'Live recherchierte Kontakte für Ihren ICP, keine Beispieldaten.',
      'E-Mail- und LinkedIn-Schritte in einem Flow, gesendet aus Ihrem eigenen Postfach und LinkedIn-Profil.',
      'Vollständige Einrichtung durch unser Team, vom ersten Flow bis zur CRM-Verbindung.',
      'Credits, um Ihre ersten Kontakte zu recherchieren und anzureichern.',
    ],
    note: 'Wir richten jeden Monat nur eine begrenzte Zahl an Testphasen ein. Deshalb schlagen wir Ihnen eventuell zuerst ein kurzes Gespräch vor.',
    teamHeading: 'Lernen Sie unser Kundenteam kennen',
    form: {
      consentPre: 'Mit der Anfrage einer Testphase bei hubsell stimmen Sie unserer ',
      submit: 'Testphase anfragen',
      doneTitle: 'Vielen Dank. Wir melden uns bald.',
      doneText: 'Wir schreiben Ihnen an die angegebene E-Mail-Adresse zu Ihrer Testphase.',
    },
  },
  nl: {
    metaTitle: 'Proefperiode aanvragen | hubsell',
    metaDescription:
      'Vraag een proefperiode van hubsell aan. Vertel ons over je team en je markt, en ons team richt een proefperiode in met live verzamelde contacten, e-mail en LinkedIn in één flow.',
    eyebrow: 'Aan de slag',
    title: 'Proefperiode aanvragen',
    sub: 'Ons team richt elke proefperiode in op je eigen markt, zodat je hubsell beoordeelt op echte contacten en echte reacties, niet op een leeg account. Vertel ons over je team en we nemen contact met je op.',
    coversHeading: 'Wat de proefperiode omvat',
    covers: [
      'Live verzamelde contacten op je ICP, geen voorbeelddata.',
      'E-mail- en LinkedIn-stappen in één flow, verstuurd vanuit je eigen mailbox en LinkedIn-profiel.',
      'Volledige inrichting door ons team, van je eerste flow tot de CRM-koppeling.',
      'Credits om je eerste contacten te verzamelen en te verrijken.',
    ],
    note: 'We richten elke maand een beperkt aantal proefperiodes in, dus misschien stellen we eerst een kort gesprek voor.',
    teamHeading: 'Maak kennis met ons klantenteam',
    form: {
      consentPre: 'Door een proefperiode bij hubsell aan te vragen ga je akkoord met ons ',
      submit: 'Proefperiode aanvragen',
      doneTitle: 'Bedankt. We nemen binnenkort contact op.',
      doneText: 'We mailen je op het opgegeven adres over je proefperiode.',
    },
  },
  fr: {
    metaTitle: 'Demander un essai | hubsell',
    metaDescription:
      "Demandez un essai de hubsell. Parlez-nous de votre équipe et de votre marché, et notre équipe prépare un essai avec des contacts sourcés en temps réel, l'e-mail et LinkedIn dans un même Flow.",
    eyebrow: 'Commencer',
    title: 'Demander un essai',
    sub: "Notre équipe prépare chaque essai sur votre propre marché : vous jugez hubsell sur de vrais contacts et de vraies réponses, pas sur un compte vide. Parlez-nous de votre équipe et nous reviendrons vers vous.",
    coversHeading: "Ce que comprend l'essai",
    covers: [
      "Des contacts sourcés en temps réel sur votre ICP, pas des données d'exemple.",
      'Des étapes e-mail et LinkedIn dans un même Flow, envoyées depuis votre boîte mail et votre profil LinkedIn.',
      'Une mise en place complète par notre équipe, de votre premier Flow à la connexion CRM.',
      'Des crédits pour sourcer et enrichir vos premiers contacts.',
    ],
    note: "Nous préparons un nombre limité d'essais chaque mois ; nous vous proposerons donc peut-être d'abord un court appel.",
    teamHeading: 'Rencontrez notre équipe client',
    form: {
      consentPre: 'En demandant un essai de hubsell, vous acceptez notre ',
      submit: 'Demander un essai',
      doneTitle: 'Merci. Nous vous recontactons très vite.',
      doneText: "Nous vous écrirons à l'adresse e-mail indiquée au sujet de votre essai.",
    },
  },
  es: {
    metaTitle: 'Solicita una prueba | hubsell',
    metaDescription:
      'Solicita una prueba de hubsell. Cuéntanos cómo es tu equipo y tu mercado, y nuestro equipo prepara una prueba con contactos buscados en tiempo real, email y LinkedIn en un mismo Flow.',
    eyebrow: 'Empieza',
    title: 'Solicita una prueba',
    sub: 'Nuestro equipo prepara cada prueba en tu propio mercado, para que valores hubsell con contactos reales y respuestas reales, no con una cuenta vacía. Cuéntanos cómo es tu equipo y te contactaremos.',
    coversHeading: 'Qué incluye la prueba',
    covers: [
      'Contactos buscados en tiempo real sobre tu ICP, no datos de ejemplo.',
      'Pasos de email y LinkedIn en un mismo Flow, enviados desde tu propio buzón de correo y tu perfil de LinkedIn.',
      'Configuración completa por parte de nuestro equipo, desde tu primer Flow hasta la conexión con el CRM.',
      'Créditos para buscar y enriquecer tus primeros contactos.',
    ],
    note: 'Cada mes preparamos un número limitado de pruebas, así que puede que antes te propongamos una llamada corta.',
    teamHeading: 'Conoce a nuestro equipo de clientes',
    form: {
      consentPre: 'Al solicitar una prueba de hubsell, aceptas nuestra ',
      submit: 'Solicita una prueba',
      doneTitle: 'Gracias. Te contactaremos muy pronto.',
      doneText: 'Te escribiremos al email que nos has indicado sobre tu prueba.',
    },
  },
  pt: {
    metaTitle: 'Solicite um teste | hubsell',
    metaDescription:
      'Solicite um teste da hubsell. Conte sobre a sua equipe e o seu mercado, e a nossa equipe prepara um teste com contatos buscados em tempo real, e-mail e LinkedIn no mesmo Flow.',
    eyebrow: 'Comece agora',
    title: 'Solicite um teste',
    sub: 'A nossa equipe prepara cada teste no seu próprio mercado, para que você avalie a hubsell com contatos reais e respostas reais, não com uma conta vazia. Conte sobre a sua equipe e entraremos em contato.',
    coversHeading: 'O que o teste inclui',
    covers: [
      'Contatos buscados em tempo real no seu ICP, não dados de exemplo.',
      'Etapas de e-mail e LinkedIn no mesmo Flow, enviadas da sua própria caixa de e-mail e do seu perfil no LinkedIn.',
      'Configuração completa pela nossa equipe, do primeiro Flow à conexão com o CRM.',
      'Créditos para buscar e enriquecer os seus primeiros contatos.',
    ],
    note: 'Preparamos um número limitado de testes por mês, então podemos sugerir antes uma ligação curta.',
    teamHeading: 'Conheça a nossa equipe de clientes',
    form: {
      consentPre: 'Ao solicitar um teste da hubsell, você concorda com a nossa ',
      submit: 'Solicite um teste',
      doneTitle: 'Obrigado. Entraremos em contato em breve.',
      doneText: 'Vamos escrever para o e-mail informado sobre o seu teste.',
    },
  },
};

export function getRequestTrial(locale: string | undefined): RequestTrialCopy {
  return COPY[asLocale(locale)] ?? COPY.en;
}
