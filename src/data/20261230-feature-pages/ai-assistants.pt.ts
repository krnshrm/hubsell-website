import type { FeaturePage } from './types';

export const page: FeaturePage = {
  title: 'Assistentes de IA para outbound: Hubert e Hannah | hubsell',
  metaDescription: 'Conduza seu outbound por um chat. Hubert e Hannah trabalham dentro da hubsell, ou conecte ChatGPT, Claude, Gemini ou outro assistente MCP. Nada sai sem seu OK.',
  name: 'Assistentes de IA',
  h1Pre: 'Conduza seu outbound ', h1Accent: 'por um chat', h1Post: ', com as regras que você define',
  sub: 'Hubert e Hannah são os assistentes dentro da hubsell. Ou conecte o assistente de IA que você já usa. Os dois trabalham com seus contatos, sinais e Flows, com as mesmas permissões que você, e perguntam antes de enviar ou gastar qualquer coisa.',
  plan: 'Conectar seu próprio assistente de IA faz parte de todos os planos. Hubert e Hannah vêm com Grow, Scale e Enterprise.',
  blocks: [
    {
      eyebrow: 'Hubert e Hannah',
      titlePre: 'Dois assistentes ', titleAccent: 'dentro do aplicativo', titlePost: '',
      sub: 'Abra o chat em qualquer página. O Hubert cuida de dados, pesquisa de contatos e sinais. A Hannah cuida de prospecção, Flows e conteúdo. Eles trabalham com os dados da sua conta, com os mesmos direitos que você.',
      points: [
        'Pergunte quais sinais combinam melhor, o que um Flow fez nesta semana ou quais contatos ainda não têm e-mail',
        'Peça para aplicar tags a contatos, movê-los para uma lista, montar um Flow ou configurar um monitor',
        'Tudo o que envia e-mails ou usa créditos espera o seu OK',
        'Pago em créditos da hubsell, ou com a chave de IA da sua própria conta',
      ],
      note: 'Nos planos Grow, Scale e Enterprise.',
      alts: ['O chat da hubsell: o Hubert ordena os melhores sinais da semana e pergunta antes de adicioná-los a um Flow'],
    },
    {
      eyebrow: 'Seu próprio assistente de IA',
      titlePre: 'Ou conecte o assistente ', titleAccent: 'que você já usa', titlePost: '',
      sub: 'A hubsell é um conector para qualquer assistente de IA compatível com MCP: ChatGPT, Claude, Gemini, Mistral, Cursor e outros. Você entra com seu login da hubsell, escolhe o que o assistente pode fazer e trabalha no chat que já fica aberto o dia todo.',
      points: [
        'Pesquisar, importar, aplicar tags e atualizar contatos, listas e campos personalizados',
        'Enriquecer contatos e iniciar pesquisas no LinkedIn',
        'Montar, verificar, alterar e iniciar Flows, incluindo o texto das mensagens e a programação',
        'Ler a atividade, os resultados e as respostas dos Flows',
        'Configurar monitores de sinais, e aceitar ou rejeitar sinais',
        'Ler e escrever playbooks e componentes (Scale e Enterprise)',
      ],
      note: 'Você usa a sua própria assinatura de IA. A hubsell não cobra créditos pela IA em si, só pelo enriquecimento, como no aplicativo.',
      link: 'Ler o guia de configuração',
      alts: [],
    },
  ],
  steps: {
    eyebrow: 'Conectar', pre: 'Seu próprio assistente, ', accent: 'em três etapas', post: '',
    items: [
      { title: 'Adicione a hubsell ao seu aplicativo de IA', body: 'Adicione https://mcp.hubsell.com/mcp como conector no seu aplicativo de IA e entre com seu login da hubsell.' },
      { title: 'Escolha as permissões', body: 'Leitura, Escrita, Gastar créditos e Enviar e-mails são marcadas uma a uma. Deixe desmarcado o que você ainda não precisa.' },
      { title: 'Peça em linguagem comum', body: '“Quais contatos responderam de forma positiva neste mês?” “Monte um Flow de três etapas para esta lista.” O assistente faz o trabalho e pergunta antes de enviar ou gastar.' },
    ],
  },
  facts: {
    eyebrow: 'Limites', pre: 'Um assistente pode fazer o que você pode, ', accent: 'e nada além', post: '',
    items: [
      { title: 'As mesmas permissões que você', body: 'Um assistente age como você, com a sua função. O que você não pode fazer no aplicativo, ele não pode fazer pelo chat.' },
      { title: 'Uma pessoa diz sim', body: 'Enriquecer contatos, adicioná-los a um Flow e iniciar um Flow esperam o seu OK explícito, com o número de contatos informado.' },
      { title: 'Etapas novas começam desligadas', body: 'Uma etapa que um assistente adiciona a um Flow só é executada depois de ser ligada.' },
      { title: 'Flows em execução ficam protegidos', body: 'Para alterar um Flow em execução, é preciso que você digite o nome do Flow.' },
      { title: 'Excluir vem desativado', body: 'Um assistente só pode excluir se você marcou essa permissão, e apenas um item por vez.' },
      { title: 'Revogue quando quiser', body: 'Seu perfil lista cada aplicativo e token conectado e quando foi usado pela última vez. Um clique corta o acesso.' },
    ],
  },
  faq: {
    eyebrow: 'Perguntas', pre: 'Assistentes de IA, ', accent: 'com respostas', post: '',
    items: [
      { question: 'Quem são Hubert e Hannah?', answer: 'Os dois assistentes de IA da hubsell no aplicativo. O Hubert cuida de dados, pesquisa de contatos e sinais; a Hannah cuida de prospecção, Flows e conteúdo. Você fala com eles no chat, em qualquer página. Eles vêm com Grow, Scale e Enterprise.' },
      { question: 'Quais assistentes de IA posso conectar?', answer: 'Qualquer aplicativo que consiga adicionar um servidor MCP remoto e entrar nele, como ChatGPT, Claude, Gemini, Mistral, Perplexity, Microsoft Copilot Studio e Cursor. Alguns aplicativos só oferecem conectores em certos planos ou países. O <a href="/knowledge/use-hubsell-with-your-ai-assistant/">guia de configuração</a> (em inglês) traz as etapas para cada aplicativo.' },
      { question: 'O que é MCP?', answer: 'O Model Context Protocol é um padrão aberto que permite a um assistente de IA usar as ferramentas de outro produto. A hubsell mantém um servidor MCP, então seu assistente trabalha com a sua conta da hubsell, e não com uma cópia dos seus dados.' },
      { question: 'Isso usa créditos da hubsell?', answer: 'Com seu próprio assistente, só o enriquecimento usa, exatamente como no aplicativo; a IA roda na sua própria assinatura. Hubert e Hannah são pagos em créditos da hubsell, ou com a chave de IA da sua própria conta.' },
      { question: 'Um assistente pode enviar e-mails sem perguntar?', answer: 'Só se você deu a ele a permissão Enviar e-mails, e a hubsell orienta todo assistente a perguntar antes de adicionar contatos a um Flow ou de iniciar um. Deixe Enviar e-mails desmarcada até precisar.' },
      { question: 'A hubsell vê meus chats?', answer: 'Não. Com seu próprio assistente, a conversa fica no seu aplicativo de IA. A hubsell recebe apenas os pedidos que o assistente faz à sua conta.' },
    ],
  },
  closing: { pre: 'Dê ao seu assistente de IA ', accent: 'uma plataforma de vendas', post: ' para trabalhar', sub: 'Agende uma demo, ou conecte seu assistente com o guia de configuração se você já tem um login da hubsell.' },
};
