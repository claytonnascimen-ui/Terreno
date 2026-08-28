import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  Send,
  CheckCircle2,
  Phone,
  Mail,
  User,
  CreditCard,
  Clock,
  MessageSquare,
  Sparkles,
  Database,
  Building,
  ShieldCheck,
  MessageCircle,
  RefreshCw,
  FileCheck,
} from 'lucide-react';
import { Lead, Lot, SimulationData, SupabaseSettings } from '../types';
import { LOTS_DATA } from '../data/lotsData';
import { submitLeadInterest } from '../services/supabaseClient';

interface LeadCaptureFormProps {
  selectedLot?: Lot | null;
  attachedSimulation?: SimulationData | null;
  supabaseConfig: SupabaseSettings;
  onLeadSubmitted?: (lead: Lead) => void;
  onOpenSupabaseConfig: () => void;
}

export const LeadCaptureForm: React.FC<LeadCaptureFormProps> = ({
  selectedLot,
  attachedSimulation,
  supabaseConfig,
  onLeadSubmitted,
  onOpenSupabaseConfig,
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [cpf, setCpf] = useState('');
  const [preferredLotId, setPreferredLotId] = useState<string>(selectedLot?.id || '');
  const [lotSizeInterest, setLotSizeInterest] = useState<string>(
    selectedLot ? `${selectedLot.area_sqm}m²` : '360m² a 500m²'
  );
  const [paymentMethod, setPaymentMethod] = useState<Lead['payment_method']>('parcelamento_direto');
  const [contactTime, setContactTime] = useState<Lead['preferred_contact_time']>('whatsapp');
  const [message, setMessage] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<{
    success: boolean;
    lead?: Lead;
    destination?: 'supabase' | 'local';
    message?: string;
  } | null>(null);

  // Sync if selectedLot changes from external action
  useEffect(() => {
    if (selectedLot) {
      setPreferredLotId(selectedLot.id);
      setLotSizeInterest(`${selectedLot.area_sqm}m²`);
    }
  }, [selectedLot]);

  // Brazilian phone mask helper: (99) 99999-9999 or (99) 9999-9999
  const formatPhone = (val: string) => {
    const numbers = val.replace(/\D/g, '').slice(0, 11);
    if (numbers.length <= 2) return numbers.length > 0 ? `(${numbers}` : '';
    if (numbers.length <= 6) return `(${numbers.slice(0, 2)}) ${numbers.slice(2)}`;
    if (numbers.length <= 10) return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 6)}-${numbers.slice(6)}`;
    return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 7)}-${numbers.slice(7, 11)}`;
  };

  // CPF mask helper: 999.999.999-99
  const formatCPF = (val: string) => {
    const numbers = val.replace(/\D/g, '').slice(0, 11);
    if (numbers.length <= 3) return numbers;
    if (numbers.length <= 6) return `${numbers.slice(0, 3)}.${numbers.slice(3)}`;
    if (numbers.length <= 9) return `${numbers.slice(0, 3)}.${numbers.slice(3, 6)}.${numbers.slice(6)}`;
    return `${numbers.slice(0, 3)}.${numbers.slice(3, 6)}.${numbers.slice(6, 9)}-${numbers.slice(9, 11)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!fullName.trim() || !email.trim() || !phone.trim()) {
      alert('Por favor, preencha nome, e-mail e WhatsApp.');
      return;
    }

    setIsSubmitting(true);

    const foundLot = LOTS_DATA.find((l) => l.id === preferredLotId);

    try {
      const result = await submitLeadInterest({
        full_name: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        cpf: cpf.trim() || undefined,
        preferred_lot_id: preferredLotId || undefined,
        preferred_lot_code: foundLot ? foundLot.code : 'Não especificado',
        lot_size_interest: lotSizeInterest,
        payment_method: paymentMethod,
        preferred_contact_time: contactTime,
        message: message.trim() || undefined,
        simulation_data: attachedSimulation || undefined,
      });

      // Fire confetti effect
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#059669', '#10b981', '#34d399', '#f59e0b'],
        });
      } catch (err) {
        console.warn('Confetti effect failed', err);
      }

      setSubmissionResult(result);
      if (onLeadSubmitted && result.lead) {
        onLeadSubmitted(result.lead);
      }
    } catch (err) {
      console.error('Error in lead submission', err);
      alert('Houve um imprevisto ao enviar o cadastro. Tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetForm = () => {
    setSubmissionResult(null);
    setFullName('');
    setEmail('');
    setPhone('');
    setCpf('');
    setMessage('');
  };

  // WhatsApp direct link with formatted message
  const getWhatsAppDirectUrl = () => {
    const lotName = LOTS_DATA.find((l) => l.id === preferredLotId)?.code || 'Lotes';
    const text = encodeURIComponent(
      `Olá! Meu nome é ${fullName}. Acabei de me cadastrar no site Reserva Imperial e tenho interesse no Lote ${lotName} (${lotSizeInterest}). Gostaria de agendar uma visita e receber a tabela oficial de pré-lançamento.`
    );
    return `https://wa.me/5511999998888?text=${text}`;
  };

  return (
    <section id="cadastro" className="py-20 lg:py-28 bg-[#FDFCF8] text-[#2D2A26] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Value Proposition & Database Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F0F3E8] border border-[#C5CEB0] text-[#4B5320] text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-[#D4A373]" />
              <span>Plantão de Vendas & Pré-Reserva</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1A1816] tracking-tight leading-tight">
              Cadastre seu interesse e garanta prioridade na escolha do lote
            </h2>

            <p className="text-[#5C574F] text-base leading-relaxed">
              Preencha o formulário para receber a tabela completa de valores, book digital de apresentação e agendar uma visita guiada ao terreno com nossa equipe de corretores credenciados.
            </p>

            {/* Supabase Connection Status Card */}
            <div className="p-4 rounded-2xl bg-[#F7F5F0] border border-[#E5E2D9] space-y-2">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <Database className="w-4 h-4 text-[#4B5320]" />
                  <span className="font-semibold text-[#1A1816]">Banco de Dados Supabase:</span>
                </div>
                <button
                  type="button"
                  onClick={onOpenSupabaseConfig}
                  className="text-[#4B5320] hover:text-[#3D441A] font-semibold underline text-[11px]"
                >
                  Configurar
                </button>
              </div>

              <div className="flex items-center gap-2 text-xs text-[#5C574F]">
                <span
                  className={`w-2 h-2 rounded-full ${
                    supabaseConfig.isConnected ? 'bg-[#4B5320] animate-pulse' : 'bg-[#D4A373]'
                  }`}
                />
                <span>
                  {supabaseConfig.isConnected
                    ? 'Sincronização com nuvem Supabase Ativa'
                    : 'Modo Local + Supabase pronto para conectar'}
                </span>
              </div>
              <p className="text-[11px] text-[#7C6A50]">
                Os dados cadastrados são gravados com segurança na tabela <code className="text-[#4B5320] font-mono bg-white px-1.5 py-0.5 rounded border border-[#E5E2D9]">terreno_leads</code>.
              </p>
            </div>

            {/* Benefits Checklist */}
            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#4B5320] shrink-0 mt-0.5" />
                <div className="text-xs text-[#5C574F]">
                  <strong className="text-[#1A1816] block">Condição Especial de Pré-Lançamento</strong>
                  Descontos exclusivos de até 8% para os 20 primeiros compradores cadastrados.
                </div>
              </div>

              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#4B5320] shrink-0 mt-0.5" />
                <div className="text-xs text-[#5C574F]">
                  <strong className="text-[#1A1816] block">Atendimento Consultivo e Sem Pressão</strong>
                  Consultores especializados para tirar dúvidas jurídicas, contratuais e arquitetônicas.
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FileCheck className="w-5 h-5 text-[#4B5320] shrink-0 mt-0.5" />
                <div className="text-xs text-[#5C574F]">
                  <strong className="text-[#1A1816] block">Reserva Garantida por 48 Horas</strong>
                  Tempo para analisar o contrato e a topografia com calma antes de assinar.
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: The Registration Form or Success State */}
          <div className="lg:col-span-7">
            {submissionResult?.success ? (
              /* Success State Screen */
              <div className="bg-white rounded-3xl border border-[#C5CEB0] p-8 sm:p-10 shadow-[0_20px_50px_rgba(75,83,32,0.08)] text-center space-y-6 animate-fade-in">
                <div className="w-16 h-16 rounded-full bg-[#F0F3E8] border border-[#C5CEB0] text-[#4B5320] flex items-center justify-center mx-auto shadow-sm">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#4B5320]">
                    {submissionResult.destination === 'supabase'
                      ? 'Salvo no Supabase com Sucesso!'
                      : 'Cadastro Gravado com Sucesso!'}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#1A1816] mt-1">
                    Parabéns, {submissionResult.lead?.full_name}!
                  </h3>
                  <p className="text-[#5C574F] text-sm mt-3 max-w-md mx-auto">
                    Recebemos seus dados de interesse no loteamento <strong>Reserva Imperial</strong>. Nosso corretor de plantão entrará em contato em breve pelo número <strong>{submissionResult.lead?.phone}</strong>.
                  </p>
                </div>

                {/* Summary Box */}
                <div className="p-4 rounded-2xl bg-[#F7F5F0] border border-[#E5E2D9] text-left text-xs space-y-2 text-[#2D2A26]">
                  <div className="flex justify-between border-b border-[#E5E2D9] pb-2">
                    <span className="text-[#7C6A50]">Lote de Interesse:</span>
                    <strong className="text-[#4B5320]">
                      {submissionResult.lead?.preferred_lot_code || 'Geral'} ({submissionResult.lead?.lot_size_interest})
                    </strong>
                  </div>
                  <div className="flex justify-between border-b border-[#E5E2D9] pb-2">
                    <span className="text-[#7C6A50]">Forma de Pagamento:</span>
                    <span className="font-semibold text-[#1A1816] uppercase">
                      {submissionResult.lead?.payment_method?.replace('_', ' ')}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#7C6A50]">Destino do Banco de Dados:</span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#4B5320]">
                      <Database className="w-3 h-3" />
                      {submissionResult.destination === 'supabase' ? 'Supabase Cloud (terreno_leads)' : 'Banco Local (CRM pronto)'}
                    </span>
                  </div>
                </div>

                {/* Direct Action Buttons */}
                <div className="space-y-3 pt-2">
                  <a
                    href={getWhatsAppDirectUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-4 px-6 rounded-xl bg-[#4B5320] hover:bg-[#3D441A] text-white font-bold text-sm shadow-lg shadow-[#4B5320]/25 transition-all flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>Falar Imediatamente no WhatsApp com Corretor</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="w-full py-3 px-4 rounded-xl bg-[#F7F5F0] hover:bg-[#EBE7DF] text-[#2D2A26] text-xs font-semibold border border-[#E5E2D9] transition-colors flex items-center justify-center gap-2"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Fazer Novo Cadastro / Alterar Dados</span>
                  </button>
                </div>
              </div>
            ) : (
              /* The Form */
              <form
                onSubmit={handleSubmit}
                className="bg-white rounded-3xl border border-[#E5E2D9] p-6 sm:p-8 lg:p-10 shadow-[0_20px_50px_rgba(75,83,32,0.06)] space-y-6"
              >
                {/* Simulation Banner If Attached */}
                {attachedSimulation && (
                  <div className="p-4 rounded-2xl bg-[#F0F3E8] border border-[#C5CEB0] flex items-start gap-3">
                    <Sparkles className="w-5 h-5 text-[#D4A373] shrink-0 mt-0.5" />
                    <div className="text-xs text-[#2D2A26]">
                      <span className="font-bold text-[#4B5320] block">
                        Simulação Financeira Anexada!
                      </span>
                      Lote {attachedSimulation.lotCode} • Entrada de{' '}
                      {attachedSimulation.downPayment.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })} +{' '}
                      {attachedSimulation.installmentsCount}x de{' '}
                      {attachedSimulation.monthlyInstallment.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                    </div>
                  </div>
                )}

                {/* Form Header */}
                <div>
                  <h3 className="text-xl font-serif font-bold text-[#1A1816]">
                    Formulário de Cadastro do Comprador
                  </h3>
                  <p className="text-xs text-[#7C6A50] mt-1">
                    Campos com <span className="text-[#4B5320] font-bold">*</span> são obrigatórios.
                  </p>
                </div>

                {/* Step 1: Personal Contact Info */}
                <div className="space-y-4">
                  {/* Full Name */}
                  <div>
                    <label className="block text-xs font-semibold text-[#1A1816] mb-1.5">
                      Nome Completo <span className="text-[#4B5320]">*</span>
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-[#7C6A50] absolute left-3.5 top-3.5" />
                      <input
                        type="text"
                        required
                        placeholder="Ex: Carlos Eduardo de Oliveira"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full bg-[#FDFCF8] border border-[#E5E2D9] text-[#2D2A26] rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-[#4B5320] font-medium placeholder-[#A8A29E]"
                      />
                    </div>
                  </div>

                  {/* Email & Phone Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#1A1816] mb-1.5">
                        E-mail <span className="text-[#4B5320]">*</span>
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-[#7C6A50] absolute left-3.5 top-3.5" />
                        <input
                          type="email"
                          required
                          placeholder="seu.email@exemplo.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full bg-[#FDFCF8] border border-[#E5E2D9] text-[#2D2A26] rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-[#4B5320] font-medium placeholder-[#A8A29E]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#1A1816] mb-1.5">
                        WhatsApp / Celular <span className="text-[#4B5320]">*</span>
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-[#7C6A50] absolute left-3.5 top-3.5" />
                        <input
                          type="tel"
                          required
                          placeholder="(11) 99999-9999"
                          value={phone}
                          onChange={(e) => setPhone(formatPhone(e.target.value))}
                          className="w-full bg-[#FDFCF8] border border-[#E5E2D9] text-[#2D2A26] rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-[#4B5320] font-medium font-mono placeholder-[#A8A29E]"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Optional CPF for faster reservation */}
                  <div>
                    <label className="block text-xs font-semibold text-[#1A1816] mb-1.5 flex items-center justify-between">
                      <span>CPF (Opcional - Para análise prévia de crédito)</span>
                      <span className="text-[10px] text-[#7C6A50] font-normal">Apenas números</span>
                    </label>
                    <input
                      type="text"
                      placeholder="000.000.000-00"
                      value={cpf}
                      onChange={(e) => setCpf(formatCPF(e.target.value))}
                      className="w-full bg-[#FDFCF8] border border-[#E5E2D9] text-[#2D2A26] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#4B5320] font-mono placeholder-[#A8A29E]"
                    />
                  </div>
                </div>

                {/* Step 2: Lot & Interest Preferences */}
                <div className="pt-4 border-t border-[#E5E2D9] space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Preferred Lot */}
                    <div>
                      <label className="block text-xs font-semibold text-[#1A1816] mb-1.5 flex items-center gap-1">
                        <Building className="w-3.5 h-3.5 text-[#4B5320]" />
                        <span>Lote Específico de Interesse:</span>
                      </label>
                      <select
                        value={preferredLotId}
                        onChange={(e) => setPreferredLotId(e.target.value)}
                        className="w-full bg-[#FDFCF8] border border-[#E5E2D9] text-[#2D2A26] rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-[#4B5320]"
                      >
                        <option value="">Ainda decidindo / Qualquer Lote</option>
                        {LOTS_DATA.map((l) => (
                          <option key={l.id} value={l.id} disabled={l.status === 'vendido'}>
                            Lote {l.code} - {l.area_sqm}m² ({l.block}) {l.status === 'vendido' ? '[Vendido]' : ''}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Desired Area Size */}
                    <div>
                      <label className="block text-xs font-semibold text-[#1A1816] mb-1.5">
                        Metragem Desejada:
                      </label>
                      <select
                        value={lotSizeInterest}
                        onChange={(e) => setLotSizeInterest(e.target.value)}
                        className="w-full bg-[#FDFCF8] border border-[#E5E2D9] text-[#2D2A26] rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-[#4B5320]"
                      >
                        <option value="360m² a 450m²">360m² a 450m² (Padrão)</option>
                        <option value="500m² a 650m²">500m² a 650m² (Orla / Bosque)</option>
                        <option value="700m² a 1.000m²">700m² a 1.000m² (Chácara / Mirante)</option>
                        <option value="Multi-lotes (Investidor)">Mais de 1 lote (Investimento)</option>
                      </select>
                    </div>
                  </div>

                  {/* Payment Preference & Contact Time */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#1A1816] mb-1.5 flex items-center gap-1">
                        <CreditCard className="w-3.5 h-3.5 text-[#4B5320]" />
                        <span>Forma de Pagamento Preferida:</span>
                      </label>
                      <select
                        value={paymentMethod}
                        onChange={(e) => setPaymentMethod(e.target.value as Lead['payment_method'])}
                        className="w-full bg-[#FDFCF8] border border-[#E5E2D9] text-[#2D2A26] rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-[#4B5320]"
                      >
                        <option value="parcelamento_direto">Parcelamento Direto em até 120x</option>
                        <option value="a_vista">À Vista (com Desconto Especial)</option>
                        <option value="financiamento_bancario">Financiamento Caixa / Bancos</option>
                        <option value="consorcio">Carta de Consórcio Imobiliário</option>
                        <option value="estudo_propostas">Estudo com Veículo na Entrada</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#1A1816] mb-1.5 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#D4A373]" />
                        <span>Melhor Horário para Contato:</span>
                      </label>
                      <select
                        value={contactTime}
                        onChange={(e) => setContactTime(e.target.value as Lead['preferred_contact_time'])}
                        className="w-full bg-[#FDFCF8] border border-[#E5E2D9] text-[#2D2A26] rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-[#4B5320]"
                      >
                        <option value="whatsapp">WhatsApp a qualquer momento</option>
                        <option value="manha">Manhã (08h às 12h)</option>
                        <option value="tarde">Tarde (13h às 18h)</option>
                        <option value="noite">Noite (18h às 21h)</option>
                        <option value="qualquer">Ligação a qualquer horário</option>
                      </select>
                    </div>
                  </div>

                  {/* Message Field */}
                  <div>
                    <label className="block text-xs font-semibold text-[#1A1816] mb-1.5 flex items-center gap-1">
                      <MessageSquare className="w-3.5 h-3.5 text-[#7C6A50]" />
                      <span>Mensagem ou Dúvidas Adicionais (Opcional):</span>
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Ex: Gostaria de saber mais sobre a quadra B e possibilidade de dar um Corolla como parte da entrada..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full bg-[#FDFCF8] border border-[#E5E2D9] text-[#2D2A26] rounded-xl p-3 text-sm focus:outline-none focus:border-[#4B5320] resize-none placeholder-[#A8A29E]"
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 px-6 rounded-xl bg-[#4B5320] hover:bg-[#3D441A] text-white font-bold text-base shadow-lg shadow-[#4B5320]/25 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <RefreshCw className="w-5 h-5 animate-spin" />
                        <span>Enviando e Gravando no Banco...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        <span>Confirmar Cadastro e Enviar Proposta</span>
                      </>
                    )}
                  </button>
                  <p className="text-[11px] text-[#7C6A50] text-center mt-3">
                    Seus dados estão protegidos conforme a LGPD e serão utilizados exclusivamente para atendimento da loteadora Reserva Imperial.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
