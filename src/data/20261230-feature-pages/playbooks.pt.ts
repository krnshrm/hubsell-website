import type { FeaturePage } from './types';

export const page: FeaturePage = {
  title: 'Playbooks de vendas: para quem você vende | hubsell',
  metaDescription: 'Um playbook na hubsell reúne uma persona, um mercado e uma oferta, com a história e as provas. Comece com cinco perguntas e sugestões do seu próprio site.',
  name: 'Playbooks',
  h1Pre: 'Um só lugar para ', h1Accent: 'para quem você vende', h1Post: ' e o que você diz',
  sub: 'Descreva uma vez o que você vende, para quem, com qual história e quais provas. Um playbook é uma persona em um mercado para uma oferta, e assim sua equipe e seu assistente de IA trabalham com a mesma resposta.',
  plan: 'Os playbooks fazem parte dos planos Scale e Enterprise. Os modelos fazem parte de todos os planos.',
  screenAlt: 'Playbooks na hubsell: um por persona e mercado, com a história a contar e as provas que a sustentam',
  blocks: [
    {
      eyebrow: 'Componentes',
      titlePre: 'Seu go-to-market, ', titleAccent: 'escrito uma única vez', titlePost: '',
      sub: 'Os componentes são as partes que todo playbook usa. Um playbook combina uma oferta, uma persona e um mercado com uma história e as provas que a acompanham. Uma conta pode ter vários playbooks.',
      points: [
        'Ofertas: o que você vende e o problema que isso resolve',
        'Personas: as pessoas que você quer alcançar',
        'Mercados: os tipos de empresa para os quais você vende',
        'Provas: resultados e clientes de referência, cada um com sua fonte',
        'Concorrentes: com quem você é comparado',
        'Voz: como sua empresa escreve',
      ],
      alts: [],
    },
    {
      eyebrow: 'Em uso',
      titlePre: 'Onde seus playbooks ', titleAccent: 'já trabalham', titlePost: '',
      sub: 'Um playbook na hubsell não é um documento em uma pasta compartilhada. Outras partes do produto o leem.',
      points: [
        'Modelos: os modelos são uma aba de Playbooks, e um modelo pode pertencer a um playbook; assim a mensagem para uma persona fica ao lado da história e das provas dela',
        'Sinais: a avaliação de aderência lê as personas e os mercados dos seus playbooks para decidir quem merece a sua revisão',
        'Assistentes de IA: o Hubert, a Hannah e o assistente de IA que você conectar podem ler e escrever playbooks, e consultar o playbook que serve para um contato antes de redigir qualquer coisa',
      ],
      alts: [],
    },
  ],
  steps: {
    eyebrow: 'Início guiado', pre: 'Cinco perguntas, ', accent: 'uma por tela', post: '',
    items: [
      { title: 'O que você vende?', body: 'Sua oferta e o problema que ela resolve. O Hubert sugere uma resposta a partir do seu site.' },
      { title: 'Quem você quer alcançar?', body: 'A persona deste playbook.' },
      { title: 'Em quais empresas?', body: 'O mercado: o tipo de empresa em que essa persona tem o problema.' },
      { title: 'Por que deveriam acreditar em você?', body: 'Suas provas. Uma sugestão sempre vem com a página em que foi encontrada.' },
      { title: 'Confira seu playbook', body: 'Leia o que a Hannah escreveu, ajuste o que não estiver certo e salve o playbook.' },
    ],
    note: 'Em cada pergunta, você pode responder ou deixar o Hubert e a Hannah decidirem. As sugestões vêm da sua página inicial e de até quatro páginas ligadas a ela.',
  },
  facts: {
    eyebrow: 'Por que ajuda', pre: 'O que um playbook ', accent: 'dá à sua equipe', post: '',
    items: [
      { title: 'Uma resposta para “para quem vendemos?”', body: 'Colegas novos e assistentes de IA leem as mesmas personas e os mesmos mercados, e param de adivinhar a partir de e-mails antigos.' },
      { title: 'Provas que você pode sustentar', body: 'Cada prova tem uma fonte, e um cliente só é citado quando você permitiu.' },
      { title: 'Vários playbooks, um só conjunto de componentes', body: 'Adicione um playbook quando entrar em um novo mercado ou buscar uma nova persona, sem reescrever o resto.' },
      { title: 'Uma pessoa confere', body: 'Sugestões são propostas. Alguém da sua equipe lê o playbook antes de ele ser salvo.' },
      { title: 'Uma só voz', body: 'A conta tem uma voz, e um rascunho soa como a sua empresa, não importa quem o escreva.' },
      { title: 'Modelos ao lado da história', body: 'Os modelos ficam no mesmo lugar e podem pertencer a um playbook.' },
    ],
  },
  faq: {
    eyebrow: 'Perguntas', pre: 'Playbooks, ', accent: 'com respostas', post: '',
    items: [
      { question: 'O que é um playbook de vendas?', answer: 'Um playbook de vendas registra para quem você vende, o que você oferece, a história que você conta e as provas que usa, para que todos que fazem prospecção trabalhem com a mesma resposta. Na hubsell, um playbook é uma persona em um mercado para uma oferta.' },
      { question: 'Qual é a relação entre um playbook e um perfil de cliente ideal?', answer: 'Um <a href="/pt/glossary/ideal-customer-profile/">perfil de cliente ideal</a> descreve as empresas que você quer conquistar. Na hubsell, isso é um mercado, e as pessoas que você alcança nele são personas. Um playbook combina um mercado e uma persona com uma oferta, uma história e provas.' },
      { question: 'A hubsell escreve minhas mensagens a partir do playbook?', answer: 'Não dentro de um Flow. O playbook guarda sua história, suas provas e sua voz, e os modelos podem pertencer a ele. Um assistente de IA que você conectar pode ler o playbook que serve para um contato e redigir com base nele. Você decide o que é enviado.' },
      { question: 'De onde vêm as sugestões?', answer: 'Do seu próprio site: a página inicial e até quatro páginas ligadas a ela. Uma prova só é sugerida junto com a página em que foi encontrada, e citar um cliente é sempre decisão sua.' },
      { question: 'Qual plano inclui os playbooks?', answer: 'Scale e Enterprise. A aba Modelos faz parte de todos os planos; vincular um modelo a um playbook vem com os playbooks. Veja os <a href="/pt/pricing/">preços</a>.' },
    ],
  },
  closing: { pre: 'Escreva seu go-to-market ', accent: 'uma única vez', post: '', sub: 'Agende uma demo para ver como um playbook é montado a partir do site de uma empresa.' },
};
