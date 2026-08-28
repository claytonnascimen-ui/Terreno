import React, { useState } from 'react';
import { MessageCircle, X, Sparkles, Send } from 'lucide-react';

interface FloatingWhatsAppProps {
  onOpenRegister: () => void;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({ onOpenRegister }) => {
  const [isOpen, setIsOpen] = useState(false);

  const predefinedQuestions = [
    'Qual o valor da entrada dos lotes de 360m²?',
    'Como funciona o parcelamento direto em 120x?',
    'Gostaria de agendar uma visita ao terreno neste fim de semana.',
    'Vocês aceitam veículo como parte do pagamento?',
  ];

  const handleQuickQuestion = (question: string) => {
    const text = encodeURIComponent(
      `Olá! Estou no site Reserva Imperial e gostaria de tirar uma dúvida: "${question}"`
    );
    window.open(`https://wa.me/5511999998888?text=${text}`, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {/* Floating Chat Popover */}
      {isOpen && (
        <div className="mb-3 w-80 bg-stone-900 border border-stone-800 rounded-3xl p-4 shadow-2xl animate-fade-in text-stone-100">
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-stone-800">
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-emerald-700 flex items-center justify-center text-white font-bold text-sm">
                  RI
                </div>
                <span className="w-3 h-3 rounded-full bg-emerald-400 border-2 border-stone-900 absolute bottom-0 right-0" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-stone-100 leading-tight">
                  Plantão Reserva Imperial
                </h4>
                <span className="text-[10px] text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Corretor Online Agora
                </span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="w-6 h-6 rounded-full text-stone-400 hover:text-white flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body message */}
          <div className="my-3 text-xs text-stone-300 p-3 rounded-2xl bg-stone-950/80 border border-stone-800 leading-relaxed">
            Olá! Seja bem-vindo ao Reserva Imperial. Como posso te ajudar a escolher o melhor lote hoje?
          </div>

          {/* Quick options */}
          <div className="space-y-1.5">
            <span className="text-[10px] uppercase font-bold text-stone-400 block px-1">
              Perguntas Rápidas:
            </span>
            {predefinedQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleQuickQuestion(q)}
                className="w-full text-left p-2 rounded-xl bg-stone-950 hover:bg-emerald-950/60 border border-stone-800 hover:border-emerald-700/60 text-[11px] text-stone-200 transition-colors flex items-center justify-between gap-1 group"
              >
                <span className="line-clamp-1">{q}</span>
                <Send className="w-3 h-3 text-stone-500 group-hover:text-emerald-400 shrink-0" />
              </button>
            ))}
          </div>

          {/* Form button */}
          <div className="mt-3 pt-2 border-t border-stone-800">
            <button
              onClick={() => {
                setIsOpen(false);
                onOpenRegister();
              }}
              className="w-full py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold text-center transition-colors"
            >
              Preencher Cadastro Completo
            </button>
          </div>
        </div>
      )}

      {/* Floating Action Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-2xl shadow-emerald-950 flex items-center justify-center transition-all transform hover:scale-105 relative group border-2 border-emerald-400/40"
        title="Atendimento pelo WhatsApp"
      >
        <MessageCircle className="w-7 h-7" />
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500 border border-stone-900" />
        </span>
      </button>
    </div>
  );
};
