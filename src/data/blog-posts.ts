export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  image: string;
  readTime: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    slug: "melhores-bonus-casino-portugal-2026",
    title: "Os Melhores Bónus de Casino Online em Portugal em 2026",
    excerpt: "Descubra os bónus mais generosos disponíveis nos casinos online licenciados em Portugal. Comparamos ofertas, requisitos de aposta e muito mais.",
    content: `<h2>Introdução aos Bónus de Casino em 2026</h2>
<p>O mercado de casinos online em Portugal continua a crescer em 2026, com operadores a competir para oferecer os bónus mais atrativos. Neste guia, analisamos as melhores ofertas disponíveis para jogadores portugueses.</p>

<h2>Tipos de Bónus Disponíveis</h2>
<p>Os casinos online oferecem vários tipos de bónus: bónus de boas-vindas (match bonus), rodadas grátis, bónus sem depósito e programas de cashback. Cada tipo tem as suas vantagens e requisitos específicos.</p>

<h3>Bónus de Boas-Vindas</h3>
<p>O bónus de boas-vindas é a oferta mais comum e geralmente a mais generosa. Casinos como o Casina oferecem até 300% de match bonus, enquanto outros como o Corgibet oferecem até €2.500 no primeiro depósito.</p>

<h3>Rodadas Grátis</h3>
<p>As rodadas grátis permitem experimentar slots sem arriscar o seu dinheiro. A maioria dos casinos oferece entre 150 a 300 rodadas grátis como parte do pacote de boas-vindas.</p>

<h2>Dicas para Maximizar os Bónus</h2>
<p>Leia sempre os termos e condições, verifique os requisitos de aposta (wagering), e escolha jogos que contribuam 100% para os requisitos de aposta.</p>`,
    author: "Equipa JogarCasinoOnline",
    date: "2026-03-15",
    category: "Guias",
    image: "/images/blog/bonus-guide.jpg",
    readTime: "5 min",
  },
  {
    id: "2",
    slug: "como-usar-multibanco-mbway-casinos",
    title: "Como Usar Multibanco e MB Way nos Casinos Online",
    excerpt: "Guia completo sobre como depositar e levantar usando os métodos de pagamento mais populares em Portugal: Multibanco e MB Way.",
    content: `<h2>Pagamentos nos Casinos Online em Portugal</h2>
<p>Os jogadores portugueses preferem métodos de pagamento locais como o Multibanco e o MB Way. Felizmente, a maioria dos melhores casinos online já aceita estes métodos.</p>

<h2>Como Depositar com MB Way</h2>
<p>O MB Way é o método mais rápido para depósitos em casinos online. Basta selecionar MB Way como método de pagamento, introduzir o seu número de telemóvel e confirmar na app MB Way. Os depósitos são instantâneos.</p>

<h2>Como Depositar com Multibanco</h2>
<p>Para depositar com Multibanco, selecione esta opção no casino e receberá uma referência de pagamento. Pode pagar numa caixa Multibanco ou através do homebanking. O depósito é processado em minutos.</p>

<h2>Levantamentos</h2>
<p>Os levantamentos via MB Way são processados em 24-48 horas. Para transferências bancárias, o prazo é de 1-3 dias úteis. Verifique sempre os limites de levantamento do casino antes de jogar.</p>`,
    author: "Equipa JogarCasinoOnline",
    date: "2026-03-10",
    category: "Guias",
    image: "/images/blog/payment-methods.jpg",
    readTime: "4 min",
  },
  {
    id: "3",
    slug: "jogo-responsavel-portugal",
    title: "Jogo Responsável: Como Jogar de Forma Segura em Portugal",
    excerpt: "Dicas essenciais para manter o jogo online como uma forma de entretenimento saudável. Conheça as ferramentas e recursos disponíveis.",
    content: `<h2>A Importância do Jogo Responsável</h2>
<p>O jogo online deve ser sempre uma forma de entretenimento, nunca uma fonte de rendimento. É fundamental estabelecer limites e respeitar o seu orçamento.</p>

<h2>Ferramentas de Proteção</h2>
<p>Os casinos licenciados oferecem várias ferramentas de proteção: limites de depósito, limites de perda, limites de sessão, períodos de pausa e autoexclusão. Use estas ferramentas para manter o controlo.</p>

<h2>Sinais de Alerta</h2>
<p>Esteja atento a sinais como jogar com dinheiro que não pode perder, perseguir perdas, mentir sobre o jogo, ou negligenciar responsabilidades. Se reconhecer estes sinais, procure ajuda.</p>

<h2>Recursos de Ajuda em Portugal</h2>
<p>Em Portugal, pode contactar a Linha de Apoio ao Jogador (1413), o SICAD, ou organizações internacionais como a GamCare e BeGambleAware para obter apoio profissional e confidencial.</p>`,
    author: "Equipa JogarCasinoOnline",
    date: "2026-03-05",
    category: "Jogo Responsável",
    image: "/images/blog/responsible-gaming.jpg",
    readTime: "6 min",
  },
];
