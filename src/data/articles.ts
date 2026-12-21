export interface ArticleSection {
  heading?: string;
  paragraphs: string[];
  image?: string;
  imageAlt?: string;
}

export interface Article {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  coverImage: string;
  sections: ArticleSection[];
}

export const ARTICLES: Article[] = [
  {
    slug: 'drinks-de-verao',
    category: 'Drinks e receitas',
    title: 'Criatividade, frescor e sabor para seus drinks de verão',
    excerpt:
      'O verão é a estação ideal para experimentar novos sabores, misturas ousadas e apresentações criativas nos drinks. Com o calor intenso...',
    date: '15/01/2026',
    coverImage:
      'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1200&q=80',
    sections: [
      {
        paragraphs: [
          'O verão é a estação ideal para experimentar novos sabores, misturas refrescantes e apresentações criativas. Com o calor intenso, bebidas mais leves, aromáticas e servidas bem geladas se tornam protagonistas de qualquer encontro.',
          'Combinar destilados de qualidade como gin ou vodka com frutas frescas, ervas aromáticas e tônicas bem gaseificadas transforma ingredientes simples em coquetéis dignos de bar profissional.',
        ],
      },
      {
        heading: 'Frutas Cítricas e Botânicos: A Dupla do Frescor',
        paragraphs: [
          'Limão siciliano, laranja-bahia, grapefruit e maracujá trazem acidez natural que equilibra o dulçor de xaropes e espumantes. Quando combinados com ramos de alecrim, hortelã ou manjericão, liberam óleos essenciais que elevam o aroma já no primeiro gole.',
          'Uma dica clássica de bartender é dar uma leve palmada nas folhas de hortelã antes de colocá-las na taça — assim o aroma se solta sem amargar o drink.',
        ],
        image:
          'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?auto=format&fit=crop&w=1000&q=80',
        imageAlt: 'Drinks refrescantes de verão com frutas cítricas e gelo',
      },
      {
        heading: 'Temperatura e Apresentação Fazem Toda a Diferença',
        paragraphs: [
          'Antes de montar seu coquetel, resfrie a taça com bastante gelo por alguns segundos e descarte a água acumulada. Use água tônica ou espumante sempre bem gelados para preservar as borbulhas por muito mais tempo.',
          'Quer preparar drinks incríveis em casa? Explore nosso catálogo completo de gins, vodkas, espumantes, tônicas e gelo filtrado entregues gelando na sua porta.',
        ],
      },
    ],
  },
  {
    slug: 'como-ler-rotulo-de-vinho',
    category: 'Dicas e curiosidades',
    title: 'Como Ler Rótulo de Vinho',
    excerpt:
      'Agora nunca foi tão fácil escolher o vinho perfeito e não ficar na dúvida do que cada informação do rótulo significa. Veja o que...',
    date: '22/01/2026',
    coverImage:
      'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1200&q=80',
    sections: [
      {
        paragraphs: [
          'Escolher um bom vinho fica muito mais simples quando você entende o que cada informação no rótulo representa. Longe de ser um mistério, o rótulo é o verdadeiro mapa de sabores da garrafa.',
          'Em poucos segundos, você consegue identificar se o vinho será mais encorpado ou leve, frutado ou amadeirado, jovem ou preparado para guarda.',
        ],
      },
      {
        heading: 'Uva, Região e Safra: Os Três Pilares',
        paragraphs: [
          'Vinhos do Novo Mundo (como Chile, Argentina e Brasil) costumam destacar o nome da uva — como Malbec, Cabernet Sauvignon ou Chardonnay — facilitando prever o estilo da bebida. Já vinhos europeus tradicionais destacam a região de origem (Terroir).',
          'A safra indica o ano em que as uvas foram colhidas. Vinhos brancos, rosés e tintos leves costumam brilhar mais jovens, enquanto tintos estruturados com passagem por carvalho ganham complexidade com alguns anos de guarda.',
        ],
        image:
          'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?auto=format&fit=crop&w=1000&q=80',
        imageAlt: 'Garrafas de vinho selecionadas em adega',
      },
      {
        heading: 'Teor Alcoólico e Classificação "Reserva"',
        paragraphs: [
          'O teor alcoólico também dá pistas valiosas: vinhos abaixo de 12,5% tendem a ser mais leves e frescos; acima de 13,5%, geralmente entregam mais corpo e frutas maduras.',
          'Já termos como "Reserva" e "Gran Reserva" indicam uvas selecionadas e, na maioria das regiões, estágio prolongado em barricas de carvalho — perfeitos para harmonizar com carnes e massas intensas.',
        ],
      },
    ],
  },
  {
    slug: 'gelo-nao-e-para-fazer-volume',
    category: 'Drinks e receitas',
    title: 'Gelo Não É Para Fazer Volume',
    excerpt:
      'Você sabia que o gelo não é apenas um "acessório" do coquetel? Muito além de resfriar a bebida, o gelo desempenha um papel...',
    date: '30/01/2026',
    coverImage:
      'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=1200&q=80',
    sections: [
      {
        paragraphs: [
          'Você sabia que o gelo não é apenas um "acessório" do coquetel? Muito além de resfriar a bebida, o gelo desempenha um papel essencial na qualidade do drink. Ele é o verdadeiro protagonista, responsável por garantir o sabor perfeito, a temperatura ideal e uma diluição controlada.',
        ],
      },
      {
        heading: 'O Papel do Gelo no Sabor e Equilíbrio da Bebida',
        paragraphs: [
          'O gelo tem um impacto direto no equilíbrio do sabor. Ele resfria a bebida e suaviza notas mais intensas, permitindo que os ingredientes se misturem de forma harmoniosa.',
          'Em um Negroni ou Whisky Sour, por exemplo, a diluição correta do gelo arredonda o teor alcoólico e realça os aromas botânicos e cítricos sem deixar a bebida aguada.',
        ],
        image:
          'https://images.unsplash.com/photo-1527281400683-1aae777175f8?auto=format&fit=crop&w=1000&q=80',
        imageAlt: 'Drink servido com gelo cristalino e casca cítrica',
      },
      {
        heading: 'Qualidade do Gelo: A Diferença no Sabor',
        paragraphs: [
          'Gelo claro, feito com água duplamente filtrada, derrete mais devagar e preserva a pureza do drink. Já o gelo feito com água comum pode transferir sabores indesejados e derreter rápido demais.',
          'Cubos grandes e densos mantêm a bebida gelada por muito mais tempo — e encher o copo com bastante gelo na verdade faz ele derreter MENOS, mantendo a temperatura baixa e constante!',
        ],
      },
      {
        heading: 'Gelo Não É Para Fazer Volume',
        paragraphs: [
          'A ideia de que colocar bastante gelo serve apenas para "encher o copo" é um mito. Quando há pouco gelo em um Gin Tônica ou whisky, as poucas pedras derretem rapidamente e aguam a bebida. Com o copo cheio de gelo filtrado, a temperatura estabiliza rápido e o sabor permanece intenso do início ao fim.',
        ],
      },
    ],
  },
  {
    slug: 'tipos-de-uvas-viniferas',
    category: 'Harmonizações',
    title: 'Tipos de Uvas Viníferas',
    excerpt:
      'Cabernet Sauvignon: uma uva de fácil adaptação em seu terroir, possui a casca mais espessa deixando os taninos mais intensos e...',
    date: '05/02/2026',
    coverImage:
      'https://images.unsplash.com/photo-1592483648228-b35146a4330c?auto=format&fit=crop&w=1200&q=80',
    sections: [
      {
        paragraphs: [
          'Conhecer as principais uvas viníferas é o segredo para acertar na escolha do vinho em qualquer ocasião — desde um jantar especial até um churrasco descontraído de domingo.',
          'Cada casta possui características próprias de casca, acidez, aroma e tanino que moldam a personalidade da bebida na taça.',
        ],
      },
      {
        heading: 'Tintas Clássicas: Cabernet Sauvignon, Malbec e Merlot',
        paragraphs: [
          'A Cabernet Sauvignon possui casca espessa, o que entrega cor intensa, taninos marcantes e notas de cassis, pimenta-preta e carvalho. É imbatível com cortes bovinos grelhados.',
          'A Malbec — estrela da Argentina — oferece frutas negras maduras, toque floral de violeta e taninos aveludados. Já a Merlot é macia, equilibrada e muito versátil à mesa.',
        ],
      },
      {
        heading: 'Brancas e Espumantes: Chardonnay e Moscato',
        paragraphs: [
          'A Chardonnay é a rainha das uvas brancas, gerando desde vinhos frescos e minerais até exemplares cremosos com passagem em madeira — além de ser base dos melhores espumantes Brut.',
          'Já a Moscato encanta pelo aroma intenso de pêssego e flores brancas, sendo perfeita para espumantes Moscatel leves, adocicados e refrescantes.',
        ],
      },
    ],
  },
];
