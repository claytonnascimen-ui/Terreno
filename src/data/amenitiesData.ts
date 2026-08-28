import { Amenity, FAQItem } from '../types';

export const AMENITIES_DATA: Amenity[] = [
  {
    id: 'lago-deck',
    title: 'Lago Natural com Píer & Deck',
    subtitle: 'Mais de 15.000m² de espelho d’água',
    description: 'Lago privativo com deck panorâmico, píer para caiaque, stand up paddle e pista de caminhada ecológica contornando toda a margem.',
    icon: 'Waves',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80',
    category: 'natureza',
  },
  {
    id: 'club-house',
    title: 'Club House & Complexo Esportivo',
    subtitle: 'Lazer completo padrão resort',
    description: 'Piscina com borda infinita e prainha, 2 quadras de Beach Tennis em areia tratada, 1 quadra de tênis de saibro iluminada e campo de futebol society.',
    icon: 'Palmtree',
    image: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1000&q=80',
    category: 'lazer',
  },
  {
    id: 'seguranca-24h',
    title: 'Segurança & Portaria Blindada 24h',
    subtitle: 'Monitoramento inteligente e biometria',
    description: 'Controle de acesso com reconhecimento facial, cancelas automáticas com leitura de placas, ronda motorizada 24h e cerca virtual com IA perimetral.',
    icon: 'ShieldCheck',
    image: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1000&q=80',
    category: 'seguranca',
  },
  {
    id: 'fiacao-subterranea',
    title: 'Fiação 100% Subterrânea & Fibra Óptica',
    subtitle: 'Estética limpa e alta confiabilidade',
    description: 'Sem postes ou fios aéreos poluindo a vista. Rede subterrânea de eletricidade, dutos para internet fibra óptica e iluminação pública com lâmpadas LED.',
    icon: 'Zap',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80',
    category: 'infraestrutura',
  },
  {
    id: 'espaco-gourmet',
    title: 'Espaço Gourmet & Salão de Festas',
    subtitle: 'Para celebrar com amigos e família',
    description: 'Salão nobre com pé-direito duplo, churrasqueira a carvão e a gás, forno de pizza a lenha, adega climatizada e chopeira profissional instalada.',
    icon: 'UtensilsCrossed',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80',
    category: 'lazer',
  },
  {
    id: 'bosque-trilhas',
    title: 'Reserva Ecológica & Trilhas Preservadas',
    subtitle: 'Mais de 80.000m² de mata nativa',
    description: 'Trilha ecológica sinalizada para caminhada e corrida rústica, pomar comunitário com árvores frutíferas e recantos de descanso com redário.',
    icon: 'Trees',
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=80',
    category: 'natureza',
  },
];

export const FAQ_DATA: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'Qual é o valor da entrada e como funciona o parcelamento direto?',
    answer: 'Você pode adquirir seu lote com entrada facilitada a partir de 10% do valor total e o saldo restante parcelado em até 120 meses direto com a loteadora, sem burocracia bancária e sem necessidade de comprovação de renda complexa.',
    category: 'financiamento',
  },
  {
    id: 'faq-2',
    question: 'Os lotes possuem escritura individualizada e registro de imóveis?',
    answer: 'Sim! O empreendimento possui Registro de Incorporação (R.I.) devidamente registrado no Cartório de Registro de Imóveis competente, com todas as licenças ambientais e aprovações municipais vigentes. A escritura definitiva pode ser outorgada na quitação ou via contrato com alienação fiduciária.',
    category: 'documentacao',
  },
  {
    id: 'faq-3',
    question: 'Quando posso começar a construir minha casa?',
    answer: 'A liberação para início dos projetos e obras das residências ocorrerá na entrega oficial das obras de infraestrutura básica (prevista para os próximos meses). Você já pode protocolar seu projeto arquitetônico junto à associação do condomínio e prefeitura.',
    category: 'obras',
  },
  {
    id: 'faq-4',
    question: 'Existe padrão construtivo ou metragem mínima para as casas?',
    answer: 'Sim, o condomínio possui regulamento interno e comitê arquitetônico para valorizar o patrimônio de todos os proprietários. A metragem mínima sugerida é de 150m² de área construída, permitindo casas térreas ou sobrados modernos com recuos adequados.',
    category: 'compra',
  },
  {
    id: 'faq-5',
    question: 'Posso usar meu carro ou outro imóvel como parte do pagamento?',
    answer: 'Sim! A loteadora analisa veículos (tabela FIPE com pequena margem de liquidez) e propostas de permuta sob consulta prévia da diretoria comercial. Registre seu interesse no formulário e mencione os detalhes da sua proposta.',
    category: 'financiamento',
  },
];
