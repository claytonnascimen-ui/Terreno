import React from 'react';
import {
  MapPin,
  Car,
  Clock,
  Compass,
  Building,
  GraduationCap,
  HeartPulse,
  ShoppingBag,
  Plane,
} from 'lucide-react';

export const LocationSection: React.FC = () => {
  const pointsOfInterest = [
    {
      icon: <ShoppingBag className="w-4 h-4 text-[#4B5320]" />,
      title: 'Shopping Center & Alta Gastronomia',
      time: '12 minutos',
      distance: '9,5 km',
    },
    {
      icon: <HeartPulse className="w-4 h-4 text-[#A84A4A]" />,
      title: 'Hospital Unimed & Centros Médicos',
      time: '15 minutos',
      distance: '11 km',
    },
    {
      icon: <GraduationCap className="w-4 h-4 text-[#D4A373]" />,
      title: 'Colégio Bilíngue & Universidades',
      time: '08 minutos',
      distance: '5,2 km',
    },
    {
      icon: <Building className="w-4 h-4 text-[#4B5320]" />,
      title: 'Supermercado Pão de Açúcar & Farmácia',
      time: '06 minutos',
      distance: '4,0 km',
    },
    {
      icon: <Plane className="w-4 h-4 text-[#7C6A50]" />,
      title: 'Aeroporto Internacional',
      time: '35 minutos',
      distance: '38 km',
    },
    {
      icon: <Car className="w-4 h-4 text-[#4B5320]" />,
      title: 'Acesso Direto à Rodovia Duplicada',
      time: '03 minutos',
      distance: '1,8 km',
    },
  ];

  return (
    <section id="localizacao" className="py-20 lg:py-28 bg-[#FDFCF8] text-[#2D2A26] border-t border-[#E5E2D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left info column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F0F3E8] border border-[#C5CEB0] text-[#4B5320] text-xs font-semibold">
              <MapPin className="w-3.5 h-3.5" />
              <span>Localização Privilegiada & Valorização Garantida</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1A1816] tracking-tight leading-tight">
              A tranquilidade do campo a poucos minutos de tudo
            </h2>

            <p className="text-[#5C574F] text-base leading-relaxed">
              Situado no principal vetor de crescimento e valorização imobiliária da região metropolitana. Acesso totalmente asfaltado por rodovia duplicada, sem trânsito e sem pedágios urbanos.
            </p>

            {/* POI Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {pointsOfInterest.map((poi, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-2xl bg-white border border-[#E5E2D9] flex items-start gap-3 shadow-sm"
                >
                  <div className="p-2 rounded-xl bg-[#F0F3E8] border border-[#C5CEB0] shrink-0">
                    {poi.icon}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#1A1816] leading-tight">
                      {poi.title}
                    </h4>
                    <div className="flex items-center gap-2 mt-1 text-[11px] text-[#4B5320] font-semibold">
                      <Clock className="w-3 h-3" />
                      <span>{poi.time}</span>
                      <span className="text-[#A8A29E]">•</span>
                      <span className="text-[#7C6A50] font-normal">{poi.distance}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-2xl bg-[#F0F3E8] border border-[#C5CEB0] text-xs text-[#2D2A26]">
              <strong className="text-[#4B5320] block mb-1">Endereço do Plantão de Vendas:</strong>
              Rodovia dos Bandeirantes, Km 48,5 - Entrada Reserva Imperial. Atendimento diário das 08h às 18h (inclusive sábados, domingos e feriados).
            </div>
          </div>

          {/* Right Map Visual Simulation Card */}
          <div className="lg:col-span-6 bg-white rounded-3xl p-6 border border-[#E5E2D9] shadow-[0_20px_50px_rgba(75,83,32,0.06)] relative overflow-hidden">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#E5E2D9]">
              <img
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80"
                alt="Mapa da Região"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

              {/* Pin Indicator */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center animate-bounce">
                <div className="px-3 py-1.5 rounded-xl bg-[#4B5320] text-white text-xs font-bold shadow-xl border border-[#3D441A] flex items-center gap-1.5">
                  <Compass className="w-4 h-4" />
                  <span>Reserva Imperial</span>
                </div>
                <div className="w-4 h-4 bg-[#4B5320] rotate-45 -mt-2 border-r border-b border-[#3D441A]" />
              </div>

              {/* Proximity pills */}
              <div className="absolute bottom-4 left-4 right-4 flex justify-between gap-2 text-[10px]">
                <span className="px-2.5 py-1 rounded-lg bg-white/95 text-[#1A1816] font-semibold border border-[#E5E2D9] backdrop-blur-md shadow-sm">
                  Região Nobre
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-[#4B5320] text-white font-semibold shadow-sm backdrop-blur-md">
                  Vetor de Alta Valorização
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
