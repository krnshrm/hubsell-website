import type { FeaturePage } from './types';

export const page: FeaturePage = {
  title: 'LinkedIn automation with email in one Flow | hubsell',
  metaDescription: 'LinkedIn automation in hubsell: connection requests, messages, InMail, profile visits and follows, combined with email in one Flow, with limits per sender.',
  name: 'LinkedIn automation',
  h1Pre: 'LinkedIn automation that ', h1Accent: 'works together with email', h1Post: '',
  sub: 'Connection requests, messages, InMail, profile visits and follows run as steps of a Flow, next to your emails, from each sender’s own LinkedIn account and within the daily limits you set.',
  screenAlt: 'A Flow in the hubsell flow editor with LinkedIn and email steps',
  blocks: [
    {
      eyebrow: 'LinkedIn steps',
      titlePre: 'Every LinkedIn step, ', titleAccent: 'as part of a Flow', titlePost: '',
      sub: 'Each step is one action on LinkedIn. Put the steps in the order you want, with waits and conditions between them.',
      points: [
        'Connection request, with or without a note',
        'Direct message to a connection',
        'InMail, free to open profiles or paid',
        'Profile visit',
        'Follow and unfollow a contact',
        'Invite a connection to follow your company page',
        'Withdraw a connection request',
      ],
      alts: [],
    },
    {
      eyebrow: 'Conditions',
      titlePre: 'A Flow that checks ', titleAccent: 'before it acts', titlePost: '',
      sub: 'Not every contact has an email address, and not everyone accepts a request. Conditions send each person down the track that fits them.',
      points: [
        'Connection accepted, not accepted or already connected',
        'Is connected on LinkedIn, has an open profile',
        'Has an email, has a LinkedIn URL',
        'Email opened',
      ],
      note: 'A reply on LinkedIn or by email stops the Flow for that contact.',
      link: 'See multichannel outreach',
      alts: ['The contacts of a Flow with each person’s status'],
    },
  ],
  steps: {
    eyebrow: 'How it works', pre: 'From a connected account to ', accent: 'the first reply', post: '',
    items: [
      { title: 'Connect LinkedIn', body: 'Each sender connects their own LinkedIn account, next to their Gmail or Microsoft mailbox.' },
      { title: 'Build the Flow', body: 'Add LinkedIn and email steps, waits and conditions in the editor, or have your AI assistant build it.' },
      { title: 'Set the limits', body: 'Contacts per day, actions per sender per day, sending days and hours, a random delay and the time zone.' },
      { title: 'Read the replies', body: 'hubsell detects replies on LinkedIn and by email, stops the Flow for that contact and tells the sender.' },
    ],
  },
  facts: {
    eyebrow: 'Care', pre: 'Careful with ', accent: 'your LinkedIn account', post: '',
    items: [
      { title: 'Limits per sender', body: 'Every sender has their own daily limits, so one busy Flow does not push an account too far.' },
      { title: 'Working hours only', body: 'Sending days, hours and a random delay keep the actions inside working time and apart from each other.' },
      { title: 'From the sender’s own account', body: 'Requests and messages go out from the sender’s own profile, and replies arrive in their own LinkedIn inbox.' },
      { title: 'Send as a teammate', body: 'On Grow and up, one person can run Flows that send from colleagues’ accounts.' },
      { title: 'Email in the same Flow', body: 'When a request is not accepted, the Flow can go on by email, and the other way round.' },
      { title: 'History and Statistics', body: 'Every action is in the History of the Flow, and Statistics show the numbers per step.' },
    ],
  },
  faq: {
    eyebrow: 'Questions', pre: 'LinkedIn automation, ', accent: 'answered', post: '',
    items: [
      { question: 'Is LinkedIn automation safe for my account?', answer: 'No tool can promise that: LinkedIn limits how much any member may do. hubsell keeps every sender within the daily limits you set and spreads the actions over your sending hours with a random delay. Start low and raise the limits step by step.' },
      { question: 'Which LinkedIn actions can a Flow do?', answer: 'Connection requests with or without a note, direct messages, InMail (free to open profiles, or paid), profile visits, following and unfollowing a contact, inviting a connection to follow your company page, and withdrawing a request.' },
      { question: 'Can I combine LinkedIn and email?', answer: 'Yes, that is what a Flow is for. LinkedIn and email steps sit in one Flow with conditions between them, for example: send a connection request, and if it is not accepted after a week, send an email. See <a href="/platform/multichannel-outreach/">multichannel outreach</a>.' },
      { question: 'How does hubsell notice a reply on LinkedIn?', answer: 'hubsell reads the messages of the connected account, stops the Flow for a contact who replied and notifies the sender by email and in the app.' },
      { question: 'Can a Flow send LinkedIn voice messages?', answer: 'No. hubsell does not offer voice messages.' },
      { question: 'Can my AI assistant build a LinkedIn Flow?', answer: 'Yes. Hannah in the app, and any <a href="/platform/ai-assistants/">AI assistant you connect</a>, can build a Flow with LinkedIn and email steps. The steps it adds start switched off, and launching the Flow needs your OK.' },
    ],
  },
  closing: { pre: 'Put LinkedIn and email ', accent: 'in one Flow', post: '', sub: 'Book a demo to see a Flow with LinkedIn and email steps, or ask for a trial.' },
};
