export const CLINIC_INFO = {
  name: 'Estética por Silvania Pinheiro',
  segment: 'Clínica de estética',
  address: 'Rua São Luís, 633, Fortaleza, CE, 60521-082',
  addressFormatted: 'Rua São Luís, 633 · Fortaleza, CE · 60521-082',
  phoneDisplay: '(85) 98656-6034',
  phoneHref: 'tel:+5585986566034',
  whatsappUrl: 'https://wa.me/5585986566034',
  email: 'si.silvania@yahoo.com.br',
  emailHref: 'mailto:si.silvania@yahoo.com.br',
  facebookUrl: 'https://www.facebook.com/958498630948886',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Est%C3%A9tica%20por%20Silvania%20Pinheiro%2C%20Rua%20S%C3%A3o%20Lu%C3%ADs%2C%20633%2C%20Fortaleza%2C%2060521-082&output=embed',
  mapsLinkUrl:
    'https://www.google.com/maps/search/?api=1&query=Est%C3%A9tica+por+Silvania+Pinheiro,+Rua+S%C3%A3o+Lu%C3%ADs,+633,+Fortaleza,+CE,+60521-082',
  bannerImage: '/assets/aistudio/file_7328fc49.jpeg',
  heroImage: '/src/assets/images/hero_estetica_clinic_1797250795630.jpg',
};

export interface FeaturedService {
  number: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  category: string;
}

export const FEATURED_SERVICES: FeaturedService[] = [
  {
    number: '01',
    title: 'Toxina botulínica e preenchimento',
    description: 'Tratamento para reduzir rugas e melhorar a aparência facial.',
    image: '/src/assets/images/service_harmonizacao_1797250796112.jpg',
    alt: 'Atendimento clínico para avaliação e harmonização facial',
    category: 'Estética Facial',
  },
  {
    number: '02',
    title: 'Tratamentos faciais',
    description: 'Procedimentos para cuidar da pele e melhorar a aparência do rosto.',
    image: '/src/assets/images/service_facial_1797250796615.jpg',
    alt: 'Procedimento de estética facial em ambiente acolhedor',
    category: 'Estética Facial',
  },
  {
    number: '03',
    title: 'Depilação a laser',
    description: 'Método eficaz para remover pelos de forma definitiva.',
    image: '/src/assets/images/service_laser_1797250797014.jpg',
    alt: 'Equipamento moderno para depilação a laser e cuidados estéticos',
    category: 'Tecnologia Estética',
  },
  {
    number: '04',
    title: 'Cuidados com a pele',
    description: 'Tratamentos para manter a pele saudável e bonita.',
    image: '/src/assets/images/service_skincare_1797250794893.jpg',
    alt: 'Protocolo de cuidados com a pele com séruns e ativos selecionados',
    category: 'Skincare',
  },
];

export interface CatalogCategory {
  id: 'beleza' | 'facial' | 'corporal';
  label: string;
  summary: string;
  items: {
    name: string;
    detail: string;
  }[];
}

export const SERVICE_CATALOG: CatalogCategory[] = [
  {
    id: 'beleza',
    label: 'Serviços de Beleza',
    summary: 'Cuidados essenciais para realçar sua expressão e proporcionar relaxamento.',
    items: [
      {
        name: 'Design de sobrancelhas',
        detail: 'Modelagem personalizada para valorizar o olhar e a harmonia do rosto.',
      },
      {
        name: 'Depilação egípcia',
        detail: 'Técnica delicada com linha para remoção precisa dos pelos faciais.',
      },
      {
        name: 'Banho de lua relaxante na maca',
        detail: 'Ritual de cuidado corporal com hidratação e conforto na maca.',
      },
    ],
  },
  {
    id: 'facial',
    label: 'Estética Facial',
    summary: 'Protocolos específicos para renovação, textura e vitalidade da pele do rosto.',
    items: [
      {
        name: 'Limpeza de pele',
        detail: 'Higienização profunda para desobstruir poros e devolver o viço natural.',
      },
      {
        name: 'Dermaplaning',
        detail: 'Esfoliação física suave que remove células mortas e penugem facial.',
      },
      {
        name: 'Microagulhamento',
        detail: 'Estímulo controlado para renovação cutânea e melhora da textura facial.',
      },
      {
        name: 'Rejuvenescimento com jato de plasma',
        detail: 'Procedimento direcionado para revitalização e firmeza da pele.',
      },
      {
        name: 'Retirada de sinais e verrugas',
        detail: 'Atendimento estético pontual com avaliação cuidadosa da região.',
      },
    ],
  },
  {
    id: 'corporal',
    label: 'Estética Corporal',
    summary: 'Tratamentos corporais e terapias manuais voltados para bem-estar e autoestima.',
    items: [
      {
        name: 'Tratamento para estrias',
        detail: 'Protocolo personalizado para suavizar a aparência das estrias na pele.',
      },
      {
        name: 'Massagem relaxante',
        detail: 'Manobras suaves para aliviar tensões musculares e promover bem-estar.',
      },
      {
        name: 'Pedras quentes',
        detail: 'Termoterapia relaxante com pedras aquecidas para conforto profundo.',
      },
      {
        name: 'Bambuterapia',
        detail: 'Técnica com hastes de bambu que auxilia no relaxamento e contorno corporal.',
      },
      {
        name: 'Ventosaterapia',
        detail: 'Aplicação de ventosas para alívio de tensões e estímulo circulatório.',
      },
    ],
  },
];

export const ALL_SERVICE_NAMES = [
  ...FEATURED_SERVICES.map((s) => s.title),
  ...SERVICE_CATALOG.flatMap((c) => c.items.map((item) => item.name)),
];

export const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    title: 'Agende uma consulta',
    description:
      'Entre em contato conosco para marcar uma consulta e discutir suas necessidades estéticas.',
  },
  {
    number: '02',
    title: 'Avalie suas opções',
    description:
      'Nossa equipe irá ajudá-lo a escolher o tratamento mais adequado para você.',
  },
  {
    number: '03',
    title: 'Inicie seu tratamento',
    description:
      'Comece seu protocolo personalizado com cuidado, conforto e atenção em cada etapa.',
  },
];

export const ABOUT_TEXT =
  'Seja muito bem-vindo. Eu sou Silvania Pinheiro, esteticista há mais de 10 anos, especializada em realçar a beleza e o bem-estar através de protocolos personalizados, desenvolvidos de acordo com a necessidade de cada cliente.';

export const ABOUT_PILLARS = [
  {
    number: '01',
    title: 'Protocolos personalizados',
    description:
      'Cada atendimento é planejado de acordo com a necessidade individual para realçar sua beleza e bem-estar.',
  },
  {
    number: '02',
    title: 'Estética Facial e Beleza',
    description:
      'Limpeza de pele, dermaplaning, microagulhamento, jato de plasma, retirada de sinais e verrugas, design de sobrancelhas e depilação egípcia.',
  },
  {
    number: '03',
    title: 'Estética Corporal e Bem-estar',
    description:
      'Tratamento para estrias, banho de lua relaxante na maca, massagem relaxante, pedras quentes, bambuterapia e ventosaterapia.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Como falar com Estética por Silvania Pinheiro?',
    answer:
      'Você pode falar com a gente por WhatsApp, telefone (85) 98656-6034 ou e-mail si.silvania@yahoo.com.br. Respondemos o mais rápido possível.',
  },
  {
    question: 'Onde fica Estética por Silvania Pinheiro?',
    answer: 'Estamos em Rua São Luís, 633 · Fortaleza, CE · 60521-082.',
  },
  {
    question: 'Vocês atendem em Fortaleza?',
    answer:
      'Sim. Estamos em Fortaleza, CE. Entre em contato para confirmar o atendimento na sua região.',
  },
  {
    question: 'Como pedir um orçamento ou agendar?',
    answer: 'É só mandar uma mensagem ou ligar e contar o que você precisa.',
  },
];
