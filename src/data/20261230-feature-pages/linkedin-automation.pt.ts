import type { FeaturePage } from './types';

export const page: FeaturePage = {
  title: 'Automação do LinkedIn com e-mail em um só Flow | hubsell',
  metaDescription: 'Automação do LinkedIn na hubsell: solicitações de conexão, mensagens, InMail, visitas ao perfil e seguir, com e-mail em um Flow e limites diários por remetente.',
  name: 'Automação do LinkedIn',
  h1Pre: 'Automação do LinkedIn que ', h1Accent: 'trabalha junto com o e-mail', h1Post: '',
  sub: 'Solicitações de conexão, mensagens, InMail, visitas ao perfil e seguir funcionam como etapas de um Flow, ao lado dos seus e-mails, a partir da conta do LinkedIn de cada remetente e dentro dos limites diários que você define.',
  screenAlt: 'Um Flow no editor de Flows da hubsell com etapas de LinkedIn e de e-mail',
  blocks: [
    {
      eyebrow: 'Etapas do LinkedIn',
      titlePre: 'Cada etapa do LinkedIn, ', titleAccent: 'como parte de um Flow', titlePost: '',
      sub: 'Cada etapa é uma ação no LinkedIn. Coloque as etapas na ordem que quiser, com esperas e condições entre elas.',
      points: [
        'Solicitação de conexão, com ou sem nota',
        'Mensagem direta para uma conexão',
        'InMail, gratuito para perfis abertos ou pago',
        'Visita ao perfil',
        'Seguir e deixar de seguir um contato',
        'Convidar uma conexão para seguir a página da sua empresa',
        'Retirar uma solicitação de conexão',
      ],
      alts: [],
    },
    {
      eyebrow: 'Condições',
      titlePre: 'Um Flow que confere ', titleAccent: 'antes de agir', titlePost: '',
      sub: 'Nem todo contato tem um endereço de e-mail, e nem todo mundo aceita uma solicitação. As condições levam cada pessoa pelo caminho que serve para ela.',
      points: [
        'Conexão aceita, não aceita ou já conectado',
        'Está conectado no LinkedIn, tem perfil aberto',
        'Tem e-mail, tem URL do LinkedIn',
        'E-mail aberto',
      ],
      note: 'Uma resposta no LinkedIn ou por e-mail interrompe o Flow para aquele contato.',
      link: 'Ver a prospecção multicanal',
      alts: ['Os contatos de um Flow com o status de cada pessoa'],
    },
  ],
  steps: {
    eyebrow: 'Como funciona', pre: 'De uma conta conectada à ', accent: 'primeira resposta', post: '',
    items: [
      { title: 'Conecte o LinkedIn', body: 'Cada remetente conecta sua própria conta do LinkedIn, ao lado da sua caixa de e-mail do Gmail ou da Microsoft.' },
      { title: 'Monte o Flow', body: 'Adicione etapas de LinkedIn e de e-mail, esperas e condições no editor, ou peça ao seu assistente de IA para montá-lo.' },
      { title: 'Defina os limites', body: 'Contatos por dia, ações por remetente por dia, dias e horários de envio, um atraso aleatório e o fuso horário.' },
      { title: 'Leia as respostas', body: 'A hubsell detecta respostas no LinkedIn e por e-mail, interrompe o Flow para aquele contato e avisa o remetente.' },
    ],
  },
  facts: {
    eyebrow: 'Cuidado', pre: 'Cuidado com ', accent: 'a sua conta do LinkedIn', post: '',
    items: [
      { title: 'Limites por remetente', body: 'Cada remetente tem seus próprios limites diários, e um Flow movimentado não força demais uma conta.' },
      { title: 'Só em horário de trabalho', body: 'Dias e horários de envio e um atraso aleatório mantêm as ações dentro do expediente e separadas umas das outras.' },
      { title: 'Da conta do próprio remetente', body: 'Solicitações e mensagens saem do perfil do remetente, e as respostas chegam à caixa de entrada dele no LinkedIn.' },
      { title: 'Enviar como colega', body: 'A partir do Grow, uma pessoa pode conduzir Flows que enviam pelas contas dos colegas.' },
      { title: 'E-mail no mesmo Flow', body: 'Quando uma solicitação não é aceita, o Flow pode seguir por e-mail, e o contrário também.' },
      { title: 'Histórico e Estatísticas', body: 'Cada ação fica no Histórico do Flow, e as Estatísticas mostram os números por etapa.' },
    ],
  },
  faq: {
    eyebrow: 'Perguntas', pre: 'Automação do LinkedIn, ', accent: 'com respostas', post: '',
    items: [
      { question: 'A automação do LinkedIn é segura para a minha conta?', answer: 'Nenhuma ferramenta pode prometer isso: o LinkedIn limita quanto cada membro pode fazer. A hubsell mantém cada remetente dentro dos limites diários que você define e distribui as ações pelos seus horários de envio, com um atraso aleatório. Comece com pouco e aumente os limites aos poucos.' },
      { question: 'Quais ações do LinkedIn um Flow pode fazer?', answer: 'Solicitações de conexão com ou sem nota, mensagens diretas, InMail (gratuito para perfis abertos, ou pago), visitas ao perfil, seguir e deixar de seguir um contato, convidar uma conexão para seguir a página da sua empresa e retirar uma solicitação.' },
      { question: 'Posso combinar LinkedIn e e-mail?', answer: 'Sim, é para isso que serve um Flow. Etapas de LinkedIn e de e-mail ficam em um só Flow, com condições entre elas, por exemplo: envie uma solicitação de conexão e, se ela não for aceita depois de uma semana, envie um e-mail. Veja a <a href="/pt/platform/multichannel-outreach/">prospecção multicanal</a>.' },
      { question: 'Como a hubsell percebe uma resposta no LinkedIn?', answer: 'A hubsell lê as mensagens da conta conectada, interrompe o Flow para o contato que respondeu e avisa o remetente por e-mail e no aplicativo.' },
      { question: 'Um Flow pode enviar mensagens de voz no LinkedIn?', answer: 'Não. A hubsell não oferece mensagens de voz.' },
      { question: 'Meu assistente de IA pode montar um Flow de LinkedIn?', answer: 'Sim. A Hannah, no aplicativo, e qualquer <a href="/pt/platform/ai-assistants/">assistente de IA que você conectar</a> podem montar um Flow com etapas de LinkedIn e de e-mail. As etapas adicionadas começam desligadas, e iniciar o Flow precisa do seu OK.' },
    ],
  },
  closing: { pre: 'Coloque LinkedIn e e-mail ', accent: 'em um só Flow', post: '', sub: 'Agende uma demo para ver um Flow com etapas de LinkedIn e de e-mail, ou solicite um teste.' },
};
