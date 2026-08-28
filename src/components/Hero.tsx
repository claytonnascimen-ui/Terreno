import React from 'react';
import {
  Compass,
  CheckCircle2,
  Calculator,
  ArrowRight,
  ShieldCheck,
  Award,
  Sparkles,
  Layers,
} from 'lucide-react';

interface HeroProps {
  onExploreLots: () => void;
  onOpenSimulator: () => void;
  onOpenRegister: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onExploreLots,
  onOpenSimulator,
  onOpenRegister,
}) => {
  return (
    <section id="inicio" className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-[#FDFCF8] text-[#2D2A26]">
      {/* Background Image with Warm Organic Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=2000&q=85"
          alt="Paisagem Loteamento Reserva Imperial"
          className="w-full h-full object-cover object-center transform scale-105 transition-transform duration-1000 opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#FDFCF8] via-[#FDFCF8]/85 to-[#FDFCF8]/60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#D4A373]/15 via-transparent to-[#FDFCF8]/90" />
      </div>

      {/* Decorative Grid Mesh & Ambient glow */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#E5E2D940_1px,transparent_1px),linear-gradient(to_bottom,#E5E2D940_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none opacity-60" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#D4A373]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 flex flex-col items-center text-center">
        {/* Floating Release Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F0F3E8] border border-[#C5CEB0] text-[#4B5320] text-xs sm:text-sm font-semibold mb-8 animate-fade-in shadow-sm">
          <Sparkles className="w-4 h-4 text-[#D4A373]" />
          <span>Fase 1 de Lançamento com Condições Exclusivas de Pré-Venda</span>
        </div>

        {/* Main Title with Typography Distinction */}
        <h1 className="max-w-5xl text-3xl sm:text-5xl lg:text-6xl font-serif font-bold text-[#1A1816] tracking-tight leading-[1.15] mb-6">
          Seu refúgio exclusivo entre a{' '}
          <span className="text-[#4B5320] italic font-serif">
            natureza preservada
          </span>{' '}
          e o alto padrão.
        </h1>

        {/* Subtitle */}
        <p className="max-w-3xl text-base sm:text-lg lg:text-xl text-[#5C574F] font-normal leading-relaxed mb-10">
          Lotes residenciais e chácaras urbanas de <strong className="text-[#4B5320] font-semibold">360m² a 1.000m²</strong> com vista panorâmica, lago com píer privativo, clube completo e financiamento facilitado direto em até <strong className="text-[#4B5320] font-semibold">120 meses</strong>.
        </p>

        {/* Key Highlights Pill Row */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-10 text-xs sm:text-sm text-[#2D2A26]">
          <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-[#E5E2D9] shadow-sm">
            <CheckCircle2 className="w-4 h-4 text-[#4B5320]" />
            <span className="font-medium">Entrada a partir de 10%</span>
          </div>
          <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-[#E5E2D9] shadow-sm">
            <CheckCircle2 className="w-4 h-4 text-[#4B5320]" />
            <span className="font-medium">Sem Consulta ao SPC/Serasa</span>
          </div>
          <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-[#E5E2D9] shadow-sm">
            <ShieldCheck className="w-4 h-4 text-[#4B5320]" />
            <span className="font-medium">Escritura & Registro de Incorporação (R.I.)</span>
          </div>
          <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-[#E5E2D9] shadow-sm">
            <Award className="w-4 h-4 text-[#4B5320]" />
            <span className="font-medium">Fiação 100% Subterrânea</span>
          </div>
        </div>

        {/* Primary Call to Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <button
            onClick={onOpenRegister}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#4B5320] hover:bg-[#3D441A] text-white font-semibold text-base shadow-lg shadow-[#4B5320]/25 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-3 group"
          >
            <span>Garantir Meu Lote Agora</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={onExploreLots}
            className="w-full sm:w-auto px-7 py-4 rounded-xl bg-white hover:bg-[#F7F5F0] text-[#2D2A26] font-semibold text-base border border-[#E5E2D9] shadow-sm transition-all flex items-center justify-center gap-2.5"
          >
            <Compass className="w-5 h-5 text-[#4B5320]" />
            <span>Ver Lotes no Mapa</span>
          </button>

          <button
            onClick={onOpenSimulator}
            className="w-full sm:w-auto px-7 py-4 rounded-xl bg-[#F0F3E8] hover:bg-[#E2E8D5] text-[#4B5320] font-semibold text-base border border-[#C5CEB0] transition-all flex items-center justify-center gap-2.5"
          >
            <Calculator className="w-5 h-5 text-[#4B5320]" />
            <span>Simulador Financeiro</span>
          </button>
        </div>

        {/* Live Project Metrics Bar */}
        <div className="mt-16 lg:mt-24 w-full max-w-5xl grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 pt-10 border-t border-[#E5E2D9]">
          <div className="flex flex-col items-center p-5 rounded-2xl bg-white border border-[#E5E2D9] shadow-[0_10px_30px_rgba(75,83,32,0.04)]">
            <span className="text-2xl sm:text-3xl font-bold font-serif text-[#4B5320]">250.000 m²</span>
            <span className="text-xs sm:text-sm text-[#7C6A50] mt-1 font-medium">Área Total do Complexo</span>
          </div>

          <div className="flex flex-col items-center p-5 rounded-2xl bg-white border border-[#E5E2D9] shadow-[0_10px_30px_rgba(75,83,32,0.04)]">
            <span className="text-2xl sm:text-3xl font-bold font-serif text-[#5B6D36]">80.000 m²</span>
            <span className="text-xs sm:text-sm text-[#7C6A50] mt-1 font-medium">Mata Nativa Preservada</span>
          </div>

          <div className="flex flex-col items-center p-5 rounded-2xl bg-white border border-[#E5E2D9] shadow-[0_10px_30px_rgba(75,83,32,0.04)]">
            <span className="text-2xl sm:text-3xl font-bold font-serif text-[#D4A373]">15.000 m²</span>
            <span className="text-xs sm:text-sm text-[#7C6A50] mt-1 font-medium">Espelho d’Água & Lago</span>
          </div>

          <div className="flex flex-col items-center p-5 rounded-2xl bg-white border border-[#E5E2D9] shadow-[0_10px_30px_rgba(75,83,32,0.04)]">
            <span className="text-2xl sm:text-3xl font-bold font-serif text-[#4B5320]">Até 120x</span>
            <span className="text-xs sm:text-sm text-[#7C6A50] mt-1 font-medium">Parcelamento Direto</span>
          </div>
        </div>
      </div>
    </section>
  );
};
