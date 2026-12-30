import type { FeaturePage } from './types';

export const page: FeaturePage = {
  title: 'Signaux d’achat LinkedIn transformés en prospection | hubsell',
  metaDescription: 'Les signaux hubsell repèrent qui publie, commente ou réagit sur LinkedIn sur vos sujets, comparent chacun à votre cible et ajoutent à un Flow qui vous acceptez.',
  name: 'Signaux',
  h1Pre: 'Des signaux d’achat LinkedIn qui deviennent ', h1Accent: 'des conversations', h1Post: '',
  sub: 'Les veilles surveillent des publications, des personnes, des pages entreprise et des mots-clés sur LinkedIn. Chaque personne qui commente, réagit ou publie arrive sous forme de carte, avec un score d’adéquation et la publication d’origine. Vous acceptez qui correspond, et hubsell enrichit ces personnes et les ajoute à un Flow.',
  plan: 'Inclus dans les formules Grow, Scale et Enterprise, sans supplément. Accepter une personne enrichit le contact, ce qui consomme des crédits.',
  screenAlt: 'Les signaux dans hubsell : les personnes qui ont interagi avec des publications sur vos sujets, chacune avec un score d’adéquation',
  blocks: [
    {
      eyebrow: 'Veilles',
      titlePre: 'Quatre façons de voir ', titleAccent: 'qui est intéressé', titlePost: ' en ce moment',
      sub: 'Une veille est une consigne permanente : surveillez ceci et montrez-moi qui interagit. hubsell l’exécute à intervalles réguliers et vous rapporte des personnes, pas des pages vues.',
      points: [
        'Mot-clé : les personnes qui écrivent des publications sur un sujet que vous indiquez',
        'Publication : les personnes qui commentent une publication ou y réagissent',
        'Page entreprise : les personnes qui interagissent avec les publications d’une entreprise, par exemple celles d’un concurrent',
        'Personne : les personnes qui interagissent avec les publications d’une personne',
      ],
      note: 'Les signaux proviennent uniquement de publications LinkedIn publiques.',
      alts: ['Trois cartes de signaux, chacune avec la personne, la publication avec laquelle elle a interagi et un score d’adéquation'],
    },
    {
      eyebrow: 'Examen',
      titlePre: 'Vous décidez qui devient ', titleAccent: 'un contact', titlePost: '',
      sub: 'Chaque personne est comparée à votre cible avant que vous ne voyiez la carte. Les personnes qui ne correspondent pas, les salariés de l’entreprise surveillée, vos collègues, les recruteurs et les étudiants sont écartés, et vous pouvez remettre n’importe qui à examiner si la vérification s’est trompée.',
      points: [
        'Un score d’adéquation de 0 à 100 sur chaque carte, avec la raison',
        'Acceptez une carte, acceptez tout, ou laissez une veille accepter à partir d’un score minimum',
        'Les personnes acceptées sont enrichies : données LinkedIn, ou données LinkedIn et e-mail vérifié',
        'Elles rejoignent la liste de la veille, reçoivent ses tags et entrent dans son Flow',
      ],
      alts: ['La liste des contacts avec le statut de chaque personne', 'Une carte de signal avec le score d’adéquation et la raison pour laquelle la personne correspond'],
    },
  ],
  steps: {
    eyebrow: 'Comment ça marche', pre: 'D’une publication LinkedIn à ', accent: 'un premier message', post: '',
    items: [
      { title: 'Dites à qui vous vendez', body: 'Avec Grow, une courte description ; avec Scale, les personas et les marchés de vos playbooks. La vérification de l’adéquation s’y réfère pour chaque personne trouvée par une veille.' },
      { title: 'Créez une veille', body: 'Choisissez un mot-clé, une publication, une page entreprise ou une personne. hubsell affiche une estimation du nombre de signaux par mois avant le démarrage de la veille, et vous fixez un plafond mensuel.' },
      { title: 'Examinez les cartes', body: 'Chaque carte montre la personne, son employeur, la publication et ce qu’elle a fait. Acceptez, refusez ou activez l’acceptation automatique.' },
      { title: 'Engagez la conversation', body: 'Les personnes acceptées sont enrichies et ajoutées au Flow que vous avez choisi, avec des étapes e-mail et LinkedIn envoyées depuis les comptes de votre équipe.' },
    ],
  },
  facts: {
    eyebrow: 'Les règles', pre: 'Ce qui vaut pour ', accent: 'chaque signal', post: '',
    items: [
      { title: 'Lu en direct, pas acheté', body: 'hubsell lit les publications publiques au moment où la veille s’exécute. Il n’y a aucune donnée d’intention achetée derrière.' },
      { title: 'Chaque signal garde sa source', body: 'La publication, la date et le type d’interaction restent attachés au contact : vous savez toujours pourquoi quelqu’un figure dans votre liste.' },
      { title: 'Vérifié avant de coûter', body: 'La vérification de l’adéquation a lieu avant qu’une personne ne devienne un contact. L’estimation et le plafond mensuel viennent avant le démarrage d’une veille.' },
      { title: 'Votre compte LinkedIn n’est pas utilisé', body: 'Votre propre compte LinkedIn ne sert jamais à lire les publications d’autres personnes. Il sert uniquement aux étapes de prospection que vous placez dans un Flow.' },
      { title: 'Les sujets sensibles restent exclus', body: 'Les sujets qui révèlent la santé, les opinions politiques, la religion, l’appartenance syndicale ou la sexualité ne sont pas surveillés.' },
      { title: 'Rien ne s’accumule', body: 'Les signaux que vous n’acceptez pas sont supprimés après 30 jours, et vos signaux restent dans votre propre espace de travail.' },
    ],
  },
  faq: {
    eyebrow: 'Questions', pre: 'Vos questions sur les signaux, ', accent: 'nos réponses', post: '',
    items: [
      { question: 'Qu’est-ce qu’un signal d’achat ?', answer: 'Un <a href="/fr/glossary/buying-signal/">signal d’achat</a> est une action d’une personne ou d’une entreprise qui laisse penser qu’un sujet compte pour elle en ce moment : commenter une publication sur un problème que vous résolvez, réagir à l’annonce d’un concurrent, écrire sur un projet. Les signaux de hubsell détectent ce type d’interaction publique sur LinkedIn et vous montrent la personne qui en est à l’origine.' },
      { question: 'Quels signaux hubsell détecte-t-il ?', answer: 'Les interactions avec des publications LinkedIn publiques : les personnes qui écrivent sur un mot-clé que vous indiquez, et celles qui commentent une publication, les publications d’une page entreprise ou celles d’une personne que vous surveillez, ou qui y réagissent.' },
      { question: 'Combien coûtent les signaux ?', answer: 'Les signaux font partie des formules Grow, Scale et Enterprise, sans supplément. Accepter une personne enrichit le contact, ce qui consomme des crédits aux mêmes tarifs que l’enrichissement partout ailleurs dans hubsell. Voir les <a href="/fr/pricing/">tarifs</a>.' },
      { question: 'hubsell utilise-t-il mon compte LinkedIn pour trouver des signaux ?', answer: 'Non. Les signaux proviennent de publications LinkedIn publiques, et votre propre compte LinkedIn n’est pas utilisé pour les lire. Votre compte sert uniquement aux étapes LinkedIn de vos Flows, dans les limites quotidiennes que vous fixez.' },
      { question: 'Comment fonctionne le score d’adéquation ?', answer: 'L’IA de hubsell compare le titre du profil de chaque personne et ce qu’elle a écrit à la description de votre cible, et attribue un score de 0 à 100 avec une raison. À partir de 60, la personne est considérée comme correspondant à votre cible. Toutes les autres sont listées sous « Écartés » pendant 7 jours, où vous pouvez remettre une personne à examiner.' },
      { question: 'Mon assistant IA peut-il travailler avec les signaux ?', answer: 'Oui. Hubert, l’assistant de l’application, et tout <a href="/fr/platform/ai-assistants/">assistant IA que vous connectez</a> peuvent créer et modifier des veilles, lister les signaux, les accepter ou les refuser. L’acceptation demande d’abord votre accord, car elle consomme des crédits et peut lancer une prospection.' },
    ],
  },
  closing: { pre: 'Voyez qui est intéressé ', accent: 'cette semaine', post: '', sub: 'Réservez une démo pour voir les signaux sur un sujet de votre marché, ou demandez un essai.' },
};
