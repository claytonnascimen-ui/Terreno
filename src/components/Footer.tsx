import React from 'react';
import { Trees, ShieldCheck, MapPin, Phone, Mail, Sparkles, Database } from 'lucide-react';

interface FooterProps {
  onOpenAdmin: () => void;
  onOpenSupabaseConfig: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAdmin, onOpenSupabaseConfig }) => {
  return (
    <footer className="bg-[#1F2410] text-[#D5D1C5] border-t border-[#2E361C] text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#4B5320] flex items-center justify-center text-white border border-[#606A2B] shadow-md">
                <Trees className="w-5 h-5" />
              </div>
              <div>
                <span className="font-serif text-lg font-bold text-white tracking-wider">
                  RESERVA IMPERIAL
                </span>
                <span className="block text-[10px] tracking-widest uppercase font-semibold text-[#D4A373]">
                  Eco & Lake Residence
                </span>
              </div>
            </div>

            <p className="text-[#B3ADA0] text-xs leading-relaxed max-w-sm">
              Loteamento fechado de alto padrão planejado para harmonizar natureza nativa, infraestrutura subterrânea de ponta e facilidade financeira com parcelamento direto.
            </p>

            <div className="flex items-center gap-2 pt-2">
              <span className="px-2.5 py-1 rounded-lg bg-[#2E361C] border border-[#3E4826] text-[#D5D1C5] text-[11px] font-mono">
                CRECI Jurídico: 48.912-J
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-[#2E361C] border border-[#3E4826] text-[#D4A373] text-[11px] font-mono">
                R.I. Matrícula Nº 142.890
              </span>
            </div>
          </div>

          {/* Nav Links */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-white text-sm">Navegação</h4>
            <ul className="space-y-2">
              <li>
                <a href="#inicio" className="hover:text-[#D4A373] transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="#lotes" className="hover:text-[#D4A373] transition-colors">
                  Lotes & Masterplan
                </a>
              </li>
              <li>
                <a href="#simulador" className="hover:text-[#D4A373] transition-colors">
                  Simulador Financeiro
                </a>
              </li>
              <li>
                <a href="#lazer" className="hover:text-[#D4A373] transition-colors">
                  Complexo de Lazer
                </a>
              </li>
              <li>
                <a href="#localizacao" className="hover:text-[#D4A373] transition-colors">
                  Localização
                </a>
              </li>
              <li>
                <a href="#obras" className="hover:text-[#D4A373] transition-colors">
                  Status das Obras
                </a>
              </li>
            </ul>
          </div>

          {/* Plantão de Vendas */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-white text-sm">Plantão de Atendimento</h4>
            <div className="space-y-2">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#D4A373] shrink-0 mt-0.5" />
                <span>Rodovia dos Bandeirantes, Km 48,5 - Entrada Reserva Imperial</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#D4A373] shrink-0" />
                <span>(11) 99999-8888</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#D4A373] shrink-0" />
                <span>vendas@reservaimperial.com.br</span>
              </div>
            </div>
          </div>

          {/* Admin & System Links */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-white text-sm">Área do Corretor / Gestor</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={onOpenAdmin}
                  className="hover:text-[#D4A373] transition-colors flex items-center gap-1.5"
                >
                  <span>Painel CRM de Leads</span>
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenSupabaseConfig}
                  className="hover:text-[#D4A373] transition-colors flex items-center gap-1.5"
                >
                  <Database className="w-3.5 h-3.5 text-[#D4A373]" />
                  <span>Configurar Supabase</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal disclaimer */}
        <div className="mt-12 pt-8 border-t border-[#2E361C] text-[11px] text-[#9E978A] space-y-3">
          <p>
            *Todas as fotos, ilustrações artísticas, perspectivas e mapas esquemáticos são meramente ilustrativos. Os valores, metragens, condições de financiamento e disponibilidades estão sujeitos a alteração sem aviso prévio. A incorporação imobiliária encontra-se devidamente registrada sob o número 142.890 no Cartório de Registro de Imóveis competente em estrita conformidade com a Lei Federal nº 6.766/79 e 4.591/64.
          </p>
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <span>© {new Date().getFullYear()} Reserva Imperial Eco & Lake Residence. Todos os direitos reservados.</span>
            <span>Desenvolvido com integração ao banco de dados Supabase.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
