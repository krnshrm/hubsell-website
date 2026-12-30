import type { FeaturePage } from './types';

export const page: FeaturePage = {
  title: 'Kaufsignale von LinkedIn, die zu Outreach werden | hubsell',
  metaDescription: 'hubsell findet, wer auf LinkedIn zu Ihren Themen postet, kommentiert oder reagiert, gleicht mit Ihrer Zielgruppe ab und fügt Angenommene einem Flow hinzu.',
  name: 'Signale',
  h1Pre: 'Kaufsignale von LinkedIn, aus denen ', h1Accent: 'Gespräche', h1Post: ' werden',
  sub: 'Monitore beobachten LinkedIn-Beiträge, Personen, Unternehmensseiten und Stichwörter. Wer kommentiert, reagiert oder postet, kommt als Karte zu Ihnen, mit einem Passungswert und dem Beitrag, von dem das Signal stammt. Sie nehmen an, wer passt, und hubsell reichert die Kontakte an und fügt sie einem Flow hinzu.',
  plan: 'Teil von Grow, Scale und Enterprise, ohne Aufpreis. Wenn Sie eine Person annehmen, wird der Kontakt angereichert, und das verbraucht Credits.',
  screenAlt: 'Signale in hubsell: Personen, die mit Beiträgen zu Ihren Themen interagiert haben, jede mit einem Passungswert',
  blocks: [
    {
      eyebrow: 'Monitore',
      titlePre: 'Vier Wege, zu sehen, ', titleAccent: 'wer sich jetzt interessiert', titlePost: '',
      sub: 'Ein Monitor ist ein Dauerauftrag: dies beobachten und zeigen, wer damit interagiert. hubsell führt ihn nach einem festen Zeitplan aus und bringt Ihnen Personen, keine Seitenaufrufe.',
      points: [
        'Stichwort: Personen, die Beiträge zu einem Thema schreiben, das Sie vorgeben',
        'Beitrag: Personen, die einen bestimmten Beitrag kommentieren oder darauf reagieren',
        'Unternehmensseite: Personen, die mit den Beiträgen eines Unternehmens interagieren, zum Beispiel eines Wettbewerbers',
        'Person: Personen, die mit den Beiträgen einer bestimmten Person interagieren',
      ],
      note: 'Signale stammen nur aus öffentlichen LinkedIn-Beiträgen.',
      alts: ['Drei Signalkarten, jede mit der Person, dem Beitrag, mit dem sie interagiert hat, und einem Passungswert'],
    },
    {
      eyebrow: 'Prüfen',
      titlePre: 'Sie entscheiden, wer ', titleAccent: 'zum Kontakt', titlePost: ' wird',
      sub: 'Jede Person wird mit Ihrer Zielgruppe abgeglichen, bevor Sie die Karte sehen. Personen, die nicht passen, Mitarbeitende des beobachteten Unternehmens, Ihre eigenen Kolleginnen und Kollegen, Recruiter und Studierende werden aussortiert, und Sie können jede Person zurück zur Prüfung schicken, wenn der Abgleich falsch lag.',
      points: [
        'Ein Passungswert von 0 bis 100 auf jeder Karte, mit Begründung',
        'Einzeln annehmen, alle annehmen oder einen Monitor ab einem Mindestwert annehmen lassen',
        'Angenommene Personen werden angereichert: nur LinkedIn-Daten oder LinkedIn-Daten und verifizierte E-Mail',
        'Sie kommen in die Liste des Monitors, erhalten seine Tags und werden seinem Flow hinzugefügt',
      ],
      alts: ['Die Kontaktliste mit dem Status jeder Person', 'Eine Signalkarte mit dem Passungswert und dem Grund, warum die Person passt'],
    },
  ],
  steps: {
    eyebrow: 'So funktioniert es', pre: 'Vom LinkedIn-Beitrag zur ', accent: 'ersten Nachricht', post: '',
    items: [
      { title: 'Sagen Sie, an wen Sie verkaufen', body: 'Im Tarif Grow eine kurze Beschreibung, im Tarif Scale die Personas und Märkte Ihrer Playbooks. Die Passungsprüfung liest sie für jede Person, die ein Monitor findet.' },
      { title: 'Monitor einrichten', body: 'Wählen Sie ein Stichwort, einen Beitrag, eine Unternehmensseite oder eine Person. hubsell zeigt eine Schätzung der Signale pro Monat, bevor der Monitor startet, und Sie legen eine monatliche Obergrenze fest.' },
      { title: 'Karten prüfen', body: 'Jede Karte zeigt die Person, ihren Arbeitgeber, den Beitrag und was sie getan hat. Nehmen Sie an, lehnen Sie ab oder schalten Sie das automatische Annehmen ein.' },
      { title: 'Das Gespräch beginnen', body: 'Angenommene Personen werden angereichert und dem Flow hinzugefügt, den Sie gewählt haben, mit E-Mail- und LinkedIn-Schritten über die eigenen Konten Ihres Teams.' },
    ],
  },
  facts: {
    eyebrow: 'Die Regeln', pre: 'Was für ', accent: 'jedes Signal', post: ' gilt',
    items: [
      { title: 'Live gelesen, nicht gekauft', body: 'hubsell liest öffentliche Beiträge, wenn der Monitor läuft. Dahinter stehen keine gekauften Intent-Daten.' },
      { title: 'Jedes Signal behält seine Quelle', body: 'Der Beitrag, das Datum und die Art der Interaktion bleiben beim Kontakt. So wissen Sie immer, warum jemand auf Ihrer Liste steht.' },
      { title: 'Geprüft, bevor es kostet', body: 'Die Passungsprüfung läuft, bevor eine Person zum Kontakt wird. Die Schätzung und die monatliche Obergrenze kommen, bevor ein Monitor startet.' },
      { title: 'Ihr LinkedIn-Konto wird nicht verwendet', body: 'Ihr eigenes LinkedIn-Konto wird nie verwendet, um die Beiträge anderer zu lesen. Es wird nur für die Outreach-Schritte verwendet, die Sie in einen Flow legen.' },
      { title: 'Sensible Themen bleiben außen vor', body: 'Themen, die etwas über Gesundheit, Politik, Religion, Gewerkschaftszugehörigkeit oder Sexualität verraten, werden nicht beobachtet.' },
      { title: 'Nichts sammelt sich an', body: 'Signale, die Sie nicht annehmen, werden nach 30 Tagen gelöscht, und Ihre Signale bleiben in Ihrem eigenen Konto.' },
    ],
  },
  faq: {
    eyebrow: 'Fragen', pre: 'Antworten zu ', accent: 'Signalen', post: '',
    items: [
      { question: 'Was ist ein Kaufsignal?', answer: 'Ein <a href="/de/glossary/buying-signal/">Kaufsignal</a> ist etwas, das eine Person oder ein Unternehmen tut und das nahelegt, dass ein Thema für sie gerade wichtig ist: einen Beitrag über ein Problem kommentieren, das Sie lösen, auf die Ankündigung eines Wettbewerbers reagieren, über ein Projekt schreiben. hubsell erkennt mit Signalen diese Art öffentlicher Interaktion auf LinkedIn und zeigt Ihnen die Person dahinter.' },
      { question: 'Welche Signale erkennt hubsell?', answer: 'Interaktionen mit öffentlichen LinkedIn-Beiträgen: Personen, die über ein Stichwort schreiben, das Sie vorgeben, und Personen, die einen Beitrag, die Beiträge einer Unternehmensseite oder die Beiträge einer Person kommentieren oder darauf reagieren, die Sie beobachten.' },
      { question: 'Was kosten Signale?', answer: 'Signale sind Teil von Grow, Scale und Enterprise, ohne Aufpreis. Wenn Sie eine Person annehmen, wird der Kontakt angereichert. Das verbraucht Credits, zu denselben Sätzen wie die Anreicherung überall sonst in hubsell. Siehe <a href="/de/pricing/">Preise</a>.' },
      { question: 'Nutzt hubsell mein LinkedIn-Konto, um Signale zu finden?', answer: 'Nein. Signale stammen aus öffentlichen LinkedIn-Beiträgen, und Ihr eigenes LinkedIn-Konto wird nicht verwendet, um sie zu lesen. Ihr Konto wird nur für die LinkedIn-Schritte Ihrer Flows verwendet, innerhalb der Tageslimits, die Sie festlegen.' },
      { question: 'Wie funktioniert der Passungswert?', answer: 'Die KI von hubsell gleicht die Profil-Headline jeder Person und das, was sie geschrieben hat, mit Ihrer Beschreibung ab, an wen Sie verkaufen, und vergibt einen Wert von 0 bis 100 mit Begründung. Ab einem Wert von 60 gilt eine Person als passend. Alle anderen stehen 7 Tage lang unter „Aussortiert“, und von dort können Sie eine Person zurück zur Prüfung schicken.' },
      { question: 'Kann mein KI-Assistent mit Signalen arbeiten?', answer: 'Ja. Hubert, der Assistent in der App, und jeder <a href="/de/platform/ai-assistants/">KI-Assistent, den Sie verbinden</a>, kann Monitore einrichten und ändern, Signale auflisten und sie annehmen oder ablehnen. Vor dem Annehmen wird Ihr OK eingeholt, weil es Credits verbraucht und Outreach starten kann.' },
    ],
  },
  closing: { pre: 'Sehen Sie, wer sich ', accent: 'diese Woche', post: ' interessiert', sub: 'Buchen Sie eine Demo, um Signale zu einem Thema aus Ihrem Markt zu sehen, oder fragen Sie eine Testphase an.' },
};
