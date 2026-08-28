import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, MessageCircle } from 'lucide-react';
import { FAQ_DATA } from '../data/amenitiesData';

export const FAQSection: React.FC<{ onOpenRegister: () => void }> = ({ onOpenRegister }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-20 lg:py-28 bg-[#F7F5F0] text-[#2D2A26] border-t border-[#E5E2D9]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F0F3E8] border border-[#C5CEB0] text-[#4B5320] text-xs font-semibold mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Tire Suas Dúvidas</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1A1816] tracking-tight">
            Perguntas Frequentes dos Compradores
          </h2>
          <p className="mt-4 text-[#5C574F] text-base">
            Esclarecemos os principais tópicos sobre documentação, financiamento e regulamento construtivo.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQ_DATA.map((faq, idx) => (
            <div
              key={faq.id}
              className="bg-white rounded-2xl border border-[#E5E2D9] overflow-hidden transition-colors shadow-sm"
            >
              <button
                onClick={() => toggle(idx)}
                className="w-full p-5 text-left flex items-center justify-between gap-4 hover:text-[#4B5320] transition-colors"
              >
                <span className="font-serif font-semibold text-base sm:text-lg text-[#1A1816]">
                  {faq.question}
                </span>
                {openIndex === idx ? (
                  <ChevronUp className="w-5 h-5 text-[#4B5320] shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-[#7C6A50] shrink-0" />
                )}
              </button>

              {openIndex === idx && (
                <div className="px-5 pb-5 text-sm text-[#5C574F] leading-relaxed border-t border-[#E5E2D9] pt-3 animate-fade-in">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Need more help CTA card */}
        <div className="mt-10 p-6 rounded-2xl bg-[#F0F3E8] border border-[#C5CEB0] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h4 className="font-serif font-bold text-[#1A1816] text-base">Ainda ficou com alguma dúvida?</h4>
            <p className="text-xs text-[#5C574F] mt-0.5">
              Nossa equipe de consultores jurídicos e comerciais está pronta para te atender.
            </p>
          </div>

          <button
            onClick={onOpenRegister}
            className="px-5 py-2.5 rounded-xl bg-[#4B5320] hover:bg-[#3D441A] text-white text-xs font-bold transition-all shadow-md shadow-[#4B5320]/20 flex items-center gap-2 shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Falar com Consultor</span>
          </button>
        </div>
      </div>
    </section>
  );
};
