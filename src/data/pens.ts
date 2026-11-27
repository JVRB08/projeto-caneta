export interface PenSpec {
  label: string;
  value: string;
}

export interface PenProduct {
  id: string;
  slug: string;
  name: string;
  series: string;
  caliber: string;
  image: string;
  images: string[];
  badge: string;
  colorName: string;
  colorHex: string;
  imgFilter: string;
  bgAtmosphere: string;
  status: string;
  description: string;
  specs: PenSpec[];
}

export const pens: PenProduct[] = [
  {
    id: "pen-01",
    slug: "studio-white-01",
    name: "ARTOOLS Studio White 0.1",
    series: "SÉRIE EDITORIAL // CERAKOTE",
    caliber: "0.1 MM",
    image: "/assets/images/pens/pen_studio_white.jpg",
    images: [
      "/assets/images/pens/pen_studio_white.jpg",
      "/assets/images/pens/pen_studio_white_2.jpg",
      "/assets/images/pens/pen_studio_white_3.jpg",
      "/assets/images/pens/pen_studio_white_4.jpg",
    ],
    badge: "BRANCO NEVE",
    colorName: "Cerakote White",
    colorHex: "#FFFFFF",
    imgFilter: "none",
    bgAtmosphere: "bg-[#F3F3F1]",
    status: "Lote Limitado",
    description:
      "Chassi cilíndrico minimalista em cerâmica Cerakote branco fosco de toque sedoso e clipe em cromo espelhado.",
    specs: [
      { label: "Ponta", value: "Carbeto Tungstênio" },
      { label: "Tolerância", value: "±0.002 mm" },
      { label: "Acabamento", value: "Branco Neve" },
    ],
  },
  {
    id: "pen-02",
    slug: "phantom-dlc-02",
    name: "ARTOOLS Phantom DLC 0.2",
    series: "SÉRIE STEALTH // PRETO ABSOLUTO",
    caliber: "0.2 MM",
    image: "/assets/images/pens/pen_stealth_black.jpg",
    images: [
      "/assets/images/pens/pen_stealth_black.jpg",
      "/assets/images/pens/pen_stealth_black_2.jpg",
      "/assets/images/pens/pen_stealth_black_3.jpg",
      "/assets/images/pens/pen_stealth_black_4.jpg",
    ],
    badge: "DLC BLACK",
    colorName: "Carbono DLC",
    colorHex: "#18181B",
    imgFilter: "none",
    bgAtmosphere: "bg-[#18181B]",
    status: "Pré-venda 2026",
    description:
      "Corpo facetado octogonal monolítico com revestimento Diamond-Like Carbon preto espacial e grip diamantado industrial.",
    specs: [
      { label: "Ponta", value: "Tungstênio DLC" },
      { label: "Corpo", value: "Octogonal 14.8g" },
      { label: "Acabamento", value: "Preto Fosco" },
    ],
  },
  {
    id: "pen-03",
    slug: "abyss-cobalt-015",
    name: "ARTOOLS Abyss Cobalt 0.15",
    series: "SÉRIE OCEÂNICA // ANODIZAÇÃO IÔNICA",
    caliber: "0.15 MM",
    image: "/assets/images/pens/pen_cobalt_blue.jpg",
    images: [
      "/assets/images/pens/pen_cobalt_blue.jpg",
      "/assets/images/pens/pen_cobalt_blue_2.jpg",
      "/assets/images/pens/pen_cobalt_blue_3.jpg",
      "/assets/images/pens/pen_cobalt_blue_4.jpg",
    ],
    badge: "AZUL COBALTO",
    colorName: "Cobalt Blue",
    colorHex: "#1D4ED8",
    imgFilter: "none",
    bgAtmosphere: "bg-[#E6ECF5]",
    status: "Lote Limitado",
    description:
      "Caneta esguia em alumínio suíço com anodização iônica azul cobalto profundo e anéis cromados polidos a mão.",
    specs: [
      { label: "Ponta", value: "Nanoesfera 0.15" },
      { label: "Secagem", value: "0.7s Atômica" },
      { label: "Acabamento", value: "Azul Cobalto" },
    ],
  },
  {
    id: "pen-04",
    slug: "raw-titanium-01",
    name: "ARTOOLS Raw Titanium 0.1",
    series: "SÉRIE BILLET // MACIÇO GRAU 5",
    caliber: "0.1 MM",
    image: "/assets/images/pens/pen_raw_titanium.jpg",
    images: [
      "/assets/images/pens/pen_raw_titanium.jpg",
      "/assets/images/pens/pen_raw_titanium_2.jpg",
      "/assets/images/pens/pen_raw_titanium_3.jpg",
      "/assets/images/pens/pen_raw_titanium_4.jpg",
    ],
    badge: "TITÂNIO GRAU 5",
    colorName: "Titanium Raw",
    colorHex: "#94A3B8",
    imgFilter: "none",
    bgAtmosphere: "bg-[#EAEAEA]",
    status: "Sob Encomenda",
    description:
      "Esculpida em barra maciça de liga aeroespacial Ti-6Al-4V com ranhuras longitudinais usinadas e acionamento bolt-action.",
    specs: [
      { label: "Esfera", value: "Rubí Sintético" },
      { label: "Resistência", value: "Até 400°C" },
      { label: "Acabamento", value: "Titânio Raw" },
    ],
  },
  {
    id: "pen-05",
    slug: "kinetic-crimson-03",
    name: "ARTOOLS Kinetic Crimson 0.3",
    series: "SÉRIE VELOCIDADE // CARMIM METÁLICO",
    caliber: "0.3 MM",
    image: "/assets/images/pens/pen_crimson_red.jpg",
    images: [
      "/assets/images/pens/pen_crimson_red.jpg",
      "/assets/images/pens/pen_crimson_red_2.jpg",
      "/assets/images/pens/pen_crimson_red_3.jpg",
      "/assets/images/pens/pen_crimson_red_4.jpg",
    ],
    badge: "CARMIM RACING",
    colorName: "Crimson Red",
    colorHex: "#B91C1C",
    imgFilter: "none",
    bgAtmosphere: "bg-[#F7EBEB]",
    status: "Aguardando Lote",
    description:
      "Perfil aerodinâmico afunilado em vermelho carmim metálico com grip microtexturizado em preto e ponta agulha de alta vazão.",
    specs: [
      { label: "Ponta", value: "Cerâmica Zircônia" },
      { label: "Fluxo", value: "Alta Dinâmica" },
      { label: "Acabamento", value: "Vermelho Carmim" },
    ],
  },
  {
    id: "pen-06",
    slug: "heritage-emerald-05",
    name: "ARTOOLS Heritage Emerald 0.5",
    series: "SÉRIE ARQUITETURA // VERDE OXFORD",
    caliber: "0.5 MM",
    image: "/assets/images/pens/pen_oxford_emerald.jpg",
    images: [
      "/assets/images/pens/pen_oxford_emerald.jpg",
      "/assets/images/pens/pen_oxford_emerald_2.jpg",
      "/assets/images/pens/pen_oxford_emerald_3.jpg",
      "/assets/images/pens/pen_oxford_emerald_4.jpg",
    ],
    badge: "VERDE ESMERALDA",
    colorName: "Oxford Emerald",
    colorHex: "#047857",
    imgFilter: "none",
    bgAtmosphere: "bg-[#EBF5F0]",
    status: "Próxima Remessa",
    description:
      "Laca brilhante verde esmeralda britânica com silhueta executiva robusta, anéis de calibração e clipe em latão acetinado.",
    specs: [
      { label: "Ponta", value: "Duplo Rolamento" },
      { label: "Calibre", value: "0.5 mm Encorpado" },
      { label: "Acabamento", value: "Verde Esmeralda" },
    ],
  },
  {
    id: "pen-07",
    slug: "chrono-bronze-025",
    name: "ARTOOLS Chrono Bronze 0.25",
    series: "SÉRIE METÁLICA // BRONZE NAVAL",
    caliber: "0.25 MM",
    image: "/assets/images/pens/pen_chrono_bronze.jpg",
    images: [
      "/assets/images/pens/pen_chrono_bronze.jpg",
      "/assets/images/pens/pen_chrono_bronze_2.jpg",
      "/assets/images/pens/pen_chrono_bronze_3.jpg",
      "/assets/images/pens/pen_chrono_bronze_4.jpg",
    ],
    badge: "BRONZE PÁTINA",
    colorName: "Bronze CuSn8",
    colorHex: "#B45309",
    imgFilter: "none",
    bgAtmosphere: "bg-[#F5EFE9]",
    status: "Lote Raro",
    description:
      "Fundida em bronze fosforoso naval com chassi hexagonal facetado e peso nobre de 24g. Desenvolve pátina viva natural com o uso.",
    specs: [
      { label: "Liga", value: "Bronze CuSn8" },
      { label: "Corpo", value: "Hexagonal 24g" },
      { label: "Acabamento", value: "Bronze Naval" },
    ],
  },
  {
    id: "pen-08",
    slug: "sovereign-gold-01",
    name: "ARTOOLS Sovereign Gold 0.1",
    series: "SÉRIE REAL // BANHO OURO 24K",
    caliber: "0.1 MM",
    image: "/assets/images/pens/pen_sovereign_gold.jpg",
    images: [
      "/assets/images/pens/pen_sovereign_gold.jpg",
      "/assets/images/pens/pen_sovereign_gold_2.jpg",
      "/assets/images/pens/pen_sovereign_gold_3.jpg",
      "/assets/images/pens/pen_sovereign_gold_4.jpg",
    ],
    badge: "OURO 24K",
    colorName: "Champagne Gold",
    colorHex: "#D97706",
    imgFilter: "none",
    bgAtmosphere: "bg-[#F9F5EC]",
    status: "Colecionador",
    description:
      "Silhueta arquitetônica esbelta com deposição de ouro 24K champagne escovado e estrias diamantadas milimétricas perto da ponta.",
    specs: [
      { label: "Revestimento", value: "Ouro PVD 24K" },
      { label: "Garantia", value: "Vitalícia Numerada" },
      { label: "Acabamento", value: "Ouro Champagne" },
    ],
  },
  {
    id: "pen-09",
    slug: "nebula-violet-005",
    name: "ARTOOLS Nebula Violet 0.05",
    series: "SÉRIE CIRÚRGICA // VIOLETA PRISMA",
    caliber: "0.05 MM",
    image: "/assets/images/pens/pen_nebula_violet.jpg",
    images: [
      "/assets/images/pens/pen_nebula_violet.jpg",
      "/assets/images/pens/pen_nebula_violet_2.jpg",
      "/assets/images/pens/pen_nebula_violet_3.jpg",
      "/assets/images/pens/pen_nebula_violet_4.jpg",
    ],
    badge: "VIOLETA NEBULA",
    colorName: "Prisma Violet",
    colorHex: "#7E22CE",
    imgFilter: "none",
    bgAtmosphere: "bg-[#F2EDF7]",
    status: "Edição Especial",
    description:
      "Caneta geométrica futurista em titânio gunmetal escuro com iridescência roxa-azulada prismática e ponta microscópica de 0.05 mm.",
    specs: [
      { label: "Ponta", value: "Nanoesfera 0.05" },
      { label: "Refração", value: "Prismática" },
      { label: "Acabamento", value: "Violeta Nebula" },
    ],
  },
];

