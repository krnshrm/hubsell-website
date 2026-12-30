import type { FeaturePage } from './types';

export const page: FeaturePage = {
  title: 'Sales Playbook: an wen Sie verkaufen, was Sie sagen | hubsell',
  metaDescription: 'Ein hubsell-Playbook: eine Persona in einem Markt für ein Angebot, mit Geschichte und Belegen. Start mit fünf Fragen und Vorschlägen von Ihrer eigenen Website.',
  name: 'Playbooks',
  h1Pre: 'Ein Ort dafür, ', h1Accent: 'an wen Sie verkaufen', h1Post: ' und was Sie sagen',
  sub: 'Beschreiben Sie einmal, was Sie verkaufen, an wen, mit welcher Geschichte und mit welchen Belegen. Ein Playbook ist eine Persona in einem Markt für ein Angebot. So arbeiten Ihr Team und Ihr KI-Assistent mit derselben Antwort.',
  plan: 'Playbooks sind Teil von Scale und Enterprise. Vorlagen sind Teil jedes Tarifs.',
  screenAlt: 'Playbooks in hubsell: eines pro Persona und Markt, mit der Geschichte und den Belegen dazu',
  blocks: [
    {
      eyebrow: 'Bausteine',
      titlePre: 'Was Sie wem verkaufen, ', titleAccent: 'einmal aufgeschrieben', titlePost: '',
      sub: 'Bausteine sind die Teile, auf die jedes Playbook zurückgreift. Ein Playbook verbindet ein Angebot, eine Persona und einen Markt mit einer Geschichte und den Belegen dazu. Ein Konto kann mehrere Playbooks haben.',
      points: [
        'Angebote: was Sie verkaufen und welches Problem es löst',
        'Personas: die Menschen, die Sie erreichen möchten',
        'Märkte: die Arten von Unternehmen, an die Sie verkaufen',
        'Belege: Ergebnisse und Kundenreferenzen, jeweils mit Quelle',
        'Wettbewerber: mit wem Sie verglichen werden',
        'Tonalität: wie Ihr Unternehmen schreibt',
      ],
      alts: [],
    },
    {
      eyebrow: 'Im Einsatz',
      titlePre: 'Wo Ihre Playbooks ', titleAccent: 'arbeiten', titlePost: '',
      sub: 'Ein Playbook in hubsell ist kein Dokument auf einem gemeinsamen Laufwerk. Andere Teile des Produkts lesen es.',
      points: [
        'Vorlagen: Vorlagen sind ein Tab von Playbooks, und eine Vorlage kann zu einem Playbook gehören. So steht die Nachricht für eine Persona neben ihrer Geschichte und ihren Belegen',
        'Signale: Die Passungsprüfung liest die Personas und Märkte Ihrer Playbooks, um zu entscheiden, wer Ihre Prüfung wert ist',
        'KI-Assistenten: Hubert, Hannah und der KI-Assistent, den Sie verbinden, können Playbooks lesen und schreiben und das Playbook nachschlagen, das zu einem Kontakt passt, bevor sie etwas entwerfen',
      ],
      alts: [],
    },
  ],
  steps: {
    eyebrow: 'Geführter Start', pre: 'Fünf Fragen, ', accent: 'eine pro Bildschirm', post: '',
    items: [
      { title: 'Was verkaufen Sie?', body: 'Ihr Angebot und das Problem, das es löst. Hubert schlägt eine Antwort von Ihrer Website vor.' },
      { title: 'Wen möchten Sie erreichen?', body: 'Die Persona, für die dieses Playbook gedacht ist.' },
      { title: 'In welchen Unternehmen?', body: 'Der Markt: die Art von Unternehmen, in der diese Persona das Problem hat.' },
      { title: 'Warum sollte man Ihnen glauben?', body: 'Ihr Beleg. Ein Vorschlag kommt immer mit der Seite, auf der er gefunden wurde.' },
      { title: 'Prüfen Sie Ihr Playbook', body: 'Lesen Sie, was Hannah geschrieben hat, ändern Sie, was nicht stimmt, und speichern Sie das Playbook.' },
    ],
    note: 'Bei jeder Frage können Sie selbst antworten oder Hubert und Hannah entscheiden lassen. Die Vorschläge stammen von Ihrer Startseite und bis zu vier Seiten, auf die sie verlinkt.',
  },
  facts: {
    eyebrow: 'Warum es hilft', pre: 'Was ein Playbook ', accent: 'Ihrem Team bringt', post: '',
    items: [
      { title: 'Eine Antwort auf „An wen verkaufen wir?“', body: 'Neue Kolleginnen und Kollegen und KI-Assistenten lesen dieselben Personas und Märkte und müssen nicht mehr aus alten E-Mails raten.' },
      { title: 'Belege, hinter denen Sie stehen können', body: 'Jeder Beleg hat eine Quelle, und ein Kunde wird nur genannt, wenn Sie es erlaubt haben.' },
      { title: 'Mehrere Playbooks, ein Satz Bausteine', body: 'Legen Sie ein Playbook an, wenn Sie in einen neuen Markt gehen oder eine neue Persona erreichen möchten, ohne den Rest neu zu schreiben.' },
      { title: 'Ein Mensch prüft es', body: 'Vorschläge bleiben Vorschläge. Jemand aus Ihrem Team liest das Playbook, bevor es gespeichert wird.' },
      { title: 'Eine Tonalität', body: 'Das Konto hat eine Tonalität. So klingt ein Entwurf nach Ihrem Unternehmen, egal wer ihn schreibt.' },
      { title: 'Vorlagen neben der Geschichte', body: 'Vorlagen liegen am selben Ort und können zu einem Playbook gehören.' },
    ],
  },
  faq: {
    eyebrow: 'Fragen', pre: 'Antworten zu ', accent: 'Playbooks', post: '',
    items: [
      { question: 'Was ist ein Sales Playbook?', answer: 'Ein Sales Playbook hält fest, an wen Sie verkaufen, was Sie anbieten, welche Geschichte Sie erzählen und welche Belege Sie nutzen, damit alle, die Outreach machen, mit derselben Antwort arbeiten. In hubsell ist ein Playbook eine Persona in einem Markt für ein Angebot.' },
      { question: 'Wie hängt ein Playbook mit einem Ideal Customer Profile zusammen?', answer: 'Ein <a href="/de/glossary/ideal-customer-profile/">Ideal Customer Profile</a> beschreibt die Unternehmen, die Sie gewinnen möchten. In hubsell ist das ein Markt, und die Menschen, die Sie dort erreichen, sind Personas. Ein Playbook verbindet einen Markt und eine Persona mit einem Angebot, einer Geschichte und Belegen.' },
      { question: 'Schreibt hubsell meinen Outreach aus dem Playbook?', answer: 'Nicht innerhalb eines Flows. Das Playbook speichert Ihre Geschichte, Ihre Belege und Ihre Tonalität, und Vorlagen können dazugehören. Ein KI-Assistent, den Sie verbinden, kann das Playbook lesen, das zu einem Kontakt passt, und damit entwerfen. Sie entscheiden, was gesendet wird.' },
      { question: 'Woher kommen die Vorschläge?', answer: 'Von Ihrer eigenen Website: der Startseite und bis zu vier Seiten, auf die sie verlinkt. Ein Beleg wird nur zusammen mit der Seite vorgeschlagen, auf der er gefunden wurde, und ob ein Kunde genannt wird, entscheiden immer Sie.' },
      { question: 'In welchem Tarif sind Playbooks enthalten?', answer: 'In Scale und Enterprise. Der Tab Vorlagen ist Teil jedes Tarifs. Eine Vorlage mit einem Playbook zu verknüpfen, gehört zu Playbooks. Siehe <a href="/de/pricing/">Preise</a>.' },
    ],
  },
  closing: { pre: 'Schreiben Sie ', accent: 'einmal', post: ' auf, was Sie wem verkaufen', sub: 'Buchen Sie eine Demo, um zu sehen, wie ein Playbook aus der eigenen Website eines Unternehmens entsteht.' },
};
