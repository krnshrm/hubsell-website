import type { FeaturePage } from './types';

export const page: FeaturePage = {
  title: 'Sales playbooks: who you sell to and what you say | hubsell',
  metaDescription: 'A hubsell playbook holds one persona in one market for one offering, with its story and proof. Start with five questions and suggestions from your own website.',
  name: 'Playbooks',
  h1Pre: 'One place for ', h1Accent: 'who you sell to', h1Post: ' and what you say',
  sub: 'Describe once what you sell, to whom, with which story and which proof. A playbook is one persona in one market for one offering, so your team and your AI assistant work from the same answer.',
  plan: 'Playbooks are part of Scale and Enterprise. Templates are part of every plan.',
  screenAlt: 'Playbooks in hubsell: one per persona and market, with the story to tell and the proof to use',
  blocks: [
    {
      eyebrow: 'Building blocks',
      titlePre: 'Your go-to-market, ', titleAccent: 'written down once', titlePost: '',
      sub: 'Building blocks are the parts every playbook draws on. A playbook combines one offering, one persona and one market with a story and the proof that goes with it. An account can have several playbooks.',
      points: [
        'Offerings: what you sell and the problem it solves',
        'Personas: the people you want to reach',
        'Markets: the kinds of companies you sell to',
        'Proof: results and reference customers, each with its source',
        'Competitors: who you are compared with',
        'Voice: how your company writes',
      ],
      alts: [],
    },
    {
      eyebrow: 'In use',
      titlePre: 'Where your playbooks ', titleAccent: 'are at work', titlePost: '',
      sub: 'A playbook in hubsell is not a document in a shared drive. Other parts of the product read it.',
      points: [
        'Templates: Templates are a tab of Playbooks, and a template can belong to a playbook, so the message for a persona sits next to its story and proof',
        'Signals: the fit check reads the personas and markets of your playbooks to decide who is worth your review',
        'AI assistants: Hubert, Hannah and the AI assistant you connect can read and write playbooks, and look up the playbook that fits a contact before they draft anything',
      ],
      alts: [],
    },
  ],
  steps: {
    eyebrow: 'Guided start', pre: 'Five questions, ', accent: 'one per screen', post: '',
    items: [
      { title: 'What do you sell?', body: 'Your offering and the problem it solves. Hubert suggests an answer from your website.' },
      { title: 'Who do you want to reach?', body: 'The persona this playbook is for.' },
      { title: 'At which companies?', body: 'The market: the kind of company where this persona has the problem.' },
      { title: 'Why should they believe you?', body: 'Your proof. A suggestion always comes with the page it was found on.' },
      { title: 'Check your playbook', body: 'Read what Hannah wrote, change what is off, and save the playbook.' },
    ],
    note: 'At every question you can answer yourself or let Hubert and Hannah decide. The suggestions come from your home page and up to four pages it links to.',
  },
  facts: {
    eyebrow: 'Why it helps', pre: 'What a playbook ', accent: 'gives your team', post: '',
    items: [
      { title: 'One answer to “who do we sell to?”', body: 'New colleagues and AI assistants read the same personas and markets, and stop guessing from old emails.' },
      { title: 'Proof you can stand behind', body: 'Every proof point has a source, and a customer is named only when you allowed it.' },
      { title: 'Several playbooks, one set of blocks', body: 'Add a playbook when you enter a new market or reach a new persona, without rewriting the rest.' },
      { title: 'A person checks it', body: 'Suggestions are proposals. Someone on your team reads the playbook before it is saved.' },
      { title: 'One voice', body: 'The account has one voice, so a draft sounds like your company, whoever writes it.' },
      { title: 'Templates next to the story', body: 'Templates live in the same place and can belong to a playbook.' },
    ],
  },
  faq: {
    eyebrow: 'Questions', pre: 'Playbooks, ', accent: 'answered', post: '',
    items: [
      { question: 'What is a sales playbook?', answer: 'A sales playbook writes down who you sell to, what you offer them, the story you tell and the proof you use, so that everyone who does outreach works from the same answer. In hubsell a playbook is one persona in one market for one offering.' },
      { question: 'How does a playbook relate to an ideal customer profile?', answer: 'An <a href="/glossary/ideal-customer-profile/">ideal customer profile</a> describes the companies you want to win. In hubsell that is a market, and the people you reach there are personas. A playbook combines one market and one persona with an offering, a story and proof.' },
      { question: 'Does hubsell write my outreach from the playbook?', answer: 'Not inside a Flow. The playbook stores your story, proof and voice, and templates can belong to it. An AI assistant you connect can read the playbook that fits a contact and draft with it. You decide what is sent.' },
      { question: 'Where do the suggestions come from?', answer: 'From your own website: the home page and up to four pages it links to. Proof is suggested only together with the page it was found on, and naming a customer is always your decision.' },
      { question: 'Which plan includes Playbooks?', answer: 'Scale and Enterprise. The Templates tab is part of every plan; linking a template to a playbook comes with Playbooks. See <a href="/pricing/">pricing</a>.' },
    ],
  },
  closing: { pre: 'Write down your go-to-market ', accent: 'once', post: '', sub: 'Book a demo to see how a playbook is built from a company’s own website.' },
};
