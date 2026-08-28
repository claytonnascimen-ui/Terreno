import React, { useState } from 'react';
import {
  Palmtree,
  ShieldCheck,
  Zap,
  Trees,
  Waves,
  UtensilsCrossed,
  Sparkles,
  CheckCircle,
} from 'lucide-react';
import { Amenity } from '../types';
import { AMENITIES_DATA } from '../data/amenitiesData';

export const InfrastructureShowcase: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'todos' | Amenity['category']>('todos');
  const [selectedAmenity, setSelectedAmenity] = useState<Amenity | null>(null);

  const filteredAmenities = AMENITIES_DATA.filter((item) => {
    if (activeCategory === 'todos') return true;
    return item.category === activeCategory;
  });

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Waves':
        return <Waves className="w-5 h-5 text-[#2C5D75]" />;
      case 'Palmtree':
        return <Palmtree className="w-5 h-5 text-[#4B5320]" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5 text-[#4B5320]" />;
      case 'Zap':
        return <Zap className="w-5 h-5 text-[#D4A373]" />;
      case 'UtensilsCrossed':
        return <UtensilsCrossed className="w-5 h-5 text-[#9C6628]" />;
      case 'Trees':
        return <Trees className="w-5 h-5 text-[#4B5320]" />;
      default:
        return <Sparkles className="w-5 h-5 text-[#4B5320]" />;
    }
  };

  return (
    <section id="lazer" className="py-20 lg:py-28 bg-[#F7F5F0] text-[#2D2A26] border-t border-[#E5E2D9] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F0F3E8] border border-[#C5CEB0] text-[#4B5320] text-xs font-semibold mb-3">
            <Palmtree className="w-3.5 h-3.5" />
            <span>Infraestrutura & Clube Exclusivo</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#1A1816] tracking-tight">
            Mais de 30 itens de lazer e infraestrutura premium
          </h2>
          <p className="mt-4 text-[#5C574F] text-base sm:text-lg">
            Um projeto concebido para proporcionar segurança máxima, contato genuíno com a natureza e qualidade de vida inigualável para toda a sua família.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {[
            { id: 'todos', label: 'Todos os Diferenciais' },
            { id: 'lazer', label: 'Esporte & Clube' },
            { id: 'natureza', label: 'Natureza & Lago' },
            { id: 'seguranca', label: 'Segurança Inteligente' },
            { id: 'infraestrutura', label: 'Infraestrutura Urbana' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveCategory(tab.id as typeof activeCategory)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeCategory === tab.id
                  ? 'bg-[#4B5320] text-white shadow-md shadow-[#4B5320]/20'
                  : 'bg-white text-[#5C574F] border border-[#E5E2D9] hover:text-[#2D2A26] hover:bg-[#FDFCF8]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Amenity Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAmenities.map((amenity) => (
            <div
              key={amenity.id}
              onClick={() => setSelectedAmenity(amenity)}
              className="bg-white rounded-3xl border border-[#E5E2D9] overflow-hidden hover:border-[#4B5320]/40 transition-all group cursor-pointer shadow-[0_10px_30px_rgba(75,83,32,0.04)] flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={amenity.image}
                    alt={amenity.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3 p-2 rounded-xl bg-white/95 border border-[#E5E2D9] shadow-sm">
                    {getIcon(amenity.icon)}
                  </div>
                </div>

                <div className="p-6">
                  <span className="text-[11px] font-semibold text-[#4B5320] uppercase tracking-wider block">
                    {amenity.subtitle}
                  </span>
                  <h3 className="text-xl font-serif font-bold text-[#1A1816] mt-1">
                    {amenity.title}
                  </h3>
                  <p className="text-xs text-[#5C574F] mt-2 leading-relaxed">
                    {amenity.description}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0">
                <div className="flex items-center gap-1.5 text-xs text-[#4B5320] font-semibold group-hover:translate-x-1 transition-transform">
                  <span>Ver Detalhes do Projeto</span>
                  <span>→</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Highlights Strip */}
        <div className="mt-12 p-6 rounded-3xl bg-white border border-[#E5E2D9] shadow-sm grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          <div className="flex flex-col items-center">
            <CheckCircle className="w-5 h-5 text-[#4B5320] mb-2" />
            <span className="text-xs sm:text-sm font-bold text-[#1A1816]">Rede de Água e Esgoto</span>
            <span className="text-[11px] text-[#7C6A50]">Estação de tratamento própria</span>
          </div>

          <div className="flex flex-col items-center">
            <CheckCircle className="w-5 h-5 text-[#4B5320] mb-2" />
            <span className="text-xs sm:text-sm font-bold text-[#1A1816]">Asfalto Intertravado</span>
            <span className="text-[11px] text-[#7C6A50]">Piso drenante e sustentável</span>
          </div>

          <div className="flex flex-col items-center">
            <CheckCircle className="w-5 h-5 text-[#4B5320] mb-2" />
            <span className="text-xs sm:text-sm font-bold text-[#1A1816]">Energia Solar</span>
            <span className="text-[11px] text-[#7C6A50]">Para todas as áreas comuns</span>
          </div>

          <div className="flex flex-col items-center">
            <CheckCircle className="w-5 h-5 text-[#4B5320] mb-2" />
            <span className="text-xs sm:text-sm font-bold text-[#1A1816]">Iluminação LED</span>
            <span className="text-[11px] text-[#7C6A50]">Postes inteligentes e econômicos</span>
          </div>
        </div>
      </div>

      {/* Modal Details if Selected */}
      {selectedAmenity && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-[#E5E2D9] rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl animate-fade-in">
            <div className="relative aspect-video">
              <img
                src={selectedAmenity.image}
                alt={selectedAmenity.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedAmenity(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80"
              >
                ✕
              </button>
            </div>
            <div className="p-6 sm:p-8 space-y-4">
              <span className="text-xs font-semibold text-[#4B5320] uppercase tracking-wider">
                {selectedAmenity.subtitle}
              </span>
              <h3 className="text-2xl font-serif font-bold text-[#1A1816]">
                {selectedAmenity.title}
              </h3>
              <p className="text-[#5C574F] text-sm leading-relaxed">
                {selectedAmenity.description}
              </p>
              <div className="pt-4 border-t border-[#E5E2D9] flex justify-end">
                <button
                  onClick={() => setSelectedAmenity(null)}
                  className="px-6 py-2.5 rounded-xl bg-[#4B5320] hover:bg-[#3D441A] text-white font-semibold text-xs shadow-md"
                >
                  Fechar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
