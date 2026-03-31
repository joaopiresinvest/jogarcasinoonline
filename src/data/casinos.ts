export interface Casino {
  id: string;
  name: string;
  slug: string;
  logo: string;
  rating: number;
  votes: number;
  bonus: {
    welcome: string;
    description: string;
    freeSpins: string;
    minDeposit: string;
    wagering: string;
    code?: string;
  };
  features: string[];
  paymentMethods: string[];
  gameProviders: string[];
  pros: string[];
  cons: string[];
  affiliateLink: string;
  rank: number;
  isNew: boolean;
  reviewSlug: string;
}

export const casinos: Casino[] = [
  {
    id: "casina",
    name: "Casina",
    slug: "casina",
    logo: "/images/casinos/casina.webp",
    rating: 98,
    votes: 4251,
    bonus: {
      welcome: "300% até €2.000",
      description: "300% de bónus no primeiro depósito até €2.000 mais 300 rodadas grátis distribuídas nos primeiros 3 depósitos.",
      freeSpins: "300 Rodadas Grátis",
      minDeposit: "€20",
      wagering: "35x",
      code: undefined,
    },
    features: ["Casino ao Vivo 24/7", "Bónus de Recarga ao Fim de Semana", "Levantamentos Rápidos", "Suporte em Português"],
    paymentMethods: ["Multibanco", "MB Way", "Visa", "Mastercard", "Skrill", "Neteller", "Criptomoedas"],
    gameProviders: ["Pragmatic Play", "Evolution Gaming", "NetEnt", "Play'n GO", "BGaming"],
    pros: ["Bónus de boas-vindas generoso (300%)", "300 rodadas grátis", "Suporte em português 24/7", "Múltiplos métodos de pagamento PT"],
    cons: ["Requisito de aposta 35x", "Rodadas grátis expiram em 24h"],
    affiliateLink: "https://link.rdtly.com/CASINA",
    rank: 1,
    isNew: false,
    reviewSlug: "casina-review",
  },
  {
    id: "spinania",
    name: "Spinania",
    slug: "spinania",
    logo: "/images/casinos/spinania.png",
    rating: 96,
    votes: 3872,
    bonus: {
      welcome: "100% até €1.500",
      description: "Pacote de boas-vindas até €1.500 + 250 rodadas grátis dividido em 3 depósitos. Primeiro depósito: 100% até €500 + 150 FS.",
      freeSpins: "250 Rodadas Grátis",
      minDeposit: "€20",
      wagering: "35x",
      code: undefined,
    },
    features: ["Interface Simples", "Mobile-Friendly", "Cashback Semanal até 25%", "Torneios Semanais"],
    paymentMethods: ["Multibanco", "MB Way", "Visa", "Mastercard", "Skrill", "Neteller", "Criptomoedas"],
    gameProviders: ["Pragmatic Play", "Evolution Gaming", "Play'n GO", "NetEnt", "BGaming", "Hacksaw Gaming"],
    pros: ["250 rodadas grátis no pacote", "Cashback semanal até 25%", "Interface intuitiva", "Depósito mínimo €20"],
    cons: ["Bónus válido por 7 dias", "Requisito de aposta 35x"],
    affiliateLink: "https://link.rdtly.com/SPINANIAPT",
    rank: 2,
    isNew: false,
    reviewSlug: "spinania-review",
  },
  {
    id: "goldzino",
    name: "Goldzino",
    slug: "goldzino",
    logo: "/images/casinos/goldzino.png",
    rating: 95,
    votes: 3654,
    bonus: {
      welcome: "100% até €1.500",
      description: "Bónus de boas-vindas até €1.500 + 250 rodadas grátis. 1º depósito: 100% até €500 + 150 FS. 2º depósito: 55% até €500 + 100 FS. 3º depósito: 100% até €500.",
      freeSpins: "250 Rodadas Grátis",
      minDeposit: "€20",
      wagering: "35x",
      code: "BMGOLD",
    },
    features: ["6.000+ Jogos", "Roda da Fortuna Diária", "Programa VIP", "Missões Diárias"],
    paymentMethods: ["Multibanco", "MB Way", "Visa", "Mastercard", "Skrill", "Revolut", "Bitcoin", "Tether"],
    gameProviders: ["Pragmatic Play", "Evolution Gaming", "Play'n GO", "NetEnt", "BGaming", "Hacksaw Gaming"],
    pros: ["Mais de 6.000 jogos", "Código bónus BMGOLD para 50 FS extra", "Cashback semanal até 25%", "Roda da Fortuna com prémios garantidos"],
    cons: ["Limite de levantamento semanal €10.000", "Requisito de aposta 35x"],
    affiliateLink: "https://link.rdtly.com/oGOLDZINOPT",
    rank: 3,
    isNew: true,
    reviewSlug: "goldzino-review",
  },
  {
    id: "magneticslots",
    name: "MagneticSlots",
    slug: "magneticslots",
    logo: "/images/casinos/magneticslots.svg",
    rating: 94,
    votes: 3421,
    bonus: {
      welcome: "100% até €1.500",
      description: "Pacote de boas-vindas até €1.500 + 250 rodadas grátis. 1º depósito: €500 + 150 FS. 2º depósito: €500 + 100 FS. 3º depósito: €500.",
      freeSpins: "250 Rodadas Grátis",
      minDeposit: "€20",
      wagering: "35x",
      code: "MAGNET50",
    },
    features: ["50 FS Sem Depósito", "Cashback Semanal 25%", "Programa VIP", "Transações Seguras"],
    paymentMethods: ["Multibanco", "MB Way", "Visa", "Mastercard", "Skrill", "Neteller", "Criptomoedas"],
    gameProviders: ["Pragmatic Play", "Evolution Gaming", "NetEnt", "BGaming", "Play'n GO"],
    pros: ["50 rodadas grátis sem depósito (código MAGNET50)", "Cashback semanal até 25%", "Levantamentos rápidos", "Suporte 24/7"],
    cons: ["Bónus válido por 7 dias", "Requisito de aposta 35x"],
    affiliateLink: "https://rdtly.com/MAGNETICSLOTSPT",
    rank: 4,
    isNew: true,
    reviewSlug: "magneticslots-review",
  },
  {
    id: "spinwinera",
    name: "SpinWinera",
    slug: "spinwinera",
    logo: "/images/casinos/spinwinera.png",
    rating: 93,
    votes: 3198,
    bonus: {
      welcome: "100% até €1.500",
      description: "Bónus de boas-vindas até €1.500 + 250 rodadas grátis. 1º depósito: 100% até €500 + 150 FS. 2º depósito: 55% até €500 + 100 FS. 3º depósito: 100% até €500.",
      freeSpins: "250 Rodadas Grátis",
      minDeposit: "€10",
      wagering: "35x",
      code: undefined,
    },
    features: ["Depósito Mínimo €10", "MB Way & Multibanco", "Suporte 24/7", "Jogo Responsável"],
    paymentMethods: ["Multibanco", "MB Way", "Visa", "Mastercard", "Skrill", "Transferência SEPA", "Criptomoedas"],
    gameProviders: ["Evolution Gaming", "Playson", "BGaming", "Pragmatic Play"],
    pros: ["Depósito mínimo de apenas €10", "Aceita MB Way e Multibanco", "Suporte 24/7", "Ferramentas de jogo responsável"],
    cons: ["Limite de levantamento diário €1.000", "KYC obrigatório antes do primeiro levantamento"],
    affiliateLink: "https://link.rdtly.com/SPINWINERA-PT",
    rank: 5,
    isNew: true,
    reviewSlug: "spinwinera-review",
  },
  {
    id: "corgibet",
    name: "Corgibet",
    slug: "corgibet",
    logo: "/images/casinos/corgibet.svg",
    rating: 92,
    votes: 2987,
    bonus: {
      welcome: "100% até €2.500",
      description: "Bónus de 100% até €2.500 + 225 rodadas grátis (20 por dia durante 10 dias). Depósito mínimo de €20 para ativar.",
      freeSpins: "225 Rodadas Grátis",
      minDeposit: "€20",
      wagering: "35x",
      code: "10BLITZ1",
    },
    features: ["Apostas Desportivas", "Casino ao Vivo", "App Mobile", "Programa VIP 5 Níveis"],
    paymentMethods: ["Multibanco", "MB Way", "Visa", "Mastercard", "Skrill", "Neteller", "Criptomoedas"],
    gameProviders: ["NetEnt", "Microgaming", "Evolution Gaming", "Pragmatic Play", "Play'n GO"],
    pros: ["Bónus generoso até €2.500", "10 FS sem depósito (código 10BLITZ1)", "Apostas desportivas integradas", "Programa VIP com 5 níveis"],
    cons: ["Free spins distribuídos ao longo de 10 dias", "Requisito de aposta 35x para bónus, 40x para FS"],
    affiliateLink: "https://link.rdtly.com/CORGIBETPT",
    rank: 6,
    isNew: false,
    reviewSlug: "corgibet-review",
  },
];

export const paymentMethodIcons: Record<string, string> = {
  "Multibanco": "💳",
  "MB Way": "📱",
  "Visa": "💳",
  "Mastercard": "💳",
  "Skrill": "💰",
  "Neteller": "💰",
  "Revolut": "🔄",
  "Criptomoedas": "₿",
  "Bitcoin": "₿",
  "Tether": "₿",
  "Transferência SEPA": "🏦",
};

export const faqItems = [
  {
    question: "Os casinos online são legais em Portugal?",
    answer: "Sim, os casinos online são legais em Portugal desde que sejam licenciados pelo SRIJ (Serviço de Regulação e Inspeção de Jogos). Todos os casinos que recomendamos passam por uma análise rigorosa para garantir que operam de forma legal e segura."
  },
  {
    question: "Qual é o melhor bónus de casino online em Portugal?",
    answer: "Atualmente, o Casina oferece o bónus mais generoso com 300% até €2.000 + 300 rodadas grátis. No entanto, o melhor bónus depende das suas preferências pessoais - alguns jogadores preferem bónus com requisitos de aposta mais baixos."
  },
  {
    question: "Como posso depositar usando Multibanco ou MB Way?",
    answer: "A maioria dos casinos que recomendamos aceita Multibanco e MB Way. Basta selecionar o método de pagamento no casino, introduzir o montante desejado e seguir as instruções. Os depósitos via MB Way são geralmente instantâneos, enquanto o Multibanco pode demorar até 24 horas."
  },
  {
    question: "Quanto tempo demora a levantar os meus ganhos?",
    answer: "O tempo de levantamento varia conforme o método escolhido. MB Way e e-wallets como Skrill são os mais rápidos (até 24h). Transferências bancárias podem demorar 1-3 dias úteis. Criptomoedas são processadas em 15-30 minutos após aprovação."
  },
  {
    question: "O que são requisitos de aposta (wagering)?",
    answer: "Os requisitos de aposta indicam quantas vezes precisa de apostar o valor do bónus antes de poder levantar os ganhos. Por exemplo, um bónus de €100 com requisito 35x significa que precisa de apostar €3.500 antes de poder levantar."
  },
  {
    question: "Posso jogar no telemóvel?",
    answer: "Sim! Todos os casinos que recomendamos são totalmente otimizados para dispositivos móveis. A maioria funciona diretamente no navegador do telemóvel, e alguns oferecem aplicações dedicadas para iOS e Android."
  },
  {
    question: "Como escolhemos os melhores casinos?",
    answer: "A nossa equipa avalia cada casino com base em critérios rigorosos: licenciamento e segurança, variedade de jogos, qualidade dos bónus, métodos de pagamento (especialmente os preferidos em Portugal como Multibanco e MB Way), velocidade de levantamentos e qualidade do suporte ao cliente."
  },
  {
    question: "Existe algum bónus sem depósito disponível?",
    answer: "Sim! Alguns casinos oferecem bónus sem depósito. O MagneticSlots oferece 50 rodadas grátis com o código MAGNET50, e o Corgibet oferece 10 rodadas grátis com o código 10BLITZ1 - ambos sem necessidade de depósito."
  }
];
