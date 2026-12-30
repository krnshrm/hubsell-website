import type { FeaturePage } from './types';

export const page: FeaturePage = {
  title: 'Buying signals from LinkedIn, turned into outreach | hubsell',
  metaDescription: 'hubsell Signals finds people who post, comment or react on LinkedIn about your topics, checks each against who you sell to and adds those you accept to a Flow.',
  name: 'Signals',
  h1Pre: 'Buying signals from LinkedIn that become ', h1Accent: 'conversations', h1Post: '',
  sub: 'Monitors watch LinkedIn posts, people, company pages and keywords. Everyone who comments, reacts or posts arrives as a card with a fit score and the post it came from. You accept who fits, and hubsell enriches them and adds them to a Flow.',
  plan: 'Part of Grow, Scale and Enterprise, with no add-on fee. Accepting a person enriches the contact, which uses credits.',
  screenAlt: 'Signals in hubsell: people who engaged with posts on your topics, each with a fit score',
  blocks: [
    {
      eyebrow: 'Monitors',
      titlePre: 'Four ways to see ', titleAccent: 'who is interested', titlePost: ' now',
      sub: 'A monitor is a standing instruction: watch this, and show me who engages. hubsell runs it on a schedule and brings back people, not page views.',
      points: [
        'Keyword: people who write posts about a topic you name',
        'Post: people who comment on or react to one post',
        'Company page: people who engage with a company’s posts, for example a competitor’s',
        'Person: people who engage with one person’s posts',
      ],
      note: 'Signals come from public LinkedIn posts only.',
      alts: ['Three signal cards, each with the person, the post they engaged with and a fit score'],
    },
    {
      eyebrow: 'Review',
      titlePre: 'You decide who becomes ', titleAccent: 'a contact', titlePost: '',
      sub: 'Every person is checked against who you sell to before you see the card. People who do not fit, the watched company’s own staff, your colleagues, recruiters and students are filtered out, and you can move anyone back if the check was wrong.',
      points: [
        'A fit score from 0 to 100 on every card, with the reason',
        'Accept one, accept all, or let a monitor accept from a minimum score',
        'Accepted people are enriched: LinkedIn data, or LinkedIn data and a verified email',
        'They join the monitor’s list, get its tags and enter its Flow',
      ],
      alts: ['The contacts list with each person’s status', 'A signal card with the fit score and the reason the person fits'],
    },
  ],
  steps: {
    eyebrow: 'How it works', pre: 'From a LinkedIn post to ', accent: 'a first message', post: '',
    items: [
      { title: 'Say who you sell to', body: 'On Grow a short description, on Scale the personas and markets of your playbooks. The fit check reads it for every person a monitor finds.' },
      { title: 'Set up a monitor', body: 'Pick a keyword, a post, a company page or a person. hubsell shows an estimate of signals per month before the monitor starts, and you set a monthly cap.' },
      { title: 'Review the cards', body: 'Each card shows the person, their employer, the post and what they did. Accept, reject, or switch on automatic accept.' },
      { title: 'Start the conversation', body: 'Accepted people are enriched and added to the Flow you chose, with email and LinkedIn steps from your team’s own accounts.' },
    ],
  },
  facts: {
    eyebrow: 'The rules', pre: 'What holds for ', accent: 'every signal', post: '',
    items: [
      { title: 'Read live, not bought', body: 'hubsell reads public posts when the monitor runs. There is no bought intent data behind it.' },
      { title: 'Every signal keeps its source', body: 'The post, the date and the kind of engagement stay with the contact, so you always know why someone is on your list.' },
      { title: 'Checked before it costs', body: 'The fit check runs before a person becomes a contact. The estimate and the monthly cap come before a monitor starts.' },
      { title: 'Your LinkedIn account is not used', body: 'Your own LinkedIn account is never used to read other people’s posts. It is used only for the outreach steps you put in a Flow.' },
      { title: 'Sensitive topics stay out', body: 'Topics that reveal health, politics, religion, union membership or sexuality are not monitored.' },
      { title: 'Nothing piles up', body: 'Signals you do not accept are deleted after 30 days, and your signals stay in your own workspace.' },
    ],
  },
  faq: {
    eyebrow: 'Questions', pre: 'Signals, ', accent: 'answered', post: '',
    items: [
      { question: 'What is a buying signal?', answer: 'A <a href="/glossary/buying-signal/">buying signal</a> is something a person or company does that suggests a topic matters to them now: commenting on a post about a problem you solve, reacting to a competitor’s announcement, writing about a project. hubsell Signals detects this kind of public engagement on LinkedIn and shows you the person behind it.' },
      { question: 'Which signals does hubsell detect?', answer: 'Engagement with public LinkedIn posts: people who write about a keyword you name, and people who comment on or react to a post, a company page’s posts or a person’s posts that you watch.' },
      { question: 'What does Signals cost?', answer: 'Signals is part of Grow, Scale and Enterprise, with no add-on fee. Accepting a person enriches the contact, which uses credits at the same rates as enrichment anywhere else in hubsell. See <a href="/pricing/">pricing</a>.' },
      { question: 'Does hubsell use my LinkedIn account to find signals?', answer: 'No. Signals come from public LinkedIn posts, and your own LinkedIn account is not used to read them. Your account is used only for the LinkedIn steps of your Flows, within the daily limits you set.' },
      { question: 'How does the fit score work?', answer: 'hubsell’s AI reads each person’s profile headline and what they wrote against your description of who you sell to, and gives a score from 0 to 100 with a reason. A score of 60 or more counts as a fit. Everyone else is listed under “Filtered out” for 7 days, where you can move a person back to review.' },
      { question: 'Can my AI assistant work with Signals?', answer: 'Yes. Hubert, the assistant in the app, and any <a href="/platform/ai-assistants/">AI assistant you connect</a> can set up and change monitors, list signals and accept or reject them. Accepting asks for your OK first, because it uses credits and can start outreach.' },
    ],
  },
  closing: { pre: 'See who is interested ', accent: 'this week', post: '', sub: 'Book a demo to see Signals on a topic from your market, or ask for a trial.' },
};
