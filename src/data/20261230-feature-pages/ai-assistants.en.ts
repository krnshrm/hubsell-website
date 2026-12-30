import type { FeaturePage } from './types';

export const page: FeaturePage = {
  title: 'AI assistants for outbound: Hubert, Hannah and MCP | hubsell',
  metaDescription: 'Run outbound from a chat. Hubert and Hannah work inside hubsell, or connect ChatGPT, Claude, Gemini or any MCP assistant. Nothing is sent unasked.',
  name: 'AI assistants',
  h1Pre: 'Run your outbound ', h1Accent: 'from a chat', h1Post: ', with the rules you set',
  sub: 'Hubert and Hannah are the assistants inside hubsell. Or connect the AI assistant you already use. Both work with your contacts, Signals and Flows, with the same permissions as you, and ask before anything is sent or spent.',
  plan: 'Connecting your own AI assistant is part of every plan. Hubert and Hannah come with Grow, Scale and Enterprise.',
  blocks: [
    {
      eyebrow: 'Hubert and Hannah',
      titlePre: 'Two assistants ', titleAccent: 'inside the app', titlePost: '',
      sub: 'Open the chat on any page. Hubert looks after data, sourcing and Signals. Hannah looks after outreach, Flows and content. They work with your account’s data, with the same rights as you.',
      points: [
        'Ask which signals fit best, what a Flow did this week, or which contacts have no email yet',
        'Have them tag contacts, move them to a list, build a Flow or set up a monitor',
        'Anything that emails people or uses credits waits for your OK',
        'Paid in hubsell credits, or with your account’s own AI key',
      ],
      note: 'On Grow, Scale and Enterprise.',
      alts: ['The chat in hubsell: Hubert ranks this week’s best signals and asks before he adds them to a Flow'],
    },
    {
      eyebrow: 'Your own AI assistant',
      titlePre: 'Or connect the assistant ', titleAccent: 'you already use', titlePost: '',
      sub: 'hubsell is a connector for any AI assistant that supports MCP: ChatGPT, Claude, Gemini, Mistral, Cursor and others. You sign in with your hubsell login, choose what the assistant may do, and work from the chat you have open all day.',
      points: [
        'Search, import, tag and update contacts, lists and custom fields',
        'Enrich contacts and start LinkedIn searches',
        'Build, check, change and launch Flows, including the message text and the schedule',
        'Read Flow activity, results and replies',
        'Set up Signals monitors, and accept or reject signals',
        'Read and write playbooks and building blocks (Scale and Enterprise)',
      ],
      note: 'You use your own AI subscription. hubsell charges no credits for the AI itself, only for enrichment, as in the app.',
      link: 'Read the setup guide',
      alts: [],
    },
  ],
  steps: {
    eyebrow: 'Connect', pre: 'Your own assistant, ', accent: 'in three steps', post: '',
    items: [
      { title: 'Add hubsell to your AI app', body: 'Add https://mcp.hubsell.com/mcp as a connector in your AI app and sign in with your hubsell login.' },
      { title: 'Choose the permissions', body: 'Read, Write, Spend credits and Send emails are ticked one by one. Leave off what you do not need yet.' },
      { title: 'Ask in plain language', body: '“Which contacts replied positively this month?” “Build a three-step Flow for this list.” The assistant does the work and asks before it sends or spends.' },
    ],
  },
  facts: {
    eyebrow: 'Guardrails', pre: 'An assistant can do what you can do, ', accent: 'and no more', post: '',
    items: [
      { title: 'The same permissions as you', body: 'An assistant acts as you, with your role. What you cannot do in the app, it cannot do from a chat.' },
      { title: 'A person says yes', body: 'Enriching contacts, adding them to a Flow and launching a Flow wait for your explicit OK, with the number of contacts named.' },
      { title: 'New steps start switched off', body: 'A step an assistant adds to a Flow does not run until it is switched on.' },
      { title: 'Running Flows are protected', body: 'Changing a running Flow needs the name of the Flow, typed by you.' },
      { title: 'Deleting is off by default', body: 'An assistant can delete only if you ticked that permission, and only one thing at a time.' },
      { title: 'Revoke at any time', body: 'Your profile lists every connected app and token and when it was last used. One click cuts off its access.' },
    ],
  },
  faq: {
    eyebrow: 'Questions', pre: 'AI assistants, ', accent: 'answered', post: '',
    items: [
      { question: 'Who are Hubert and Hannah?', answer: 'hubsell’s two AI assistants in the app. Hubert looks after data, sourcing and Signals; Hannah looks after outreach, Flows and content. You talk to them in the chat on any page. They come with Grow, Scale and Enterprise.' },
      { question: 'Which AI assistants can I connect?', answer: 'Any app that can add a remote MCP server and sign in to it, such as ChatGPT, Claude, Gemini, Mistral, Perplexity, Microsoft Copilot Studio and Cursor. Some apps offer connectors only on certain plans or in certain countries. The <a href="/knowledge/use-hubsell-with-your-ai-assistant/">setup guide</a> has the steps per app.' },
      { question: 'What is MCP?', answer: 'The Model Context Protocol is an open standard that lets an AI assistant use the tools of another product. hubsell runs an MCP server, so your assistant works with your hubsell account itself and not with a copy of your data.' },
      { question: 'Does it use hubsell credits?', answer: 'With your own assistant, only enrichment does, exactly as in the app; the AI runs on your own subscription. Hubert and Hannah are paid in hubsell credits, or with your account’s own AI key.' },
      { question: 'Can an assistant send emails without asking?', answer: 'Only if you gave it the Send emails permission, and hubsell tells every assistant to ask before it adds contacts to a Flow or starts one. Leave Send emails off until you need it.' },
      { question: 'Does hubsell see my chats?', answer: 'No. With your own assistant the conversation stays in your AI app. hubsell receives only the requests the assistant makes to your account.' },
    ],
  },
  closing: { pre: 'Give your AI assistant ', accent: 'a sales platform', post: ' to work with', sub: 'Book a demo, or connect your assistant with the setup guide if you already have a hubsell login.' },
};
