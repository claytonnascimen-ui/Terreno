export interface SimulationData {
  lotId?: string;
  lotCode?: string;
  lotPrice: number;
  downPayment: number;
  downPaymentPercent: number;
  installmentsCount: number;
  monthlyInstallment: number;
  hasAnnualBalloons: boolean;
  annualBalloonsCount?: number;
  annualBalloonValue?: number;
}

export type LeadStatus =
  | 'novo'
  | 'em_atendimento'
  | 'visita_agendada'
  | 'proposta_enviada'
  | 'ganho'
  | 'perdido';

export interface Lead {
  id: string;
  created_at: string;
  full_name: string;
  email: string;
  phone: string;
  cpf?: string;
  preferred_lot_id?: string;
  preferred_lot_code?: string;
  lot_size_interest?: string;
  budget_range?: string;
  payment_method?: 'a_vista' | 'parcelamento_direto' | 'financiamento_bancario' | 'consorcio' | 'estudo_propostas';
  preferred_contact_time?: 'qualquer' | 'manha' | 'tarde' | 'noite' | 'whatsapp';
  message?: string;
  status: LeadStatus;
  simulation_data?: SimulationData;
  notes?: string;
  source?: string;
}

export type LotStatus = 'disponivel' | 'reservado' | 'vendido';

export interface Lot {
  id: string;
  code: string;
  block: string;
  number: number;
  area_sqm: number;
  price: number;
  down_payment_min: number;
  dimensions: string; // e.g. "15m x 25m"
  status: LotStatus;
  topography: 'Plano' | 'Leve Aclive' | 'Leve Declive';
  sunlight: 'Sol da Manhã' | 'Sol da Tarde';
  highlight: string;
  category: 'Padrao' | 'Lago' | 'Bosque' | 'Esquina' | 'Mirante';
  image: string;
  features: string[];
  coordinates: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
}

export interface Amenity {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  image: string;
  category: 'lazer' | 'seguranca' | 'natureza' | 'infraestrutura';
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'compra' | 'obras' | 'documentacao' | 'financiamento';
}

export interface SupabaseSettings {
  url: string;
  anonKey: string;
  tableName: string;
  isConnected: boolean;
  isCustom: boolean;
}
