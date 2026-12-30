import type { FeaturePage } from './types';

export const page: FeaturePage = {
  title: 'Automatisation LinkedIn et e-mail dans un seul Flow | hubsell',
  metaDescription: 'Automatisation LinkedIn avec hubsell : demandes de connexion, messages, InMail, visites de profil, abonnements et e-mail dans un Flow, limites par expéditeur.',
  name: 'Automatisation LinkedIn',
  h1Pre: 'Une automatisation LinkedIn qui ', h1Accent: 'va de pair avec l’e-mail', h1Post: '',
  sub: 'Demandes de connexion, messages, InMail, visites de profil et abonnements s’exécutent comme des étapes d’un Flow, à côté de vos e-mails, depuis le compte LinkedIn de chaque expéditeur et dans les limites quotidiennes que vous fixez.',
  screenAlt: 'Un Flow dans l’éditeur de Flow de hubsell, avec des étapes LinkedIn et e-mail',
  blocks: [
    {
      eyebrow: 'Étapes LinkedIn',
      titlePre: 'Chaque étape LinkedIn, ', titleAccent: 'intégrée à un Flow', titlePost: '',
      sub: 'Chaque étape est une action sur LinkedIn. Placez les étapes dans l’ordre que vous voulez, avec des attentes et des conditions entre elles.',
      points: [
        'Demande de connexion, avec ou sans note',
        'Message direct à une relation',
        'InMail, gratuit vers les profils ouverts ou payant',
        'Visite de profil',
        'Suivre un contact et ne plus le suivre',
        'Inviter une relation à suivre la page de votre entreprise',
        'Retirer une demande de connexion',
      ],
      alts: [],
    },
    {
      eyebrow: 'Conditions',
      titlePre: 'Un Flow qui vérifie ', titleAccent: 'avant d’agir', titlePost: '',
      sub: 'Tous les contacts n’ont pas d’adresse e-mail, et tout le monde n’accepte pas une demande. Les conditions orientent chaque personne vers le parcours qui lui convient.',
      points: [
        'Connexion acceptée, non acceptée ou déjà connecté',
        'Est connecté sur LinkedIn, a un profil ouvert',
        'A un e-mail, a une URL LinkedIn',
        'E-mail ouvert',
      ],
      note: 'Une réponse sur LinkedIn ou par e-mail arrête le Flow pour ce contact.',
      link: 'Voir la prospection multicanale',
      alts: ['Les contacts d’un Flow avec le statut de chaque personne'],
    },
  ],
  steps: {
    eyebrow: 'Comment ça marche', pre: 'D’un compte connecté à ', accent: 'la première réponse', post: '',
    items: [
      { title: 'Connectez LinkedIn', body: 'Chaque expéditeur connecte son propre compte LinkedIn, à côté de sa boîte mail Gmail ou Microsoft.' },
      { title: 'Créez le Flow', body: 'Ajoutez des étapes LinkedIn et e-mail, des attentes et des conditions dans l’éditeur, ou faites-le créer par votre assistant IA.' },
      { title: 'Fixez les limites', body: 'Contacts par jour, actions par expéditeur et par jour, jours et heures d’envoi, délai aléatoire et fuseau horaire.' },
      { title: 'Lisez les réponses', body: 'hubsell détecte les réponses sur LinkedIn et par e-mail, arrête le Flow pour ce contact et prévient l’expéditeur.' },
    ],
  },
  facts: {
    eyebrow: 'Précautions', pre: 'Prudent avec ', accent: 'votre compte LinkedIn', post: '',
    items: [
      { title: 'Limites par expéditeur', body: 'Chaque expéditeur a ses propres limites quotidiennes : un Flow très actif ne pousse donc pas un compte trop loin.' },
      { title: 'Uniquement pendant les heures de travail', body: 'Les jours et heures d’envoi et un délai aléatoire maintiennent les actions dans le temps de travail et les espacent les unes des autres.' },
      { title: 'Depuis le compte de l’expéditeur', body: 'Les demandes et les messages partent du profil de l’expéditeur, et les réponses arrivent dans sa propre messagerie LinkedIn.' },
      { title: 'Envoyer au nom d’un collègue', body: 'À partir de Grow, une personne peut gérer des Flows qui envoient depuis les comptes de ses collègues.' },
      { title: 'L’e-mail dans le même Flow', body: 'Quand une demande n’est pas acceptée, le Flow peut se poursuivre par e-mail, et inversement.' },
      { title: 'Historique et Statistiques', body: 'Chaque action figure dans l’Historique du Flow, et les Statistiques donnent les chiffres par étape.' },
    ],
  },
  faq: {
    eyebrow: 'Questions', pre: 'Vos questions sur l’automatisation LinkedIn, ', accent: 'nos réponses', post: '',
    items: [
      { question: 'L’automatisation LinkedIn est-elle sans risque pour mon compte ?', answer: 'Aucun outil ne peut le promettre : LinkedIn limite ce que chaque membre peut faire. hubsell maintient chaque expéditeur dans les limites quotidiennes que vous fixez et répartit les actions sur vos heures d’envoi avec un délai aléatoire. Commencez bas et relevez les limites pas à pas.' },
      { question: 'Quelles actions LinkedIn un Flow peut-il effectuer ?', answer: 'Les demandes de connexion avec ou sans note, les messages directs, les InMail (gratuits vers les profils ouverts, ou payants), les visites de profil, suivre un contact et ne plus le suivre, inviter une relation à suivre la page de votre entreprise, et retirer une demande.' },
      { question: 'Puis-je combiner LinkedIn et l’e-mail ?', answer: 'Oui, c’est à cela que sert un Flow. Les étapes LinkedIn et e-mail sont réunies dans un seul Flow avec des conditions entre elles, par exemple : envoyer une demande de connexion et, si elle n’est pas acceptée au bout d’une semaine, envoyer un e-mail. Voir la <a href="/fr/platform/multichannel-outreach/">prospection multicanale</a>.' },
      { question: 'Comment hubsell détecte-t-il une réponse sur LinkedIn ?', answer: 'hubsell lit les messages du compte connecté, arrête le Flow pour un contact qui a répondu et prévient l’expéditeur par e-mail et dans l’application.' },
      { question: 'Un Flow peut-il envoyer des messages vocaux LinkedIn ?', answer: 'Non. hubsell ne propose pas de messages vocaux.' },
      { question: 'Mon assistant IA peut-il créer un Flow LinkedIn ?', answer: 'Oui. Hannah dans l’application, et tout <a href="/fr/platform/ai-assistants/">assistant IA que vous connectez</a>, peuvent créer un Flow avec des étapes LinkedIn et e-mail. Les étapes qu’il ajoute sont désactivées au départ, et le lancement du Flow nécessite votre accord.' },
    ],
  },
  closing: { pre: 'Réunissez LinkedIn et l’e-mail ', accent: 'dans un seul Flow', post: '', sub: 'Réservez une démo pour voir un Flow avec des étapes LinkedIn et e-mail, ou demandez un essai.' },
};
