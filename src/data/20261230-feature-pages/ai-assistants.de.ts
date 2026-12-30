import type { FeaturePage } from './types';

export const page: FeaturePage = {
  title: 'KI-Assistenten für Outbound: Hubert, Hannah, MCP | hubsell',
  metaDescription: 'Outbound per Chat: Hubert und Hannah arbeiten in hubsell, oder Sie verbinden ChatGPT, Claude, Gemini oder jeden MCP-Assistenten. Nichts geht ungefragt raus.',
  name: 'KI-Assistenten',
  h1Pre: 'Steuern Sie Ihren Outbound ', h1Accent: 'per Chat', h1Post: ', nach Ihren Regeln',
  sub: 'Hubert und Hannah sind die Assistenten in hubsell. Oder Sie verbinden den KI-Assistenten, den Sie schon nutzen. Beide arbeiten mit Ihren Kontakten, Signalen und Flows, mit denselben Rechten wie Sie, und fragen nach, bevor etwas gesendet oder verbraucht wird.',
  plan: 'Den eigenen KI-Assistenten zu verbinden, ist Teil jedes Tarifs. Hubert und Hannah gehören zu Grow, Scale und Enterprise.',
  blocks: [
    {
      eyebrow: 'Hubert und Hannah',
      titlePre: 'Zwei Assistenten ', titleAccent: 'in der App', titlePost: '',
      sub: 'Öffnen Sie den Chat auf jeder Seite. Hubert kümmert sich um Daten, Sourcing und Signale, Hannah um Outreach, Flows und Inhalte. Sie arbeiten mit den Daten Ihres Kontos und haben dieselben Rechte wie Sie.',
      points: [
        'Fragen Sie, welche Signale am besten passen, was ein Flow diese Woche erreicht hat oder welche Kontakte noch keine E-Mail haben',
        'Lassen Sie sie Kontakte taggen, in eine Liste verschieben, einen Flow erstellen oder einen Monitor einrichten',
        'Alles, was Personen anschreibt oder Credits verbraucht, wartet auf Ihr OK',
        'Bezahlt mit hubsell-Credits oder über den eigenen KI-Schlüssel Ihres Kontos',
      ],
      note: 'In den Tarifen Grow, Scale und Enterprise.',
      alts: ['Der Chat in hubsell: Hubert ordnet die besten Signale der Woche und fragt nach, bevor er sie einem Flow hinzufügt'],
    },
    {
      eyebrow: 'Ihr eigener KI-Assistent',
      titlePre: 'Oder Sie verbinden den Assistenten, ', titleAccent: 'den Sie schon nutzen', titlePost: '',
      sub: 'hubsell ist ein Connector für jeden KI-Assistenten, der MCP unterstützt: ChatGPT, Claude, Gemini, Mistral, Cursor und andere. Sie melden sich mit Ihrem hubsell-Login an, wählen, was der Assistent darf, und arbeiten aus dem Chat, den Sie ohnehin den ganzen Tag offen haben.',
      points: [
        'Kontakte, Listen und eigene Felder suchen, importieren, taggen und aktualisieren',
        'Kontakte anreichern und LinkedIn-Suchen starten',
        'Flows erstellen, prüfen, ändern und starten, einschließlich Nachrichtentext und Zeitplan',
        'Aktivität, Ergebnisse und Antworten von Flows lesen',
        'Signal-Monitore einrichten und Signale annehmen oder ablehnen',
        'Playbooks und Bausteine lesen und schreiben (Scale und Enterprise)',
      ],
      note: 'Sie nutzen Ihr eigenes KI-Abo. hubsell berechnet keine Credits für die KI selbst, nur für die Anreicherung, wie in der App.',
      link: 'Anleitung zur Einrichtung lesen',
      alts: [],
    },
  ],
  steps: {
    eyebrow: 'Verbinden', pre: 'Ihr eigener Assistent, ', accent: 'in drei Schritten', post: '',
    items: [
      { title: 'hubsell zu Ihrer KI-App hinzufügen', body: 'Fügen Sie https://mcp.hubsell.com/mcp in Ihrer KI-App als Connector hinzu und melden Sie sich mit Ihrem hubsell-Login an.' },
      { title: 'Berechtigungen wählen', body: 'Lesen, Schreiben, Credits verbrauchen und E-Mails senden werden einzeln angehakt. Lassen Sie weg, was Sie noch nicht brauchen.' },
      { title: 'In normaler Sprache fragen', body: '„Welche Kontakte haben diesen Monat positiv geantwortet?“ „Einen Flow mit drei Schritten für diese Liste erstellen.“ Der Assistent erledigt die Arbeit und fragt nach, bevor er etwas sendet oder Credits verbraucht.' },
    ],
  },
  facts: {
    eyebrow: 'Leitplanken', pre: 'Ein Assistent kann, was Sie können, ', accent: 'und nicht mehr', post: '',
    items: [
      { title: 'Dieselben Rechte wie Sie', body: 'Ein Assistent handelt in Ihrem Namen, mit Ihrer Rolle. Was Sie in der App nicht tun können, kann er auch aus einem Chat nicht tun.' },
      { title: 'Ein Mensch sagt Ja', body: 'Kontakte anreichern, sie einem Flow hinzufügen und einen Flow starten: Das alles wartet auf Ihr ausdrückliches OK, und die Zahl der Kontakte wird dabei genannt.' },
      { title: 'Neue Schritte sind zunächst ausgeschaltet', body: 'Ein Schritt, den ein Assistent einem Flow hinzufügt, läuft erst, wenn er eingeschaltet wird.' },
      { title: 'Laufende Flows sind geschützt', body: 'Um einen laufenden Flow zu ändern, braucht es den Namen des Flows, von Ihnen selbst eingetippt.' },
      { title: 'Löschen ist standardmäßig aus', body: 'Ein Assistent kann nur löschen, wenn Sie diese Berechtigung angehakt haben, und immer nur eine Sache auf einmal.' },
      { title: 'Jederzeit widerrufen', body: 'Ihr Profil listet jede verbundene App und jedes Token auf, und wann es zuletzt verwendet wurde. Ein Klick beendet den Zugriff.' },
    ],
  },
  faq: {
    eyebrow: 'Fragen', pre: 'Antworten zu ', accent: 'KI-Assistenten', post: '',
    items: [
      { question: 'Wer sind Hubert und Hannah?', answer: 'Die beiden KI-Assistenten von hubsell in der App. Hubert kümmert sich um Daten, Sourcing und Signale, Hannah um Outreach, Flows und Inhalte. Sie sprechen mit ihnen im Chat auf jeder Seite. Sie gehören zu Grow, Scale und Enterprise.' },
      { question: 'Welche KI-Assistenten kann ich verbinden?', answer: 'Jede App, in der Sie einen MCP-Server über seine Adresse hinzufügen und sich dort anmelden können, etwa ChatGPT, Claude, Gemini, Mistral, Perplexity, Microsoft Copilot Studio und Cursor. Manche Apps bieten Connectors nur in bestimmten Tarifen oder Ländern an. In der <a href="/knowledge/use-hubsell-with-your-ai-assistant/">Anleitung zur Einrichtung</a> stehen die Schritte für jede App.' },
      { question: 'Was ist MCP?', answer: 'Das Model Context Protocol ist ein offener Standard, über den ein KI-Assistent die Werkzeuge eines anderen Produkts nutzen kann. hubsell betreibt einen MCP-Server. Ihr Assistent arbeitet also mit Ihrem hubsell-Konto selbst und nicht mit einer Kopie Ihrer Daten.' },
      { question: 'Verbraucht das hubsell-Credits?', answer: 'Mit Ihrem eigenen Assistenten verbraucht nur die Anreicherung Credits, genau wie in der App. Die KI läuft über Ihr eigenes Abo. Hubert und Hannah werden mit hubsell-Credits bezahlt oder über den eigenen KI-Schlüssel Ihres Kontos.' },
      { question: 'Kann ein Assistent E-Mails senden, ohne zu fragen?', answer: 'Nur wenn Sie ihm die Berechtigung „E-Mails senden“ gegeben haben, und hubsell weist jeden Assistenten an, nachzufragen, bevor er Kontakte einem Flow hinzufügt oder einen Flow startet. Lassen Sie „E-Mails senden“ aus, bis Sie es brauchen.' },
      { question: 'Sieht hubsell meine Chats?', answer: 'Nein. Mit Ihrem eigenen Assistenten bleibt die Unterhaltung in Ihrer KI-App. hubsell erhält nur die Anfragen, die der Assistent an Ihr Konto stellt.' },
    ],
  },
  closing: { pre: 'Geben Sie Ihrem KI-Assistenten ', accent: 'eine Vertriebsplattform', post: ', mit der er arbeiten kann', sub: 'Buchen Sie eine Demo, oder verbinden Sie Ihren Assistenten mit der Anleitung zur Einrichtung, wenn Sie schon einen hubsell-Login haben.' },
};
