import type { FeaturePage } from './types';

export const page: FeaturePage = {
  title: 'Assistants IA de prospection : Hubert, Hannah et MCP | hubsell',
  metaDescription: 'Prospectez depuis un chat. Hubert et Hannah travaillent dans hubsell, ou connectez ChatGPT, Claude, Gemini ou tout assistant MCP. Aucun envoi sans votre accord.',
  name: 'Assistants IA',
  h1Pre: 'Menez votre prospection outbound ', h1Accent: 'depuis un chat', h1Post: ', selon les règles que vous fixez',
  sub: 'Hubert et Hannah sont les assistants intégrés à hubsell. Vous pouvez aussi connecter l’assistant IA que vous utilisez déjà. Dans les deux cas, ils travaillent avec vos contacts, vos signaux et vos Flows, avec les mêmes droits que vous, et demandent votre accord avant tout envoi et toute dépense.',
  plan: 'La connexion de votre propre assistant IA fait partie de toutes les formules. Hubert et Hannah sont inclus dans Grow, Scale et Enterprise.',
  blocks: [
    {
      eyebrow: 'Hubert et Hannah',
      titlePre: 'Deux assistants ', titleAccent: 'dans l’application', titlePost: '',
      sub: 'Ouvrez le chat sur n’importe quelle page. Hubert s’occupe des données, du sourcing et des signaux. Hannah s’occupe de la prospection, des Flows et du contenu. Ils travaillent avec les données de votre compte, avec les mêmes droits que vous.',
      points: [
        'Demandez quels signaux correspondent le mieux, ce qu’un Flow a donné cette semaine ou quels contacts n’ont pas encore d’e-mail',
        'Faites-leur ajouter des tags à des contacts, les déplacer vers une liste, créer un Flow ou créer une veille',
        'Tout ce qui envoie des e-mails à des personnes ou consomme des crédits attend votre accord',
        'Payé en crédits hubsell, ou avec la clé d’IA propre à votre compte',
      ],
      note: 'Avec les formules Grow, Scale et Enterprise.',
      alts: ['Le chat de hubsell : Hubert classe les meilleurs signaux de la semaine et demande votre accord avant de les ajouter à un Flow'],
    },
    {
      eyebrow: 'Votre propre assistant IA',
      titlePre: 'Ou connectez l’assistant ', titleAccent: 'que vous utilisez déjà', titlePost: '',
      sub: 'hubsell est un connecteur pour tout assistant IA compatible MCP : ChatGPT, Claude, Gemini, Mistral, Cursor et d’autres. Vous vous connectez avec vos identifiants hubsell, choisissez ce que l’assistant a le droit de faire, et travaillez depuis le chat que vous gardez ouvert toute la journée.',
      points: [
        'Rechercher, importer, taguer et mettre à jour des contacts, des listes et des champs personnalisés',
        'Enrichir des contacts et lancer des recherches LinkedIn',
        'Créer, vérifier, modifier et lancer des Flows, y compris le texte des messages et la planification',
        'Lire l’activité, les résultats et les réponses des Flows',
        'Créer des veilles de signaux, et accepter ou refuser des signaux',
        'Lire et écrire des playbooks et leurs éléments (Scale et Enterprise)',
      ],
      note: 'Vous utilisez votre propre abonnement IA. hubsell ne facture aucun crédit pour l’IA elle-même, uniquement pour l’enrichissement, comme dans l’application.',
      link: 'Lire le guide de configuration',
      alts: [],
    },
  ],
  steps: {
    eyebrow: 'Connexion', pre: 'Votre propre assistant, ', accent: 'en trois étapes', post: '',
    items: [
      { title: 'Ajoutez hubsell à votre application d’IA', body: 'Ajoutez https://mcp.hubsell.com/mcp comme connecteur dans votre application d’IA et connectez-vous avec vos identifiants hubsell.' },
      { title: 'Choisissez les autorisations', body: 'Lecture, Écriture, Dépenser des crédits et Envoyer des e-mails se cochent une par une. Laissez décoché ce dont vous n’avez pas encore besoin.' },
      { title: 'Demandez en langage courant', body: '« Quels contacts ont répondu positivement ce mois-ci ? » « Créez un Flow en trois étapes pour cette liste. » L’assistant fait le travail et demande votre accord avant d’envoyer ou de dépenser.' },
    ],
  },
  facts: {
    eyebrow: 'Garde-fous', pre: 'Un assistant peut faire ce que vous pouvez faire, ', accent: 'et rien de plus', post: '',
    items: [
      { title: 'Les mêmes droits que vous', body: 'Un assistant agit en votre nom, avec votre rôle. Ce que vous ne pouvez pas faire dans l’application, il ne peut pas le faire depuis un chat.' },
      { title: 'Une personne dit oui', body: 'Enrichir des contacts, les ajouter à un Flow et lancer un Flow attendent votre accord explicite, avec le nombre de contacts indiqué.' },
      { title: 'Les nouvelles étapes sont désactivées au départ', body: 'Une étape qu’un assistant ajoute à un Flow ne s’exécute pas tant qu’elle n’est pas activée.' },
      { title: 'Les Flows actifs sont protégés', body: 'Modifier un Flow actif exige le nom du Flow, saisi par vous.' },
      { title: 'La suppression est désactivée par défaut', body: 'Un assistant ne peut supprimer que si vous avez coché cette autorisation, et une seule chose à la fois.' },
      { title: 'Révocable à tout moment', body: 'Votre profil liste chaque application connectée et chaque jeton, avec la date de sa dernière utilisation. Un clic suffit pour couper son accès.' },
    ],
  },
  faq: {
    eyebrow: 'Questions', pre: 'Vos questions sur les assistants IA, ', accent: 'nos réponses', post: '',
    items: [
      { question: 'Qui sont Hubert et Hannah ?', answer: 'Les deux assistants IA de hubsell dans l’application. Hubert s’occupe des données, du sourcing et des signaux ; Hannah, de la prospection, des Flows et du contenu. Vous leur parlez dans le chat, sur n’importe quelle page. Ils sont inclus dans Grow, Scale et Enterprise.' },
      { question: 'Quels assistants IA puis-je connecter ?', answer: 'Toute application capable d’ajouter un serveur MCP distant et de s’y connecter, comme ChatGPT, Claude, Gemini, Mistral, Perplexity, Microsoft Copilot Studio et Cursor. Certaines applications ne proposent les connecteurs que dans certaines formules ou certains pays. Le <a href="/knowledge/use-hubsell-with-your-ai-assistant/">guide de configuration</a> détaille les étapes pour chaque application.' },
      { question: 'Qu’est-ce que MCP ?', answer: 'Le Model Context Protocol est un standard ouvert qui permet à un assistant IA d’utiliser les outils d’un autre produit. hubsell exploite un serveur MCP : votre assistant travaille donc avec votre compte hubsell lui-même, et non avec une copie de vos données.' },
      { question: 'Cela consomme-t-il des crédits hubsell ?', answer: 'Avec votre propre assistant, seul l’enrichissement en consomme, exactement comme dans l’application ; l’IA fonctionne avec votre propre abonnement. Hubert et Hannah sont payés en crédits hubsell, ou avec la clé d’IA propre à votre compte.' },
      { question: 'Un assistant peut-il envoyer des e-mails sans demander ?', answer: 'Uniquement si vous lui avez donné l’autorisation « Envoyer des e-mails », et hubsell demande à chaque assistant de vous consulter avant d’ajouter des contacts à un Flow ou d’en lancer un. Laissez « Envoyer des e-mails » décoché tant que vous n’en avez pas besoin.' },
      { question: 'hubsell voit-il mes conversations ?', answer: 'Non. Avec votre propre assistant, la conversation reste dans votre application d’IA. hubsell ne reçoit que les requêtes que l’assistant adresse à votre compte.' },
    ],
  },
  closing: { pre: 'Donnez à votre assistant IA ', accent: 'une plateforme de vente', post: ' avec laquelle travailler', sub: 'Réservez une démo, ou connectez votre assistant à l’aide du guide de configuration si vous avez déjà des identifiants hubsell.' },
};
