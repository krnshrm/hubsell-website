import type { FeaturePage } from './types';

export const page: FeaturePage = {
  title: 'LinkedIn-Automatisierung mit E-Mail in einem Flow | hubsell',
  metaDescription: 'LinkedIn-Automatisierung in hubsell: Vernetzungsanfragen, Nachrichten, InMail, Profilbesuche und Folgen, mit E-Mail in einem Flow und Limits pro Absender.',
  name: 'LinkedIn-Automatisierung',
  h1Pre: 'LinkedIn-Automatisierung, die ', h1Accent: 'mit E-Mail zusammenarbeitet', h1Post: '',
  sub: 'Vernetzungsanfragen, Nachrichten, InMail, Profilbesuche und Folgen laufen als Schritte eines Flows, neben Ihren E-Mails, über das eigene LinkedIn-Konto jedes Absenders und innerhalb der Tageslimits, die Sie festlegen.',
  screenAlt: 'Ein Flow im Flow-Editor von hubsell mit LinkedIn- und E-Mail-Schritten',
  blocks: [
    {
      eyebrow: 'LinkedIn-Schritte',
      titlePre: 'Jeder LinkedIn-Schritt, ', titleAccent: 'als Teil eines Flows', titlePost: '',
      sub: 'Jeder Schritt ist eine Aktion auf LinkedIn. Legen Sie die Schritte in die Reihenfolge, die Sie möchten, mit Wartezeiten und Bedingungen dazwischen.',
      points: [
        'Vernetzungsanfrage, mit oder ohne Notiz',
        'Direktnachricht an einen vernetzten Kontakt',
        'InMail, kostenlos an offene Profile oder bezahlt',
        'Profilbesuch',
        'Einem Kontakt folgen und nicht mehr folgen',
        'Einen vernetzten Kontakt einladen, Ihrer Unternehmensseite zu folgen',
        'Vernetzungsanfrage zurückziehen',
      ],
      alts: [],
    },
    {
      eyebrow: 'Bedingungen',
      titlePre: 'Ein Flow, der prüft, ', titleAccent: 'bevor er handelt', titlePost: '',
      sub: 'Nicht jeder Kontakt hat eine E-Mail-Adresse, und nicht jeder nimmt eine Anfrage an. Bedingungen schicken jede Person auf den Weg, der zu ihr passt.',
      points: [
        'Vernetzung angenommen, nicht angenommen oder bereits vernetzt',
        'Ist auf LinkedIn vernetzt, hat offenes Profil',
        'Hat E-Mail, hat LinkedIn-URL',
        'E-Mail geöffnet',
      ],
      note: 'Eine Antwort auf LinkedIn oder per E-Mail stoppt den Flow für diesen Kontakt.',
      link: 'Multichannel-Outreach ansehen',
      alts: ['Die Kontakte eines Flows mit dem Status jeder Person'],
    },
  ],
  steps: {
    eyebrow: 'So funktioniert es', pre: 'Vom verbundenen Konto zur ', accent: 'ersten Antwort', post: '',
    items: [
      { title: 'LinkedIn verbinden', body: 'Jeder Absender verbindet sein eigenes LinkedIn-Konto, neben seinem Gmail- oder Microsoft-Postfach.' },
      { title: 'Flow erstellen', body: 'Fügen Sie im Editor LinkedIn- und E-Mail-Schritte, Wartezeiten und Bedingungen hinzu, oder lassen Sie Ihren KI-Assistenten den Flow erstellen.' },
      { title: 'Limits festlegen', body: 'Kontakte pro Tag, Aktionen pro Absender und Tag, Sendetage und Versandzeiten, eine zufällige Verzögerung und die Zeitzone.' },
      { title: 'Antworten lesen', body: 'hubsell erkennt Antworten auf LinkedIn und per E-Mail, stoppt den Flow für diesen Kontakt und benachrichtigt den Absender.' },
    ],
  },
  facts: {
    eyebrow: 'Sorgfalt', pre: 'Behutsam mit ', accent: 'Ihrem LinkedIn-Konto', post: '',
    items: [
      { title: 'Limits pro Absender', body: 'Jeder Absender hat eigene Tageslimits. So treibt ein einzelner voller Flow kein Konto zu weit.' },
      { title: 'Nur in der Arbeitszeit', body: 'Sendetage, Versandzeiten und eine zufällige Verzögerung halten die Aktionen in der Arbeitszeit und mit Abstand zueinander.' },
      { title: 'Über das eigene Konto des Absenders', body: 'Anfragen und Nachrichten gehen vom eigenen Profil des Absenders aus, und Antworten kommen in seinem eigenen LinkedIn-Posteingang an.' },
      { title: 'Im Namen eines Teammitglieds senden', body: 'Ab dem Tarif Grow kann eine Person Flows betreiben, die über die Konten von Kolleginnen und Kollegen senden.' },
      { title: 'E-Mail im selben Flow', body: 'Wird eine Anfrage nicht angenommen, kann der Flow per E-Mail weitergehen, und umgekehrt.' },
      { title: 'Verlauf und Statistiken', body: 'Jede Aktion steht im Verlauf des Flows, und die Statistiken zeigen die Zahlen pro Schritt.' },
    ],
  },
  faq: {
    eyebrow: 'Fragen', pre: 'Antworten zur ', accent: 'LinkedIn-Automatisierung', post: '',
    items: [
      { question: 'Ist LinkedIn-Automatisierung sicher für mein Konto?', answer: 'Das kann kein Tool versprechen: LinkedIn begrenzt, wie viel ein Mitglied tun darf. hubsell hält jeden Absender innerhalb der Tageslimits, die Sie festlegen, und verteilt die Aktionen mit einer zufälligen Verzögerung über Ihre Versandzeiten. Fangen Sie niedrig an und erhöhen Sie die Limits Schritt für Schritt.' },
      { question: 'Welche LinkedIn-Aktionen kann ein Flow ausführen?', answer: 'Vernetzungsanfragen mit oder ohne Notiz, Direktnachrichten, InMail (kostenlos an offene Profile oder bezahlt), Profilbesuche, einem Kontakt folgen und nicht mehr folgen, einen vernetzten Kontakt einladen, Ihrer Unternehmensseite zu folgen, und eine Anfrage zurückziehen.' },
      { question: 'Kann ich LinkedIn und E-Mail kombinieren?', answer: 'Ja, dafür ist ein Flow da. LinkedIn- und E-Mail-Schritte stehen in einem Flow, mit Bedingungen dazwischen, zum Beispiel: eine Vernetzungsanfrage senden und, wenn sie nach einer Woche nicht angenommen ist, eine E-Mail senden. Siehe <a href="/de/platform/multichannel-outreach/">Multichannel-Outreach</a>.' },
      { question: 'Wie bemerkt hubsell eine Antwort auf LinkedIn?', answer: 'hubsell liest die Nachrichten des verbundenen Kontos, stoppt den Flow für einen Kontakt, der geantwortet hat, und benachrichtigt den Absender per E-Mail und in der App.' },
      { question: 'Kann ein Flow LinkedIn-Sprachnachrichten senden?', answer: 'Nein. hubsell bietet keine Sprachnachrichten an.' },
      { question: 'Kann mein KI-Assistent einen LinkedIn-Flow erstellen?', answer: 'Ja. Hannah in der App und jeder <a href="/de/platform/ai-assistants/">KI-Assistent, den Sie verbinden</a>, kann einen Flow mit LinkedIn- und E-Mail-Schritten erstellen. Die Schritte, die er hinzufügt, sind zunächst ausgeschaltet, und zum Starten des Flows braucht es Ihr OK.' },
    ],
  },
  closing: { pre: 'Bringen Sie LinkedIn und E-Mail ', accent: 'in einen Flow', post: '', sub: 'Buchen Sie eine Demo, um einen Flow mit LinkedIn- und E-Mail-Schritten zu sehen, oder fragen Sie eine Testphase an.' },
};
