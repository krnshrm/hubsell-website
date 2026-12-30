import type { FeaturePage } from './types';

export const page: FeaturePage = {
  title: 'Sinais de compra do LinkedIn que viram prospecção | hubsell',
  metaDescription: 'Os sinais da hubsell encontram quem publica, comenta ou reage no LinkedIn sobre seus temas, avaliam a aderência e colocam em um Flow quem você aceita.',
  name: 'Sinais',
  h1Pre: 'Sinais de compra do LinkedIn que viram ', h1Accent: 'conversas', h1Post: '',
  sub: 'Os monitores acompanham publicações, pessoas, páginas de empresa e palavras-chave no LinkedIn. Quem comenta, reage ou publica chega como um cartão com a aderência e a publicação de origem. Você aceita quem combina, e a hubsell enriquece o contato e o adiciona a um Flow.',
  plan: 'Parte dos planos Grow, Scale e Enterprise, sem taxa adicional. Aceitar uma pessoa enriquece o contato, o que usa créditos.',
  screenAlt: 'Sinais na hubsell: pessoas que interagiram com publicações sobre seus temas, cada uma com sua aderência',
  blocks: [
    {
      eyebrow: 'Monitores',
      titlePre: 'Quatro formas de ver ', titleAccent: 'quem está interessado', titlePost: ' agora',
      sub: 'Um monitor é uma instrução permanente: acompanhe isto e me mostre quem interage. A hubsell o executa em intervalos regulares e traz pessoas, não visitas a páginas.',
      points: [
        'Palavra-chave: pessoas que publicam sobre um tema que você define',
        'Publicação: pessoas que comentam ou reagem a uma publicação',
        'Página de empresa: pessoas que interagem com as publicações de uma empresa, por exemplo de um concorrente',
        'Pessoa: pessoas que interagem com as publicações de alguém',
      ],
      note: 'Os sinais vêm somente de publicações públicas do LinkedIn.',
      alts: ['Três cartões de sinais, cada um com a pessoa, a publicação com que ela interagiu e a aderência'],
    },
    {
      eyebrow: 'Revisão',
      titlePre: 'Você decide quem vira ', titleAccent: 'um contato', titlePost: '',
      sub: 'Cada pessoa é comparada com o seu público-alvo antes de você ver o cartão. Quem não combina, os funcionários da empresa acompanhada, seus colegas, recrutadores e estudantes ficam de fora, e você pode trazer qualquer pessoa de volta se a avaliação estiver errada.',
      points: [
        'Uma aderência de 0 a 100 em cada cartão, com o motivo',
        'Aceite um, aceite todos ou deixe o monitor aceitar a partir de uma pontuação mínima',
        'As pessoas aceitas são enriquecidas: dados do LinkedIn, ou dados do LinkedIn e e-mail verificado',
        'Elas entram na lista do monitor, recebem as tags dele e entram no Flow dele',
      ],
      alts: ['A lista de contatos com o status de cada pessoa', 'Um cartão de sinal com a aderência e o motivo'],
    },
  ],
  steps: {
    eyebrow: 'Como funciona', pre: 'De uma publicação no LinkedIn à ', accent: 'primeira mensagem', post: '',
    items: [
      { title: 'Diga para quem você vende', body: 'No Grow, uma descrição curta; no Scale, as personas e os mercados dos seus playbooks. A avaliação de aderência lê isso para cada pessoa que um monitor encontra.' },
      { title: 'Configure um monitor', body: 'Escolha uma palavra-chave, uma publicação, uma página de empresa ou uma pessoa. A hubsell mostra uma estimativa de sinais por mês antes de o monitor começar, e você define um limite mensal.' },
      { title: 'Revise os cartões', body: 'Cada cartão mostra a pessoa, a empresa onde trabalha, a publicação e o que ela fez. Aceite, rejeite ou ative a aceitação automática.' },
      { title: 'Comece a conversa', body: 'As pessoas aceitas são enriquecidas e adicionadas ao Flow que você escolheu, com etapas de e-mail e LinkedIn a partir das contas da sua equipe.' },
    ],
  },
  facts: {
    eyebrow: 'As regras', pre: 'O que vale para ', accent: 'cada sinal', post: '',
    items: [
      { title: 'Lido na hora, não comprado', body: 'A hubsell lê publicações públicas quando o monitor é executado. Não há dados de intenção comprados por trás.' },
      { title: 'Cada sinal guarda sua origem', body: 'A publicação, a data e o tipo de interação ficam com o contato, e você sempre sabe por que alguém está na sua lista.' },
      { title: 'Avaliado antes de custar', body: 'A avaliação de aderência acontece antes de a pessoa virar contato. A estimativa e o limite mensal vêm antes de o monitor começar.' },
      { title: 'Sua conta do LinkedIn não é usada', body: 'Sua conta do LinkedIn nunca é usada para ler publicações de outras pessoas. Ela é usada somente nas etapas de prospecção que você coloca em um Flow.' },
      { title: 'Temas sensíveis ficam de fora', body: 'Temas que revelam saúde, política, religião, filiação sindical ou sexualidade não são monitorados.' },
      { title: 'Nada se acumula', body: 'Os sinais que você não aceita são excluídos depois de 30 dias, e seus sinais ficam no seu próprio espaço de trabalho.' },
    ],
  },
  faq: {
    eyebrow: 'Perguntas', pre: 'Sinais, ', accent: 'com respostas', post: '',
    items: [
      { question: 'O que é um sinal de compra?', answer: 'Um <a href="/pt/glossary/buying-signal/">sinal de compra</a> é algo que uma pessoa ou empresa faz e que indica que um tema importa para ela agora: comentar uma publicação sobre um problema que você resolve, reagir ao anúncio de um concorrente, escrever sobre um projeto. Os sinais da hubsell detectam esse tipo de interação pública no LinkedIn e mostram a pessoa por trás dela.' },
      { question: 'Quais sinais a hubsell detecta?', answer: 'Interações com publicações públicas do LinkedIn: pessoas que escrevem sobre uma palavra-chave que você define, e pessoas que comentam ou reagem a uma publicação, às publicações de uma página de empresa ou às de uma pessoa que você acompanha.' },
      { question: 'Quanto custam os sinais?', answer: 'Os sinais fazem parte dos planos Grow, Scale e Enterprise, sem taxa adicional. Aceitar uma pessoa enriquece o contato, o que usa créditos nas mesmas taxas do enriquecimento em qualquer outro lugar da hubsell. Veja os <a href="/pt/pricing/">preços</a>.' },
      { question: 'A hubsell usa minha conta do LinkedIn para encontrar sinais?', answer: 'Não. Os sinais vêm de publicações públicas do LinkedIn, e sua conta do LinkedIn não é usada para lê-las. Sua conta é usada somente nas etapas de LinkedIn dos seus Flows, dentro dos limites diários que você define.' },
      { question: 'Como funciona a aderência?', answer: 'A IA da hubsell lê o título do perfil de cada pessoa e o que ela escreveu, compara com a sua descrição de para quem você vende e dá uma pontuação de 0 a 100 com um motivo. A partir de 60, a pessoa combina. As demais ficam em “Filtrados” por 7 dias, de onde você pode trazê-las de volta para revisão.' },
      { question: 'Meu assistente de IA pode trabalhar com os sinais?', answer: 'Sim. O Hubert, o assistente do aplicativo, e qualquer <a href="/pt/platform/ai-assistants/">assistente de IA que você conectar</a> podem criar e alterar monitores, listar sinais e aceitá-los ou rejeitá-los. Antes de aceitar, ele pede o seu OK, porque isso usa créditos e pode iniciar a prospecção.' },
    ],
  },
  closing: { pre: 'Veja quem está interessado ', accent: 'nesta semana', post: '', sub: 'Agende uma demo para ver os sinais em um tema do seu mercado, ou solicite um teste.' },
};
