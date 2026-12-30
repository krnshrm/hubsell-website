import type { FeaturePage } from './types';

export const page: FeaturePage = {
  title: 'Playbook commercial : à qui vous vendez, quoi dire | hubsell',
  metaDescription: 'Un playbook hubsell : un persona, un marché, une offre, avec son histoire et ses preuves. Partez de cinq questions et de propositions tirées de votre site.',
  name: 'Playbooks',
  h1Pre: 'Un seul endroit pour définir ', h1Accent: 'à qui vous vendez', h1Post: ' et ce que vous dites',
  sub: 'Décrivez une fois ce que vous vendez, à qui, avec quelle histoire et quelles preuves. Un playbook, c’est un persona sur un marché pour une offre : votre équipe et votre assistant IA partent ainsi de la même réponse.',
  plan: 'Les playbooks font partie des formules Scale et Enterprise. Les modèles font partie de toutes les formules.',
  screenAlt: 'Les playbooks dans hubsell : un par persona et par marché, avec l’histoire à raconter et les preuves à utiliser',
  blocks: [
    {
      eyebrow: 'Éléments',
      titlePre: 'Votre stratégie commerciale, ', titleAccent: 'écrite une seule fois', titlePost: '',
      sub: 'Les éléments sont les parties dans lesquelles chaque playbook puise. Un playbook associe une offre, un persona et un marché à une histoire et aux preuves qui l’accompagnent. Un compte peut avoir plusieurs playbooks.',
      points: [
        'Offres : ce que vous vendez et le problème que cela résout',
        'Personas : les personnes que vous voulez toucher',
        'Marchés : les types d’entreprises à qui vous vendez',
        'Preuves : résultats et références clients, chacun avec sa source',
        'Concurrents : ceux auxquels on vous compare',
        'Ton : la façon dont votre entreprise écrit',
      ],
      alts: [],
    },
    {
      eyebrow: 'En pratique',
      titlePre: 'Là où vos playbooks ', titleAccent: 'sont à l’œuvre', titlePost: '',
      sub: 'Dans hubsell, un playbook n’est pas un document rangé dans un dossier partagé. D’autres parties du produit le lisent.',
      points: [
        'Modèles : Modèles est un onglet de Playbooks, et un modèle peut appartenir à un playbook ; le message destiné à un persona se trouve ainsi à côté de son histoire et de ses preuves',
        'Signaux : la vérification de l’adéquation lit les personas et les marchés de vos playbooks pour décider qui mérite votre examen',
        'Assistants IA : Hubert, Hannah et l’assistant IA que vous connectez peuvent lire et écrire des playbooks, et consulter le playbook qui correspond à un contact avant de rédiger quoi que ce soit',
      ],
      alts: [],
    },
  ],
  steps: {
    eyebrow: 'Démarrage guidé', pre: 'Cinq questions, ', accent: 'une par écran', post: '',
    items: [
      { title: 'Que vendez-vous ?', body: 'Votre offre et le problème qu’elle résout. Hubert propose une réponse à partir de votre site web.' },
      { title: 'Qui voulez-vous toucher ?', body: 'Le persona auquel ce playbook est destiné.' },
      { title: 'Dans quelles entreprises ?', body: 'Le marché : le type d’entreprise où ce persona rencontre le problème.' },
      { title: 'Pourquoi vous croiraient-ils ?', body: 'Vos preuves. Une proposition est toujours accompagnée de la page où elle a été trouvée.' },
      { title: 'Vérifiez votre playbook', body: 'Lisez ce que Hannah a écrit, corrigez ce qui ne va pas et enregistrez le playbook.' },
    ],
    note: 'À chaque question, vous pouvez répondre vous-même ou laisser Hubert et Hannah décider. Les propositions proviennent de votre page d’accueil et de quatre pages au maximum vers lesquelles elle renvoie.',
  },
  facts: {
    eyebrow: 'Pourquoi c’est utile', pre: 'Ce qu’un playbook ', accent: 'apporte à votre équipe', post: '',
    items: [
      { title: 'Une seule réponse à « À qui vendons-nous ? »', body: 'Les nouveaux collègues et les assistants IA lisent les mêmes personas et les mêmes marchés, et cessent de deviner à partir d’anciens e-mails.' },
      { title: 'Des preuves que vous pouvez assumer', body: 'Chaque preuve a une source, et un client n’est nommé que si vous l’avez autorisé.' },
      { title: 'Plusieurs playbooks, un seul jeu d’éléments', body: 'Ajoutez un playbook lorsque vous abordez un nouveau marché ou visez un nouveau persona, sans réécrire le reste.' },
      { title: 'Une personne vérifie', body: 'Une proposition reste une proposition. Un membre de votre équipe lit le playbook avant son enregistrement.' },
      { title: 'Un seul ton', body: 'Le compte a un seul ton : un brouillon ressemble donc à votre entreprise, quelle que soit la personne qui l’écrit.' },
      { title: 'Les modèles à côté de l’histoire', body: 'Les modèles se trouvent au même endroit et peuvent appartenir à un playbook.' },
    ],
  },
  faq: {
    eyebrow: 'Questions', pre: 'Vos questions sur les playbooks, ', accent: 'nos réponses', post: '',
    items: [
      { question: 'Qu’est-ce qu’un playbook commercial ?', answer: 'Un playbook commercial met par écrit à qui vous vendez, ce que vous leur proposez, l’histoire que vous racontez et les preuves que vous utilisez, afin que toutes les personnes qui prospectent partent de la même réponse. Dans hubsell, un playbook, c’est un persona sur un marché pour une offre.' },
      { question: 'Quel est le lien entre un playbook et un profil client idéal ?', answer: 'Un <a href="/fr/glossary/ideal-customer-profile/">profil client idéal</a> décrit les entreprises que vous voulez gagner. Dans hubsell, c’est un marché, et les personnes que vous y touchez sont des personas. Un playbook associe un marché et un persona à une offre, une histoire et des preuves.' },
      { question: 'hubsell rédige-t-il ma prospection à partir du playbook ?', answer: 'Pas à l’intérieur d’un Flow. Le playbook conserve votre histoire, vos preuves et votre ton, et des modèles peuvent lui appartenir. Un assistant IA que vous connectez peut lire le playbook qui correspond à un contact et s’en servir pour rédiger. C’est vous qui décidez de ce qui est envoyé.' },
      { question: 'D’où viennent les propositions ?', answer: 'De votre propre site web : la page d’accueil et quatre pages au maximum vers lesquelles elle renvoie. Une preuve n’est proposée qu’avec la page où elle a été trouvée, et nommer un client reste toujours votre décision.' },
      { question: 'Quelle formule inclut Playbooks ?', answer: 'Scale et Enterprise. L’onglet Modèles fait partie de toutes les formules ; lier un modèle à un playbook fait partie de Playbooks. Voir les <a href="/fr/pricing/">tarifs</a>.' },
    ],
  },
  closing: { pre: 'Écrivez votre stratégie commerciale ', accent: 'une seule fois', post: '', sub: 'Réservez une démo pour voir comment un playbook se construit à partir du site web d’une entreprise.' },
};
