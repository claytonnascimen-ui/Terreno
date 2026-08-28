import React, { useState } from 'react';
import {
  Compass,
  Check,
  Eye,
  Maximize2,
  Sun,
  Mountain,
  Tag,
  Calculator,
  ArrowRight,
  Filter,
  CheckCircle2,
  Clock,
  Ban,
  Sparkles,
} from 'lucide-react';
import { Lot, LotStatus } from '../types';
import { LOTS_DATA } from '../data/lotsData';

interface InteractiveMasterplanProps {
  onSelectLotForInterest: (lot: Lot) => void;
  onSelectLotForSimulation: (lot: Lot) => void;
}

export const InteractiveMasterplan: React.FC<InteractiveMasterplanProps> = ({
  onSelectLotForInterest,
  onSelectLotForSimulation,
}) => {
  const [selectedQuadra, setSelectedQuadra] = useState<string>('todas');
  const [statusFilter, setStatusFilter] = useState<string>('todos');
  const [activeLot, setActiveLot] = useState<Lot | null>(LOTS_DATA[0]);
  const [viewMode, setViewMode] = useState<'mapa' | 'grade'>('mapa');

  // Filter lots
  const filteredLots = LOTS_DATA.filter((lot) => {
    if (selectedQuadra !== 'todas' && !lot.block.toLowerCase().includes(selectedQuadra.toLowerCase())) {
      return false;
    }
    if (statusFilter !== 'todos' && lot.status !== statusFilter) {
      return false;
    }
    return true;
  });

  const getStatusColor = (status: LotStatus) => {
    switch (status) {
      case 'disponivel':
        return 'bg-[#F0F3E8] border-[#C5CEB0] text-[#4B5320] hover:bg-[#E2E8D5]';
      case 'reservado':
        return 'bg-[#FDF6EC] border-[#E8D5BC] text-[#9C6628] hover:bg-[#F9ECCF]';
      case 'vendido':
        return 'bg-[#F2EFE9] border-[#DBD5CB] text-[#8C827A] cursor-not-allowed opacity-80';
    }
  };

  const getStatusBadge = (status: LotStatus) => {
    switch (status) {
      case 'disponivel':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#F0F3E8] text-[#4B5320] border border-[#C5CEB0]">
            <CheckCircle2 className="w-3 h-3" /> Disponível
          </span>
        );
      case 'reservado':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#FDF6EC] text-[#9C6628] border border-[#E8D5BC]">
            <Clock className="w-3 h-3" /> Reservado
          </span>
        );
      case 'vendido':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#F2EFE9] text-[#8C827A] border border-[#DBD5CB]">
            <Ban className="w-3 h-3" /> Vendido
          </span>
        );
    }
  };

  return (
    <section id="lotes" className="py-20 lg:py-28 bg-[#F7F5F0] text-[#2D2A26] border-t border-[#E5E2D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F0F3E8] border border-[#C5CEB0] text-[#4B5320] text-xs font-semibold mb-3">
            <Compass className="w-3.5 h-3.5" />
            <span>Masterplan & Disponibilidade em Tempo Real</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#1A1816] tracking-tight">
            Escolha o terreno ideal para a sua futura residência
          </h2>
          <p className="mt-4 text-[#5C574F] text-base sm:text-lg">
            Navegue pelo mapa das quadras ou visualize o catálogo detalhado com topografia, dimensões e valores de pré-lançamento.
          </p>
        </div>

        {/* Filter Toolbar & View Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white border border-[#E5E2D9] mb-8 shadow-sm">
          {/* Quadra Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-[#7C6A50] flex items-center gap-1 mr-1">
              <Filter className="w-3.5 h-3.5 text-[#4B5320]" /> Quadra:
            </span>
            {[
              { id: 'todas', label: 'Todas as Quadras' },
              { id: 'bosque', label: 'Quadra A (Bosque)' },
              { id: 'lago', label: 'Quadra B (Orla do Lago)' },
              { id: 'boulevard', label: 'Quadra C (Boulevard)' },
              { id: 'mirante', label: 'Quadra D (Mirante)' },
            ].map((q) => (
              <button
                key={q.id}
                onClick={() => setSelectedQuadra(q.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                  selectedQuadra === q.id
                    ? 'bg-[#4B5320] text-white font-semibold shadow-sm'
                    : 'bg-[#F7F5F0] text-[#5C574F] hover:bg-[#EBE7DF] hover:text-[#2D2A26]'
                }`}
              >
                {q.label}
              </button>
            ))}
          </div>

          {/* Status Filter & View Toggle */}
          <div className="flex items-center gap-3">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-[#FDFCF8] border border-[#E5E2D9] text-[#2D2A26] text-xs rounded-xl px-3 py-1.5 focus:outline-none focus:border-[#4B5320]"
            >
              <option value="todos">Todos os Status</option>
              <option value="disponivel">Apenas Disponíveis</option>
              <option value="reservado">Reservados</option>
              <option value="vendido">Vendidos</option>
            </select>

            <div className="flex items-center bg-[#F7F5F0] rounded-xl p-0.5 border border-[#E5E2D9]">
              <button
                onClick={() => setViewMode('mapa')}
                className={`px-3 py-1 text-xs font-medium rounded-lg transition-colors ${
                  viewMode === 'mapa' ? 'bg-[#4B5320] text-white font-semibold' : 'text-[#7C6A50] hover:text-[#2D2A26]'
                }`}
              >
                Mapa
              </button>
              <button
                onClick={() => setViewMode('grade')}
                className={`px-3 py-1 text-xs font-medium rounded-lg transition-colors ${
                  viewMode === 'grade' ? 'bg-[#4B5320] text-white font-semibold' : 'text-[#7C6A50] hover:text-[#2D2A26]'
                }`}
              >
                Lista ({filteredLots.length})
              </button>
            </div>
          </div>
        </div>

        {/* VIEW MODE 1: Interactive SVG Masterplan */}
        {viewMode === 'mapa' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Masterplan Map Canvas */}
            <div className="lg:col-span-8 bg-white rounded-3xl p-6 border border-[#E5E2D9] shadow-[0_20px_50px_rgba(75,83,32,0.05)] relative overflow-hidden">
              {/* Map Header / Legend */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-[#E5E2D9] text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-[#1A1816]">Mapa Esquemático do Loteamento</span>
                  <span className="text-[#7C6A50] hidden sm:inline">(Clique em um lote para inspecionar)</span>
                </div>
                <div className="flex items-center gap-4 text-[11px]">
                  <span className="flex items-center gap-1.5 text-[#4B5320] font-medium">
                    <span className="w-2.5 h-2.5 rounded-sm bg-[#4B5320] inline-block" /> Disponível
                  </span>
                  <span className="flex items-center gap-1.5 text-[#9C6628] font-medium">
                    <span className="w-2.5 h-2.5 rounded-sm bg-[#D4A373] inline-block" /> Reservado
                  </span>
                  <span className="flex items-center gap-1.5 text-[#8C827A] font-medium">
                    <span className="w-2.5 h-2.5 rounded-sm bg-[#A8A294] inline-block" /> Vendido
                  </span>
                </div>
              </div>

              {/* Masterplan Visual Canvas Container */}
              <div className="relative w-full rounded-2xl bg-[#FDFCF8] p-4 border border-[#E5E2D9] overflow-x-auto min-h-[440px]">
                {/* Visual landmark indicators */}
                <div className="absolute top-4 right-4 px-3 py-1.5 rounded-xl bg-[#F0F3E8] border border-[#C5CEB0] text-[#4B5320] text-[11px] font-semibold flex items-center gap-1.5 shadow-sm z-10">
                  <Sparkles className="w-3.5 h-3.5 text-[#D4A373]" />
                  <span>Reserva Ecológica (80.000m²)</span>
                </div>

                <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-xl bg-[#F0F4F8] border border-[#BFD5E2] text-[#2C5D75] text-[11px] font-semibold flex items-center gap-1.5 shadow-sm z-10">
                  <span>Lago Natural com Píer & Deck</span>
                </div>

                <div className="absolute top-4 left-4 px-3 py-1.5 rounded-xl bg-white border border-[#E5E2D9] text-[#5C574F] text-[11px] font-medium flex items-center gap-1.5 shadow-sm z-10">
                  <span>Portaria Principal 24h & Boulevard</span>
                </div>

                {/* The Grid Blocks */}
                <div className="pt-12 pb-12 space-y-6">
                  {/* Block A */}
                  <div className="p-4 rounded-2xl bg-[#F7F5F0] border border-[#E5E2D9]">
                    <div className="flex items-center justify-between mb-3 text-xs">
                      <span className="font-semibold text-[#4B5320] flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[#4B5320]" />
                        QUADRA A — Setor Bosque Preservado
                      </span>
                      <span className="text-[#7C6A50] text-[11px] font-mono">420m² a 560m²</span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {LOTS_DATA.filter((l) => l.block.includes('Quadra A')).map((lot) => (
                        <button
                          key={lot.id}
                          onClick={() => setActiveLot(lot)}
                          className={`p-3 rounded-xl border text-left transition-all relative ${
                            activeLot?.id === lot.id
                              ? 'ring-2 ring-[#4B5320] shadow-md scale-[1.02] z-10 ' + getStatusColor(lot.status)
                              : getStatusColor(lot.status)
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold font-mono tracking-wider">{lot.code}</span>
                            <span className="text-[10px] font-semibold uppercase">{lot.status === 'disponivel' ? 'Livre' : lot.status}</span>
                          </div>
                          <div className="mt-1 text-sm font-bold">{lot.area_sqm} m²</div>
                          <div className="text-[11px] opacity-90 font-medium">R$ {(lot.price / 1000).toFixed(0)}k</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Block B */}
                  <div className="p-4 rounded-2xl bg-[#F7F5F0] border border-[#E5E2D9]">
                    <div className="flex items-center justify-between mb-3 text-xs">
                      <span className="font-semibold text-[#2C5D75] flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[#2C5D75]" />
                        QUADRA B — Orla do Lago & Náutica
                      </span>
                      <span className="text-[#7C6A50] text-[11px] font-mono">600m² a 780m²</span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {LOTS_DATA.filter((l) => l.block.includes('Quadra B')).map((lot) => (
                        <button
                          key={lot.id}
                          onClick={() => setActiveLot(lot)}
                          className={`p-3 rounded-xl border text-left transition-all relative ${
                            activeLot?.id === lot.id
                              ? 'ring-2 ring-[#4B5320] shadow-md scale-[1.02] z-10 ' + getStatusColor(lot.status)
                              : getStatusColor(lot.status)
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold font-mono tracking-wider">{lot.code}</span>
                            <span className="text-[10px] font-semibold uppercase">{lot.status === 'disponivel' ? 'Livre' : lot.status}</span>
                          </div>
                          <div className="mt-1 text-sm font-bold">{lot.area_sqm} m²</div>
                          <div className="text-[11px] opacity-90 font-medium">R$ {(lot.price / 1000).toFixed(0)}k</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Block C */}
                  <div className="p-4 rounded-2xl bg-[#F7F5F0] border border-[#E5E2D9]">
                    <div className="flex items-center justify-between mb-3 text-xs">
                      <span className="font-semibold text-[#9C6628] flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[#9C6628]" />
                        QUADRA C — Boulevard Central & Clube
                      </span>
                      <span className="text-[#7C6A50] text-[11px] font-mono">360m² a 480m²</span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {LOTS_DATA.filter((l) => l.block.includes('Quadra C')).map((lot) => (
                        <button
                          key={lot.id}
                          onClick={() => setActiveLot(lot)}
                          className={`p-3 rounded-xl border text-left transition-all relative ${
                            activeLot?.id === lot.id
                              ? 'ring-2 ring-[#4B5320] shadow-md scale-[1.02] z-10 ' + getStatusColor(lot.status)
                              : getStatusColor(lot.status)
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold font-mono tracking-wider">{lot.code}</span>
                            <span className="text-[10px] font-semibold uppercase">{lot.status === 'disponivel' ? 'Livre' : lot.status}</span>
                          </div>
                          <div className="mt-1 text-sm font-bold">{lot.area_sqm} m²</div>
                          <div className="text-[11px] opacity-90 font-medium">R$ {(lot.price / 1000).toFixed(0)}k</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Block D */}
                  <div className="p-4 rounded-2xl bg-[#F7F5F0] border border-[#E5E2D9]">
                    <div className="flex items-center justify-between mb-3 text-xs">
                      <span className="font-semibold text-[#7C6A50] flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[#7C6A50]" />
                        QUADRA D — Mirante da Serra & Chácaras
                      </span>
                      <span className="text-[#7C6A50] text-[11px] font-mono">600m² a 1.000m²</span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {LOTS_DATA.filter((l) => l.block.includes('Quadra D')).map((lot) => (
                        <button
                          key={lot.id}
                          onClick={() => setActiveLot(lot)}
                          className={`p-3 rounded-xl border text-left transition-all relative ${
                            activeLot?.id === lot.id
                              ? 'ring-2 ring-[#4B5320] shadow-md scale-[1.02] z-10 ' + getStatusColor(lot.status)
                              : getStatusColor(lot.status)
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold font-mono tracking-wider">{lot.code}</span>
                            <span className="text-[10px] font-semibold uppercase">{lot.status === 'disponivel' ? 'Livre' : lot.status}</span>
                          </div>
                          <div className="mt-1 text-sm font-bold">{lot.area_sqm} m²</div>
                          <div className="text-[11px] opacity-90 font-medium">R$ {(lot.price / 1000).toFixed(0)}k</div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Lot Detail Inspector Sidebar */}
            <div className="lg:col-span-4 sticky top-24">
              {activeLot ? (
                <div className="bg-white rounded-3xl p-6 border border-[#E5E2D9] shadow-[0_20px_50px_rgba(75,83,32,0.05)] space-y-5">
                  {/* Photo with Overlay Badges */}
                  <div className="relative rounded-2xl overflow-hidden aspect-video border border-[#E5E2D9]">
                    <img
                      src={activeLot.image}
                      alt={`Lote ${activeLot.code}`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute top-3 left-3">
                      <span className="px-3 py-1 rounded-xl bg-white/95 text-[#1A1816] font-mono text-sm font-bold border border-[#E5E2D9] shadow-sm">
                        Lote {activeLot.code}
                      </span>
                    </div>
                    <div className="absolute top-3 right-3">{getStatusBadge(activeLot.status)}</div>
                    <div className="absolute bottom-3 left-3 right-3">
                      <span className="text-xs text-white font-medium line-clamp-1 drop-shadow">
                        {activeLot.highlight}
                      </span>
                    </div>
                  </div>

                  {/* Title and Block */}
                  <div>
                    <span className="text-xs font-semibold text-[#4B5320] uppercase tracking-wider block">
                      {activeLot.block}
                    </span>
                    <div className="flex items-baseline justify-between mt-1">
                      <h3 className="text-2xl font-serif font-bold text-[#1A1816]">
                        {activeLot.area_sqm} m²
                      </h3>
                      <div className="text-right">
                        <span className="text-xs text-[#7C6A50] block">Valor à vista ou financiado:</span>
                        <span className="text-xl font-bold text-[#4B5320]">
                          {activeLot.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Specifications Grid */}
                  <div className="grid grid-cols-2 gap-2.5 p-3 rounded-2xl bg-[#F7F5F0] border border-[#E5E2D9] text-xs">
                    <div className="flex items-center gap-2 text-[#2D2A26]">
                      <Maximize2 className="w-3.5 h-3.5 text-[#4B5320] shrink-0" />
                      <div>
                        <span className="text-[10px] text-[#7C6A50] block">Dimensões</span>
                        <span className="font-medium">{activeLot.dimensions}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-[#2D2A26]">
                      <Mountain className="w-3.5 h-3.5 text-[#4B5320] shrink-0" />
                      <div>
                        <span className="text-[10px] text-[#7C6A50] block">Topografia</span>
                        <span className="font-medium">{activeLot.topography}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-[#2D2A26]">
                      <Sun className="w-3.5 h-3.5 text-[#D4A373] shrink-0" />
                      <div>
                        <span className="text-[10px] text-[#7C6A50] block">Incidência Solar</span>
                        <span className="font-medium">{activeLot.sunlight}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-[#2D2A26]">
                      <Tag className="w-3.5 h-3.5 text-[#5B6D36] shrink-0" />
                      <div>
                        <span className="text-[10px] text-[#7C6A50] block">Entrada Mínima (10%)</span>
                        <span className="font-bold text-[#4B5320]">
                          {activeLot.down_payment_min.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Features List */}
                  <div className="space-y-1.5">
                    <span className="text-xs font-semibold text-[#1A1816] block">Diferenciais do Lote:</span>
                    {activeLot.features.map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-[#5C574F]">
                        <Check className="w-3.5 h-3.5 text-[#4B5320] shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-2.5 pt-2 border-t border-[#E5E2D9]">
                    <button
                      onClick={() => onSelectLotForInterest(activeLot)}
                      disabled={activeLot.status === 'vendido'}
                      className={`w-full py-3 px-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all ${
                        activeLot.status === 'vendido'
                          ? 'bg-[#F2EFE9] text-[#8C827A] border border-[#DBD5CB] cursor-not-allowed'
                          : 'bg-[#4B5320] hover:bg-[#3D441A] text-white shadow-md shadow-[#4B5320]/20 transform hover:-translate-y-0.5'
                      }`}
                    >
                      <span>
                        {activeLot.status === 'vendido'
                          ? 'Lote Indisponível'
                          : `Cadastrar Interesse no Lote ${activeLot.code}`}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => onSelectLotForSimulation(activeLot)}
                      className="w-full py-2.5 px-4 rounded-xl bg-[#F0F3E8] hover:bg-[#E2E8D5] text-[#4B5320] text-xs font-semibold border border-[#C5CEB0] transition-colors flex items-center justify-center gap-2"
                    >
                      <Calculator className="w-4 h-4 text-[#D4A373]" />
                      <span>Simular Parcelamento deste Lote</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-3xl p-8 border border-[#E5E2D9] text-center text-[#7C6A50] shadow-sm">
                  <Compass className="w-10 h-10 mx-auto text-[#A8A294] mb-3" />
                  <p>Selecione um lote no mapa para visualizar especificações e condições.</p>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* VIEW MODE 2: Catalog Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredLots.map((lot) => (
              <div
                key={lot.id}
                className="bg-white rounded-3xl border border-[#E5E2D9] overflow-hidden hover:border-[#4B5320]/40 transition-all group flex flex-col justify-between shadow-[0_10px_30px_rgba(75,83,32,0.04)]"
              >
                <div>
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={lot.image}
                      alt={`Lote ${lot.code}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    <div className="absolute top-3 left-3">
                      <span className="px-3 py-1 rounded-xl bg-white/95 text-[#1A1816] font-mono text-xs font-bold border border-[#E5E2D9] shadow-sm">
                        {lot.code}
                      </span>
                    </div>
                    <div className="absolute top-3 right-3">{getStatusBadge(lot.status)}</div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-[#4B5320]">{lot.block}</span>
                      <span className="text-xs text-[#7C6A50] font-mono">{lot.dimensions}</span>
                    </div>

                    <h3 className="text-2xl font-serif font-bold text-[#1A1816]">{lot.area_sqm} m²</h3>
                    <p className="text-xs text-[#5C574F] mt-1 line-clamp-1">{lot.highlight}</p>

                    <div className="mt-4 pt-4 border-t border-[#E5E2D9] grid grid-cols-2 gap-2 text-xs text-[#2D2A26]">
                      <div>
                        <span className="text-[10px] text-[#7C6A50] block">Topografia</span>
                        <span className="font-medium">{lot.topography}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-[#7C6A50] block">Sol</span>
                        <span className="font-medium">{lot.sunlight}</span>
                      </div>
                    </div>

                    <div className="mt-4 p-3.5 rounded-2xl bg-[#F7F5F0] border border-[#E5E2D9] flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-[#7C6A50] block font-medium">A partir de</span>
                        <span className="text-base font-bold text-[#4B5320]">
                          {lot.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] text-[#7C6A50] block font-medium">Entrada 10%</span>
                        <span className="text-xs font-bold text-[#2D2A26]">
                          {lot.down_payment_min.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0 space-y-2">
                  <button
                    onClick={() => onSelectLotForInterest(lot)}
                    disabled={lot.status === 'vendido'}
                    className={`w-full py-3 px-4 rounded-xl font-semibold text-xs flex items-center justify-center gap-2 transition-all ${
                      lot.status === 'vendido'
                        ? 'bg-[#F2EFE9] text-[#8C827A] border border-[#DBD5CB] cursor-not-allowed'
                        : 'bg-[#4B5320] hover:bg-[#3D441A] text-white shadow-md shadow-[#4B5320]/20'
                    }`}
                  >
                    <span>{lot.status === 'vendido' ? 'Indisponível' : 'Tenho Interesse'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => onSelectLotForSimulation(lot)}
                    className="w-full py-2.5 px-4 rounded-xl bg-[#F0F3E8] hover:bg-[#E2E8D5] text-[#4B5320] text-xs font-semibold border border-[#C5CEB0] transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Calculator className="w-3.5 h-3.5 text-[#D4A373]" />
                    <span>Simular Parcelas</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
