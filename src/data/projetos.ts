export type Categoria =
  "E-commerce" | "Institucional" | "SaaS / Plataforma" | "Aplicativo Web";

export type TipoMockup = "tablet" | "phone" | "desktop" | "laptop";

export interface Imagem {
  src: string;
  largura: number;
  altura: number;
}

export interface Projeto {
  id: string;
  title: string;
  subtitle: string;
  category: Categoria;
  description: string;
  /** Print da versão desktop, exibido dentro da moldura de notebook/monitor. */
  imagem: Imagem;
  /**
   * Print da versão mobile. Opcional: o NalineLotus não tem — o arquivo
   * naline_cel.png nunca existiu na origem (retornava 404). Quando ausente,
   * a moldura de celular cai para o print desktop.
   */
  imagemMobile?: Imagem;
  directLink: string;
  /** Sistema de uso restrito: o card leva ao formulário de contato, sem link externo. */
  privado?: boolean;
  /** Mostra o selo "Em desenvolvimento" no card e no carrossel do topo. */
  emDesenvolvimento?: boolean;
  features: string[];
  tools: string[];
  mockupType: TipoMockup;
}

export const projetos: Projeto[] = [
  {
    id: "central-da-estetica",
    title: "Central da Estética",
    subtitle: "Presença digital completa para clínica",
    category: "Institucional",
    description:
      "Toda a estrutura digital de uma clínica em São Paulo: site, blog, painel de gestão e Instagram.",
    imagem: { src: "/portfolio/central.webp", largura: 1280, altura: 1200 },
    imagemMobile: {
      src: "/portfolio/central_cel.webp",
      largura: 365,
      altura: 1310,
    },
    directLink: "https://www.centraldaestetica.com.br/",
    features: [
      "Site com agendamento pelo WhatsApp e ofertas do mês",
      "Blog, Instagram e painel de gestão integrados à operação",
    ],
    tools: ["Site", "Blog e SEO", "Instagram"],
    mockupType: "laptop",
  },
  {
    id: "aquagenda",
    title: "Aquagenda",
    subtitle: "Sistema para quem dá aula",
    category: "SaaS / Plataforma",
    description:
      "Agenda, vagas, lembretes, cobrança e site num lugar só, para professores de natação, personal trainers, estúdios e academias.",
    imagem: { src: "/portfolio/aquagenda.webp", largura: 1280, altura: 1600 },
    imagemMobile: {
      src: "/portfolio/aquagenda_cel.webp",
      largura: 365,
      altura: 1310,
    },
    directLink: "https://aquagenda.plataformaeducar.net/",
    features: [
      "O aluno marca a aula sozinho, pelo celular",
      "Cobrança por Pix, cartão ou boleto",
    ],
    tools: ["Agenda", "Cobrança", "Site do professor"],
    mockupType: "desktop",
  },
  {
    id: "natacao-criativa-treinos",
    title: "Natação Criativa Treinos",
    subtitle: "Aplicativo publicado na Play Store",
    category: "Aplicativo Web",
    description:
      "Aplicativo que entrega um treino de natação novo por dia, no nível de cada aluno, em piscina ou águas abertas.",
    imagem: { src: "/portfolio/treinos.webp", largura: 1280, altura: 1000 },
    imagemMobile: {
      src: "/portfolio/treinos_cel.webp",
      largura: 365,
      altura: 790,
    },
    directLink:
      "https://play.google.com/store/apps/details?id=com.natacaocriativa.treinos",
    features: [
      "Publicado na Google Play",
      "Plano de treino montado por semana",
    ],
    tools: ["App Android", "Google Play"],
    mockupType: "phone",
  },
  {
    id: "creathub",
    title: "CreatHub",
    subtitle: "Editor de vídeo com IA",
    category: "SaaS / Plataforma",
    description:
      "Estúdio de edição para Reels, TikTok e Shorts: a IA divide a fala em cenas, coloca imagens de apoio e gera as legendas.",
    imagem: { src: "/portfolio/creathub.webp", largura: 1280, altura: 800 },
    imagemMobile: {
      src: "/portfolio/creathub_cel.webp",
      largura: 365,
      altura: 790,
    },
    directLink: "https://creathub.curtatche.com.br/",
    features: [
      "Cortes em cenas e imagens de apoio com IA",
      "Legendas dinâmicas e exportação em 9:16",
    ],
    tools: ["Vídeo", "IA", "Legendas"],
    mockupType: "desktop",
  },
  {
    id: "natacao-criativa",
    title: "Natação Criativa",
    subtitle: "Site de cursos, loja e conteúdo",
    category: "Institucional",
    description:
      "Site de uma marca de formação em natação, com cursos, loja, certificados, blog e área de treinos.",
    imagem: { src: "/portfolio/natacao.webp", largura: 1280, altura: 1300 },
    imagemMobile: {
      src: "/portfolio/natacao_cel.webp",
      largura: 365,
      altura: 1029,
    },
    directLink: "https://site-natacao-criativa.vercel.app/",
    emDesenvolvimento: true,
    features: ["Inscrição em cursos e loja virtual", "Certificados e blog"],
    tools: ["Site", "Loja", "Blog"],
    mockupType: "laptop",
  },
  {
    id: "gestao-advogados",
    title: "LexGestão",
    subtitle: "Sistema de gestão para advogados",
    category: "SaaS / Plataforma",
    description:
      "Sistema para escritórios de advocacia controlarem prazos, publicações e pastas num lugar só.",
    imagem: { src: "/portfolio/advogados.webp", largura: 1280, altura: 900 },
    imagemMobile: {
      src: "/portfolio/advogados_cel.webp",
      largura: 365,
      altura: 790,
    },
    directLink: "#contato",
    privado: true,
    emDesenvolvimento: true,
    features: [
      "Controle de prazos, publicações e pastas",
      "Acesso individual e registro conforme a LGPD",
    ],
    tools: ["Prazos", "Publicações", "LGPD"],
    mockupType: "desktop",
  },
  {
    id: "fecha-bene",
    title: "FechaBene",
    subtitle: "E-commerce de Alta-Costura",
    category: "E-commerce",
    description:
      "E-commerce fashion premium com design de altíssimo impacto visual, checkout acelerado em tela única e interface de compras de fluxo otimizado.",
    imagem: { src: "/portfolio/fechabene.webp", largura: 1280, altura: 3313 },
    imagemMobile: {
      src: "/portfolio/fechabene_cel.webp",
      largura: 365,
      altura: 4829,
    },
    directLink: "https://fechabene.com.br/",
    features: [
      "Navegação de coleções ultra-fluida",
      "Minicart e checkout em uma única tela",
      "Filtros inteligentes por categoria e cor",
      "Visualizadores de detalhes de alta resolução",
    ],
    tools: ["React", "Tailwind CSS", "Motion/react", "Vite"],
    mockupType: "tablet",
  },
  {
    id: "bolao-2026",
    title: "BolãoCopa2026",
    subtitle: "Aplicativo de Palpites da Copa",
    category: "Aplicativo Web",
    description:
      "Plataforma interativa para palpites de futebol da Copa do Mundo de 2026, com criação de ligas privadas, ranking dinâmico em tempo real e atualizações de placar instantâneas.",
    imagem: { src: "/portfolio/bolao2026.webp", largura: 1280, altura: 1366 },
    imagemMobile: {
      src: "/portfolio/bolao2026_cel.webp",
      largura: 365,
      altura: 2897,
    },
    directLink: "https://bolao-2026-v8.vercel.app/",
    features: [
      "Criação de ligas personalizadas para amigos",
      "Cálculo automático de classificação e pontos",
      "Atualizações ao vivo dos gols das partidas",
      "Layout responsivo projetado para mobile-first",
    ],
    tools: ["React", "Tailwind CSS", "Motion/react", "Rest API"],
    mockupType: "phone",
  },
  {
    id: "podcast-nu-blush",
    title: "Podcast Café com internet",
    subtitle: "Plataforma de Gestão de Podcasts",
    category: "SaaS / Plataforma",
    description:
      "Painel robusto e elegante de gerenciamento, distribuição de episódios e análises estatísticas integradas para criadores de conteúdo e redes digitais.",
    imagem: { src: "/portfolio/podcast.webp", largura: 1280, altura: 5046 },
    imagemMobile: {
      src: "/portfolio/podcast_cel.webp",
      largura: 365,
      altura: 9928,
    },
    directLink: "https://podcast-nu-blush.vercel.app/",
    features: [
      "Painel de controle com acompanhamento de plays",
      "Agendamento de lançamentos globais de áudio",
      "Waveform animada síncrona com reprodução",
      "Seção rica de analytics de engajamento",
    ],
    tools: ["React", "Tailwind CSS", "Recharts", "Lucide Icons"],
    mockupType: "desktop",
  },
  {
    id: "studio-essenza",
    title: "StudioEssenza",
    subtitle: "Site Institucional com Vídeo",
    category: "Institucional",
    description:
      "Web showcase corporativo de alto padrão que integra player de fundo em vídeo fluido, estudos de caso dinâmicos e sessões de fotos de alta fidelidade.",
    imagem: { src: "/portfolio/studio.webp", largura: 1280, altura: 4569 },
    imagemMobile: {
      src: "/portfolio/studio_cel.webp",
      largura: 365,
      altura: 6787,
    },
    directLink: "https://studioessenzaprime.com.br/",
    features: [
      "Integração de vídeos imersivos de fundo",
      "Portfólio com filtro dinâmico de projetos",
      "Galeria avançada com transição fluida",
      "Formulário boutique para captação estratégica",
    ],
    tools: ["React", "Tailwind CSS", "Framer Motion", "Video API"],
    mockupType: "laptop",
  },
  {
    id: "nalini-lotus",
    title: "NalineLotus",
    subtitle: "Site Institucional Básico",
    category: "Institucional",
    description:
      "Showcase web essencial focado em velocidade extrema e carregamento leve, apresentando uma estrutura limpa, informativa e perfeitamente equilibrada.",
    imagem: { src: "/portfolio/naline.webp", largura: 1280, altura: 7440 },
    directLink: "https://nalinilotus.lovable.app/",
    features: [
      "Design minimalista com alta velocidade",
      "Otimização impecável para buscadores (SEO)",
      "Seções de contato e conversão bem integradas",
      "Visualização responsiva excelente em smartphones",
    ],
    tools: ["React", "Motion/react", "Tailwind CSS", "SEO Meta"],
    mockupType: "phone",
  },
];

export const categorias: Categoria[] = [
  "E-commerce",
  "Institucional",
  "SaaS / Plataforma",
  "Aplicativo Web",
];
