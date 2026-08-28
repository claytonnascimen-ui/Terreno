import React from 'react';
import { HardHat, CheckCircle2, Clock, Calendar, ShieldAlert } from 'lucide-react';

export const ConstructionProgress: React.FC = () => {
  const milestones = [
    { title: 'Terraplenagem e Abertura de Vias', percent: 100, status: 'Concluído' },
    { title: 'Drenagem Pluvial & Galerias Subterrâneas', percent: 100, status: 'Concluído' },
    { title: 'Rede de Água Potável & Esgotamento', percent: 95, status: 'Fase Final' },
    { title: 'Pavimentação Asfáltica e Guias Ecológicas', percent: 90, status: 'Em Execução' },
    { title: 'Dutos de Fiação Subterrânea & Fibra', percent: 85, status: 'Em Execução' },
    { title: 'Portaria Blindada, Cancelas e Fechamento', percent: 80, status: 'Em Execução' },
    { title: 'Club House, Píer do Lago & Quadras', percent: 75, status: 'Em Execução' },
    { title: 'Paisagismo & Plantio do Bosque', percent: 70, status: 'Em Execução' },
  ];

  return (
    <section id="obras" className="py-20 lg:py-28 bg-[#F7F5F0] text-[#2D2A26] border-t border-[#E5E2D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F0F3E8] border border-[#C5CEB0] text-[#4B5320] text-xs font-semibold mb-3">
            <HardHat className="w-3.5 h-3.5" />
            <span>Transparência & Engenharia de Ponta</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#1A1816] tracking-tight">
            Acompanhamento e Status das Obras
          </h2>
          <p className="mt-4 text-[#5C574F] text-base sm:text-lg">
            Cronograma rigorosamente antecipado com padrão técnico de grandes construtoras e relatórios fotográficos periódicos para todos os proprietários.
          </p>
        </div>

        {/* Global Progress Bar Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-[#E5E2D9] shadow-[0_10px_30px_rgba(75,83,32,0.04)] mb-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#E5E2D9]">
            <div>
              <span className="text-xs uppercase tracking-wider text-[#4B5320] font-bold">
                Avanço Geral Consolidado
              </span>
              <div className="text-3xl sm:text-4xl font-serif font-bold text-[#1A1816] mt-1">
                87% Concluído
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="px-4 py-2 rounded-xl bg-[#F0F3E8] border border-[#C5CEB0] text-[#4B5320] text-xs font-semibold flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#D4A373]" />
                <span>Previsão de Liberação de Construção: Próximos Meses</span>
              </div>
            </div>
          </div>

          {/* Individual Milestone Bars */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8">
            {milestones.map((item, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#1A1816]">{item.title}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-[#7C6A50] text-[11px]">{item.status}</span>
                    <strong className="text-[#4B5320] font-mono font-bold">{item.percent}%</strong>
                  </div>
                </div>

                <div className="w-full h-2.5 bg-[#E5E2D9] rounded-full overflow-hidden border border-[#D5D1C5]">
                  <div
                    className="h-full bg-gradient-to-r from-[#4B5320] to-[#606A2B] rounded-full transition-all duration-1000"
                    style={{ width: `${item.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
