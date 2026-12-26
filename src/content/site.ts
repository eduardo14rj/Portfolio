import type { ShotName } from '@/components/ProjectShot';

export const site = {
  url: 'https://eduardo14rj.github.io/Portfolio/',
  name: 'Eduardo Oliveira',
  fullName: 'Eduardo Lima de Oliveira',
  email: 'eduardo14rj@gmail.com',
  whatsapp: { label: '(21) 98104-2971', href: 'https://wa.me/5521981042971' },
  linkedin: 'https://www.linkedin.com/in/eduardooliveira22/',
  github: 'https://github.com/eduardo14rj',
  title: 'Eduardo Oliveira | Desenvolvedor full stack e IA aplicada',
  description:
    'Desenvolvedor full stack no Rio de Janeiro. Node.js, .NET, React e Angular, com agentes de IA conectados aos dados de cada empresa.',
};

export const nav = [
  { href: '#projetos', label: 'Projetos', keepOnMobile: true },
  { href: '#tecnologias', label: 'Tecnologias' },
  { href: '#skills', label: 'Skills' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#contato', label: 'Contato', keepOnMobile: true },
];

export type Scenario = {
  id: string;
  tab: string;
  question: string;
  steps: { title: string; detail: string }[];
  answer: string;
  source?: string;
};

export const scenarios: Scenario[] = [
  {
    id: 'regras',
    tab: 'Regras',
    question: 'Até quando posso trancar a matrícula?',
    steps: [
      { title: 'Entende o pedido', detail: 'Dúvida sobre regras da escola' },
      { title: 'Busca nos documentos (RAG)', detail: 'Encontra o trecho no Manual do aluno' },
      { title: 'Confere a resposta', detail: 'O texto está de acordo com o documento' },
    ],
    answer: 'Você pode trancar até 30 dias após o início das aulas.',
    source: 'Manual do aluno, seção Matrícula',
  },
  {
    id: 'pagamento',
    tab: 'Pagamento',
    question: 'Minha mensalidade de março já foi paga?',
    steps: [
      { title: 'Entende o pedido', detail: 'Consulta de pagamento' },
      { title: 'Consulta o sistema (MCP)', detail: 'Lê a mensalidade, sem poder alterar nada' },
      { title: 'Confere a resposta', detail: 'Valor e data iguais aos do sistema' },
    ],
    answer: 'Sim. Os R$ 320,00 de março foram confirmados no dia 5.',
    source: 'Sistema financeiro',
  },
  {
    id: 'atendente',
    tab: 'Atendente',
    question: 'Prefiro falar com uma pessoa.',
    steps: [
      { title: 'Entende o pedido', detail: 'Quer atendimento humano' },
      { title: 'Resume a conversa', detail: 'Junta o assunto e o que já foi informado' },
      { title: 'Transfere para a equipe', detail: 'O atendente recebe o resumo pronto' },
    ],
    answer: 'Claro. Passei sua conversa para a equipe, você não precisa repetir nada.',
  },
];

export type Project = {
  id: string;
  /** Sem imagem do sistema, o projeto aparece só com texto. */
  shot?: ShotName;
  title: string;
  company?: string;
  start: string;
  end?: string;
  text: string;
  stack: string[];
};

// Do mais antigo ao mais recente.
export const projects: Project[] = [
  {
    id: 'sgcon',
    title: 'SGCON',
    company: 'Estácio',
    start: '2017',
    end: '2020',
    text: 'Sistema em .NET MVC. Fiz o protótipo das telas e implementei a interface com foco em UX/UI, junto com a equipe.',
    stack: ['.NET MVC', 'Prototipagem', 'UX/UI'],
  },
  {
    id: 'easycomm',
    shot: 'easycomm',
    title: 'Easycomm',
    start: '2021',
    end: '2023',
    text: 'Front-end de um e-commerce, integrado ao back-end por REST. Publiquei um pacote npm próprio para o menu lateral.',
    stack: ['React', 'TypeScript', 'React Hook Form', 'Yup', 'REST', 'npm'],
  },
  {
    id: 'ead',
    shot: 'ead',
    title: 'Plataforma de ensino (EAD)',
    company: 'Inteleduc',
    start: '2022',
    end: '2025',
    text: 'Desenvolvimento full stack, do design system às integrações: pagamentos, login, vídeos na nuvem, transcrição de áudio e recursos de IA. Também fiz o site institucional em Next.js.',
    stack: [
      'C#',
      'ASP.NET Core',
      'Blazor',
      'Entity Framework Core',
      'SQL Server',
      'PostgreSQL',
      'Hangfire',
      'Azure',
      'Stripe',
      'Asaas',
      'Keycloak',
      'OpenAI API',
      'Next.js',
      'Design system',
      'xUnit',
    ],
  },
  {
    id: 'whatfy',
    shot: 'whatfy',
    title: 'Whatfy',
    start: '2024',
    end: '2025',
    text: 'Leitura de mensagens e conversas do WhatsApp em tempo real, com integração à OpenAI. Fiz o front-end e todo o back-end.',
    stack: ['React', 'TypeScript', 'NestJS', 'WebSocket', 'REST', 'WhatsApp', 'OpenAI API'],
  },
  {
    id: 'pdv',
    shot: 'pdv',
    title: 'PDV Up e Moda Up',
    company: 'Alterdata Software',
    start: '2025',
    end: '2026',
    text: 'Frente de caixa e gestão para o varejo. Atuei principalmente no front-end em Angular: busca de produtos pelo código, estado dos componentes com RxJS, correção de bugs e melhorias de usabilidade e responsividade.',
    stack: ['Angular', 'TypeScript', 'RxJS', 'C#', '.NET', 'SQL Server', 'Scrum'],
  },
  {
    id: 'clipstudio',
    shot: 'clipstudio',
    title: 'ClipStudio',
    company: 'Inteleduc',
    start: '2026',
    text: 'Geração de vídeos e imagens para marketing. Um agente de IA descreve a peça em JSON; o sistema valida, renderiza e salva o arquivo na nuvem, com fila de processamento e acompanhamento de cada etapa.',
    stack: ['TypeScript', 'Fastify', 'MongoDB', 'Remotion', 'Agentes de IA', 'Azure', 'Keycloak'],
  },
  {
    id: 'agentes',
    shot: 'agentes',
    title: 'Agentes de IA para WhatsApp',
    company: 'Inteleduc',
    start: '2026',
    text: 'Agentes que conversam com clientes em atendimento, suporte e prospecção. Criei a plataforma do zero: editor visual de fluxos, servidor MCP com os dados do negócio, validador de conversas e áreas de trabalho independentes.',
    stack: [
      'Node.js',
      'TypeScript',
      'NestJS',
      'Fastify',
      'React',
      'MongoDB',
      'OpenAI API',
      'Agentes de IA',
      'MCP',
      'WhatsApp',
      'Keycloak',
      'SSE',
      'Playwright',
    ],
  },
];

export const studies = [
  {
    name: 'kafkabank',
    href: 'https://github.com/eduardo14rj/kafkabank',
    text: 'Transferências bancárias simuladas com Apache Kafka: descarte de mensagens duplicadas, novas tentativas em caso de falha e painel ao vivo.',
    stack: ['TypeScript', 'Node.js', 'Apache Kafka', 'Fastify', 'React', 'SSE', 'SQLite'],
  },
  {
    name: 'garimpo-livre',
    href: 'https://github.com/eduardo14rj/garimpo-livre',
    text: 'Aplicativo desktop que busca produtos no Mercado Livre e ordena as ofertas por custo-benefício.',
    stack: ['Rust', 'Tauri', 'TypeScript', 'SQLite'],
  },
];

export const technologies = [
  {
    area: 'Front-end',
    items: ['React', 'Next.js', 'Angular', 'TypeScript', 'RxJS', 'Blazor', 'React Native (Expo)', 'Tailwind', 'Sass', 'Figma', 'Design system'],
  },
  {
    area: 'Back-end',
    items: ['Node.js', 'NestJS', 'Fastify', 'Express', 'C#', 'ASP.NET Core', 'Entity Framework Core', 'Hangfire', 'Apache Kafka', 'Rust'],
  },
  {
    area: 'Inteligência artificial',
    items: ['Agentes de IA', 'MCP', 'RAG', 'Tool calling', 'OpenAI API', 'OpenAI Codex', 'Claude'],
  },
  { area: 'Dados', items: ['SQL Server', 'PostgreSQL', 'MongoDB', 'SQLite', 'Firebase'] },
  {
    area: 'Integrações e nuvem',
    items: ['Azure', 'WhatsApp', 'Stripe', 'Asaas', 'REST', 'WebSocket', 'SSE', 'Webhooks'],
  },
  {
    area: 'Segurança e qualidade',
    items: ['Keycloak', 'OAuth2/OIDC', 'Playwright', 'xUnit', 'Git', 'GitHub Actions', 'Scrum'],
  },
];

// Nome da tecnologia -> símbolo em assets/tech.svg. Conceitos (RAG, SSE...) não têm logo.
export const techIcons: Record<string, string> = {
  'Node.js': 'node',
  TypeScript: 'typescript',
  NestJS: 'nest',
  Fastify: 'fastify',
  Express: 'express',
  'C#': 'csharp',
  React: 'react',
  'Next.js': 'next',
  Angular: 'angular',
  RxJS: 'rxjs',
  Blazor: 'blazor',
  'React Native (Expo)': 'expo',
  Tailwind: 'tailwind',
  Sass: 'sass',
  Figma: 'figma',
  'SQL Server': 'sqlserver',
  PostgreSQL: 'postgres',
  MongoDB: 'mongodb',
  Firebase: 'firebase',
  SQLite: 'sqlite',
  WhatsApp: 'whatsapp',
  Stripe: 'stripe',
  Azure: 'azure',
  Keycloak: 'keycloak',
  Playwright: 'playwright',
  Git: 'git',
  'GitHub Actions': 'actions',
  'OpenAI API': 'openai',
  'OpenAI Codex': 'openai',
  Claude: 'claude',
  'Apache Kafka': 'kafka',
  Rust: 'rust',
  Tauri: 'tauri',
};

export const method = [
  { title: 'Especificar', text: 'Regras, casos e limites escritos e combinados antes de começar.' },
  { title: 'Implementar', text: 'O OpenAI Codex apoia a parte técnica, seguindo a especificação.' },
  { title: 'Revisar', text: 'Leitura crítica do resultado, com o Claude no apoio à análise.' },
  { title: 'Testar', text: 'Testes automatizados nos fluxos que não podem falhar.' },
];
