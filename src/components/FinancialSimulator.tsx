import React, { useState, useEffect } from 'react';
import {
  Calculator,
  DollarSign,
  Calendar,
  Percent,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  TrendingDown,
  Info,
  ShieldCheck,
} from 'lucide-react';
import { Lot, SimulationData } from '../types';
import { LOTS_DATA } from '../data/lotsData';

interface FinancialSimulatorProps {
  initialLot?: Lot | null;
  onApplySimulationToForm: (simulation: SimulationData) => void;
}

export const FinancialSimulator: React.FC<FinancialSimulatorProps> = ({
  initialLot,
  onApplySimulationToForm,
}) => {
  const [selectedLotId, setSelectedLotId] = useState<string>(initialLot?.id || LOTS_DATA[0].id);
  const [customPrice, setCustomPrice] = useState<number>(initialLot?.price || LOTS_DATA[0].price);
  const [downPaymentPercent, setDownPaymentPercent] = useState<number>(10);
  const [installmentsCount, setInstallmentsCount] = useState<number>(60);
  const [hasAnnualBalloons, setHasAnnualBalloons] = useState<boolean>(false);
  const [annualBalloonPercent, setAnnualBalloonPercent] = useState<number>(20);

  // Sync if initialLot changes
  useEffect(() => {
    if (initialLot) {
      setSelectedLotId(initialLot.id);
      setCustomPrice(initialLot.price);
    }
  }, [initialLot]);

  const currentLot = LOTS_DATA.find((l) => l.id === selectedLotId);

  const handleLotChange = (lotId: string) => {
    setSelectedLotId(lotId);
    if (lotId === 'custom') {
      return;
    }
    const lot = LOTS_DATA.find((l) => l.id === lotId);
    if (lot) {
      setCustomPrice(lot.price);
    }
  };

  // Calculations
  const totalPrice = customPrice;
  const downPaymentValue = (totalPrice * downPaymentPercent) / 100;
  const remainingFinanced = totalPrice - downPaymentValue;

  // Calculation with or without balloons
  const annualYears = Math.floor(installmentsCount / 12);
  const totalBalloonsAmount = hasAnnualBalloons && annualYears > 0 ? (totalPrice * annualBalloonPercent) / 100 : 0;
  const singleBalloonValue = annualYears > 0 ? totalBalloonsAmount / annualYears : 0;

  const principalToAmortize = remainingFinanced - totalBalloonsAmount;

  // Direct installment with estimated monthly inflation / base spread (e.g. simple 0.75% a.m.)
  const monthlyRate = 0.0075;
  let estimatedMonthlyInstallment = 0;
  if (installmentsCount > 0) {
    // Price amort formula: P * (i * (1+i)^n) / ((1+i)^n - 1)
    const factor = Math.pow(1 + monthlyRate, installmentsCount);
    estimatedMonthlyInstallment = (principalToAmortize * (monthlyRate * factor)) / (factor - 1);
  }

  const handleSendSimulation = () => {
    const simulation: SimulationData = {
      lotId: selectedLotId !== 'custom' ? selectedLotId : undefined,
      lotCode: currentLot?.code || 'Personalizado',
      lotPrice: totalPrice,
      downPayment: downPaymentValue,
      downPaymentPercent: downPaymentPercent,
      installmentsCount: installmentsCount,
      monthlyInstallment: Math.round(estimatedMonthlyInstallment),
      hasAnnualBalloons: hasAnnualBalloons,
      annualBalloonsCount: hasAnnualBalloons ? annualYears : undefined,
      annualBalloonValue: hasAnnualBalloons ? Math.round(singleBalloonValue) : undefined,
    };

    onApplySimulationToForm(simulation);
  };

  return (
    <section id="simulador" className="py-20 lg:py-28 bg-[#FDFCF8] text-[#2D2A26] relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D4A373]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F0F3E8] border border-[#C5CEB0] text-[#4B5320] text-xs font-semibold mb-3 shadow-sm">
            <Calculator className="w-3.5 h-3.5 text-[#D4A373]" />
            <span>Condições Direto com a Incorporadora</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#1A1816] tracking-tight">
            Simulador Financeiro de Parcelamento
          </h2>
          <p className="mt-4 text-[#5C574F] text-base sm:text-lg">
            Personalize a entrada, a quantidade de parcelas e descubra como o seu terreno cabe no seu orçamento mensal sem burocracia bancária.
          </p>
        </div>

        {/* Main Simulator Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-white rounded-3xl border border-[#E5E2D9] p-6 sm:p-8 lg:p-10 shadow-[0_20px_50px_rgba(75,83,32,0.06)]">
          {/* Controls Column (Left) */}
          <div className="lg:col-span-7 space-y-8">
            {/* 1. Lot Selection */}
            <div>
              <label className="text-sm font-semibold text-[#1A1816] flex items-center justify-between mb-2">
                <span>1. Escolha o Lote ou Defina o Valor:</span>
                {currentLot && (
                  <span className="text-xs text-[#4B5320] font-semibold">
                    {currentLot.area_sqm}m² • {currentLot.block}
                  </span>
                )}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <select
                  value={selectedLotId}
                  onChange={(e) => handleLotChange(e.target.value)}
                  className="w-full bg-[#FDFCF8] border border-[#E5E2D9] text-[#2D2A26] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#4B5320] font-medium"
                >
                  <option value="custom">Valor Personalizado...</option>
                  {LOTS_DATA.filter((l) => l.status !== 'vendido').map((lot) => (
                    <option key={lot.id} value={lot.id}>
                      Lote {lot.code} - {lot.area_sqm}m² (R$ {(lot.price / 1000).toFixed(0)}k)
                    </option>
                  ))}
                </select>

                <div className="relative">
                  <span className="absolute left-4 top-3 text-[#7C6A50] text-sm font-semibold">R$</span>
                  <input
                    type="number"
                    step="1000"
                    min="100000"
                    max="2000000"
                    value={customPrice}
                    onChange={(e) => {
                      setCustomPrice(Number(e.target.value));
                      setSelectedLotId('custom');
                    }}
                    className="w-full bg-[#FDFCF8] border border-[#E5E2D9] text-[#2D2A26] rounded-xl pl-10 pr-4 py-3 text-sm font-bold focus:outline-none focus:border-[#4B5320]"
                  />
                </div>
              </div>
            </div>

            {/* 2. Down Payment Slider */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-semibold text-[#1A1816] flex items-center gap-1.5">
                  <Percent className="w-4 h-4 text-[#4B5320]" />
                  <span>2. Entrada Facilitada:</span>
                </label>
                <div className="text-right">
                  <span className="text-xs text-[#7C6A50] mr-2">({downPaymentPercent}%)</span>
                  <span className="text-base font-bold text-[#4B5320]">
                    {downPaymentValue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                  </span>
                </div>
              </div>

              <input
                type="range"
                min="10"
                max="50"
                step="5"
                value={downPaymentPercent}
                onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                className="w-full h-2.5 bg-[#E5E2D9] rounded-lg appearance-none cursor-pointer accent-[#4B5320]"
              />

              <div className="flex justify-between text-[11px] text-[#7C6A50] mt-1 font-medium">
                <span>10% (Mínimo)</span>
                <span>20%</span>
                <span>30%</span>
                <span>40%</span>
                <span>50%</span>
              </div>
            </div>

            {/* 3. Number of Installments */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-semibold text-[#1A1816] flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-[#4B5320]" />
                  <span>3. Prazo de Parcelamento:</span>
                </label>
                <span className="text-base font-bold text-[#4B5320]">
                  {installmentsCount} meses ({Math.floor(installmentsCount / 12)} {Math.floor(installmentsCount / 12) === 1 ? 'ano' : 'anos'})
                </span>
              </div>

              <div className="grid grid-cols-5 gap-2">
                {[12, 24, 36, 60, 120].map((months) => (
                  <button
                    key={months}
                    onClick={() => setInstallmentsCount(months)}
                    className={`py-2.5 rounded-xl text-xs font-semibold border transition-all ${
                      installmentsCount === months
                        ? 'bg-[#4B5320] border-[#3D441A] text-white shadow-sm'
                        : 'bg-[#F7F5F0] border-[#E5E2D9] text-[#5C574F] hover:bg-[#EBE7DF] hover:text-[#2D2A26]'
                    }`}
                  >
                    {months}x
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Optional Annual Balloons Toggle */}
            <div className="p-4 rounded-2xl bg-[#F7F5F0] border border-[#E5E2D9] space-y-3">
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-[#1A1816]">
                  <input
                    type="checkbox"
                    checked={hasAnnualBalloons}
                    onChange={(e) => setHasAnnualBalloons(e.target.checked)}
                    className="w-4 h-4 rounded text-[#4B5320] focus:ring-[#4B5320] bg-white border-[#E5E2D9] accent-[#4B5320]"
                  />
                  <span>Incluir Balões Anuais (Intermediárias)</span>
                </label>
                <span className="text-[11px] text-[#9C6628] font-semibold">Reduz a parcela mensal</span>
              </div>

              {hasAnnualBalloons && (
                <div className="pt-3 border-t border-[#E5E2D9] space-y-2">
                  <div className="flex justify-between text-xs text-[#2D2A26]">
                    <span>Percentual em Balões Anuais:</span>
                    <span className="font-bold text-[#9C6628]">{annualBalloonPercent}% do valor</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="40"
                    step="5"
                    value={annualBalloonPercent}
                    onChange={(e) => setAnnualBalloonPercent(Number(e.target.value))}
                    className="w-full h-2 bg-[#E5E2D9] rounded-lg appearance-none cursor-pointer accent-[#D4A373]"
                  />
                  <div className="text-[11px] text-[#7C6A50] flex items-center justify-between font-medium">
                    <span>
                      {annualYears} {annualYears === 1 ? 'balão anual' : 'balões anuais'} de:
                    </span>
                    <strong className="text-[#1A1816]">
                      {singleBalloonValue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                    </strong>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Result Summary Box (Right Column) */}
          <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8 rounded-2xl bg-[#F0F3E8] border border-[#C5CEB0] shadow-md">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#C5CEB0]">
                <span className="text-xs uppercase tracking-wider text-[#4B5320] font-bold">
                  Resumo da Proposta
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#4B5320] text-white text-[10px] font-semibold">
                  Sem Burocracia
                </span>
              </div>

              {/* Big Estimated Installment */}
              <div className="my-6 text-center sm:text-left">
                <span className="text-xs text-[#7C6A50] block mb-1 font-medium">
                  Parcela Mensal Estimada ({installmentsCount}x):
                </span>
                <div className="text-3xl sm:text-4xl font-serif font-bold text-[#4B5320]">
                  {estimatedMonthlyInstallment.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                  <span className="text-sm font-sans font-normal text-[#7C6A50]"> /mês</span>
                </div>
                <span className="text-[11px] text-[#7C6A50] mt-1 block">
                  *Parcelas com correção suave direto com a loteadora
                </span>
              </div>

              {/* Detailed Breakdown */}
              <div className="space-y-2.5 text-xs text-[#2D2A26] py-4 border-y border-[#C5CEB0]">
                <div className="flex justify-between">
                  <span className="text-[#7C6A50]">Valor Total do Lote:</span>
                  <span className="font-semibold text-[#1A1816]">
                    {totalPrice.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-[#7C6A50]">Entrada ({downPaymentPercent}%):</span>
                  <span className="font-bold text-[#4B5320]">
                    {downPaymentValue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-[#7C6A50]">Saldo Financiado:</span>
                  <span className="font-semibold text-[#1A1816]">
                    {remainingFinanced.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                  </span>
                </div>

                {hasAnnualBalloons && (
                  <div className="flex justify-between text-[#9C6628]">
                    <span>{annualYears}x Balões Anuais:</span>
                    <span className="font-bold">
                      {singleBalloonValue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                    </span>
                  </div>
                )}
              </div>

              {/* Guarantee pills */}
              <div className="mt-4 space-y-2 text-[11px] text-[#5C574F]">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#4B5320] shrink-0" />
                  <span>Aprovação rápida e simplificada</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#4B5320] shrink-0" />
                  <span>Aceita veículo como parte da entrada sob análise</span>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="mt-8">
              <button
                onClick={handleSendSimulation}
                className="w-full py-4 px-6 rounded-xl bg-[#4B5320] hover:bg-[#3D441A] text-white font-bold text-sm shadow-lg shadow-[#4B5320]/25 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2 group"
              >
                <span>Enviar Proposta com Esta Simulação</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <span className="text-[10px] text-[#7C6A50] text-center block mt-2">
                Você será direcionado ao formulário de cadastro com todos os valores preenchidos.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
