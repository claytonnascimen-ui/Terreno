import React from 'react';
import {
  Trees,
  Phone,
  MessageCircle,
  Database,
  Calculator,
  MapPin,
  Sparkles,
  Users,
} from 'lucide-react';
import { SupabaseSettings } from '../types';

interface HeaderProps {
  onOpenSimulator: () => void;
  onOpenRegister: () => void;
  onOpenAdmin: () => void;
  onOpenSupabaseConfig: () => void;
  supabaseConfig: SupabaseSettings;
  leadsCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenSimulator,
  onOpenRegister,
  onOpenAdmin,
  onOpenSupabaseConfig,
  supabaseConfig,
  leadsCount,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#FDFCF8]/95 backdrop-blur-md border-b border-[#E5E2D9] text-[#2D2A26] transition-all">
      {/* Top micro-bar with launch alert and contact */}
      <div className="bg-[#F7F5F0] text-[#5C574F] text-xs py-1.5 px-4 border-b border-[#E5E2D9]">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center px-2 py-0.5 rounded bg-[#4B5320] text-white text-[10px] font-semibold tracking-wider uppercase">
              Lançamento Oficial
            </span>
            <span className="hidden sm:inline text-[#5C574F]">
              Lotes de alto padrão a partir de 360m² com entrada facilitada em até 120x direto com a loteadora
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <button
              onClick={onOpenSupabaseConfig}
              className={`flex items-center gap-1 px-2.5 py-0.5 rounded text-[11px] font-medium transition-colors border ${
                supabaseConfig.isConnected
                  ? 'bg-[#F0F3E8] border-[#C5CEB0] text-[#4B5320] hover:bg-[#E2E8D5]'
                  : 'bg-[#FDF6EC] border-[#E8D5BC] text-[#9C6628] hover:bg-[#F9ECCF]'
              }`}
              title="Status do banco de dados Supabase"
            >
              <Database className="w-3 h-3 text-[#4B5320]" />
              <span>{supabaseConfig.isConnected ? 'Supabase Conectado' : 'Supabase (Configurar)'}</span>
            </button>

            <a
              href="tel:+5511999998888"
              className="hidden md:flex items-center gap-1 text-[#7C6A50] hover:text-[#4B5320] transition-colors"
            >
              <Phone className="w-3 h-3" />
              <span>(11) 99999-8888</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand identity */}
        <a href="#inicio" className="flex items-center gap-3 group">
          <div className="w-11 h-11 rounded-xl bg-[#4B5320] flex items-center justify-center shadow-md shadow-[#4B5320]/20 border border-[#3D441A]/30 group-hover:scale-105 transition-transform text-white">
            <Trees className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-serif tracking-wider text-xl font-bold text-[#1A1816]">
                RESERVA IMPERIAL
              </span>
              <Sparkles className="w-3.5 h-3.5 text-[#D4A373]" />
            </div>
            <span className="block text-[11px] tracking-widest uppercase font-medium text-[#7C6A50] -mt-0.5">
              Eco & Lake Residence
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7 text-xs uppercase tracking-widest font-semibold text-[#7C6A50]">
          <a href="#lotes" className="hover:text-[#4B5320] transition-colors">
            Lotes & Mapa
          </a>
          <a href="#simulador" className="hover:text-[#4B5320] transition-colors flex items-center gap-1">
            <Calculator className="w-3.5 h-3.5 text-[#D4A373]" />
            Simulador
          </a>
          <a href="#lazer" className="hover:text-[#4B5320] transition-colors">
            Lazer & Clube
          </a>
          <a href="#localizacao" className="hover:text-[#4B5320] transition-colors flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" />
            Localização
          </a>
          <a href="#obras" className="hover:text-[#4B5320] transition-colors">
            Status das Obras
          </a>
          <a href="#faq" className="hover:text-[#4B5320] transition-colors">
            Dúvidas
          </a>
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-2.5">
          {/* CRM / Corretor button */}
          <button
            onClick={onOpenAdmin}
            className="relative px-3 py-2 rounded-xl bg-[#F7F5F0] hover:bg-[#EBE7DF] text-[#2D2A26] text-xs font-medium border border-[#E5E2D9] transition-colors flex items-center gap-1.5 shadow-sm"
            title="Painel CRM de Leads cadastrados"
          >
            <Users className="w-3.5 h-3.5 text-[#4B5320]" />
            <span className="hidden sm:inline">Painel CRM</span>
            {leadsCount > 0 && (
              <span className="px-1.5 py-0.2 bg-[#4B5320] text-white text-[10px] font-bold rounded-full">
                {leadsCount}
              </span>
            )}
          </button>

          {/* Quick simulator shortcut */}
          <button
            onClick={onOpenSimulator}
            className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F0F3E8] hover:bg-[#E2E8D5] text-[#4B5320] text-xs font-semibold border border-[#C5CEB0] transition-colors"
          >
            <Calculator className="w-3.5 h-3.5 text-[#4B5320]" />
            <span>Simular Parcela</span>
          </button>

          {/* Main CTA */}
          <button
            onClick={onOpenRegister}
            className="px-4 py-2.5 rounded-xl bg-[#4B5320] hover:bg-[#3D441A] text-white text-xs sm:text-sm font-semibold shadow-md shadow-[#4B5320]/20 transition-all transform hover:-translate-y-0.5 flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Quero Comprar</span>
          </button>
        </div>
      </div>
    </header>
  );
};
