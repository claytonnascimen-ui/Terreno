import React, { useState } from 'react';
import {
  Users,
  Search,
  Filter,
  Download,
  Phone,
  Mail,
  Calendar,
  MessageCircle,
  Database,
  RefreshCw,
  Trash2,
  Edit,
  Save,
  CheckCircle,
  Clock,
  Ban,
  Tag,
  Building,
  DollarSign,
  FileSpreadsheet,
} from 'lucide-react';
import { Lead, LeadStatus, SupabaseSettings } from '../types';
import { deleteLead, updateLead } from '../services/supabaseClient';

interface RealtorAdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  leads: Lead[];
  onRefreshLeads: () => void;
  supabaseConfig: SupabaseSettings;
  onOpenSupabaseConfig: () => void;
  isLoading: boolean;
  source: 'supabase' | 'local';
}

export const RealtorAdminModal: React.FC<RealtorAdminModalProps> = ({
  isOpen,
  onClose,
  leads,
  onRefreshLeads,
  supabaseConfig,
  onOpenSupabaseConfig,
  isLoading,
  source,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('todos');
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [editingNotes, setEditingNotes] = useState<string>('');
  const [isUpdating, setIsUpdating] = useState(false);

  if (!isOpen) return null;

  // Filter leads
  const filteredLeads = leads.filter((lead) => {
    const matchesSearch =
      lead.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.phone.includes(searchTerm) ||
      (lead.preferred_lot_code && lead.preferred_lot_code.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesStatus = statusFilter === 'todos' || lead.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: LeadStatus) => {
    switch (status) {
      case 'novo':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-950 text-blue-300 border border-blue-800">NOVO</span>;
      case 'em_atendimento':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-950 text-amber-300 border border-amber-800">EM ATENDIMENTO</span>;
      case 'visita_agendada':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-950 text-purple-300 border border-purple-800">VISITA AGENDADA</span>;
      case 'proposta_enviada':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-950 text-indigo-300 border border-indigo-800">PROPOSTA</span>;
      case 'ganho':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-800">VENDA GANHA</span>;
      case 'perdido':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-stone-900 text-stone-400 border border-stone-800">PERDIDO</span>;
    }
  };

  const handleStatusChange = async (leadId: string, newStatus: LeadStatus) => {
    setIsUpdating(true);
    await updateLead(leadId, { status: newStatus });
    if (selectedLead && selectedLead.id === leadId) {
      setSelectedLead({ ...selectedLead, status: newStatus });
    }
    onRefreshLeads();
    setIsUpdating(false);
  };

  const handleSaveNotes = async () => {
    if (!selectedLead) return;
    setIsUpdating(true);
    await updateLead(selectedLead.id, { notes: editingNotes });
    setSelectedLead({ ...selectedLead, notes: editingNotes });
    onRefreshLeads();
    setIsUpdating(false);
  };

  const handleDelete = async (leadId: string) => {
    if (confirm('Tem certeza que deseja excluir este cadastro?')) {
      await deleteLead(leadId);
      if (selectedLead?.id === leadId) setSelectedLead(null);
      onRefreshLeads();
    }
  };

  const exportToCSV = () => {
    if (leads.length === 0) {
      alert('Nenhum cadastro para exportar.');
      return;
    }

    const headers = ['ID', 'Data', 'Nome', 'Email', 'Telefone', 'CPF', 'Lote', 'Metragem', 'Pagamento', 'Status', 'Mensagem', 'Notas'];
    const rows = leads.map((l) => [
      l.id,
      new Date(l.created_at).toLocaleDateString('pt-BR'),
      `"${l.full_name.replace(/"/g, '""')}"`,
      l.email,
      l.phone,
      l.cpf || '',
      l.preferred_lot_code || '',
      l.lot_size_interest || '',
      l.payment_method || '',
      l.status,
      `"${(l.message || '').replace(/"/g, '""')}"`,
      `"${(l.notes || '').replace(/"/g, '""')}"`,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `leads_reserva_imperial_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getWhatsAppLeadUrl = (lead: Lead) => {
    const cleanPhone = lead.phone.replace(/\D/g, '');
    const text = encodeURIComponent(
      `Olá ${lead.full_name}, tudo bem? Sou da equipe de vendas da Reserva Imperial. Vi seu interesse no Lote ${lead.preferred_lot_code || 'do empreendimento'}. Como posso ajudar com a tabela e agendamento de visita?`
    );
    return `https://wa.me/55${cleanPhone}?text=${text}`;
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-stone-900 border border-stone-800 rounded-3xl max-w-6xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden animate-fade-in">
        {/* Modal Top Bar */}
        <div className="p-5 sm:p-6 bg-stone-950 border-b border-stone-800 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-950 border border-emerald-700/60 text-emerald-400 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-serif font-bold text-stone-100">
                  Painel de Gestão de Clientes (CRM)
                </h2>
                <span className="px-2 py-0.5 rounded bg-emerald-900 text-emerald-200 text-xs font-semibold">
                  {leads.length} Cadastros
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs text-stone-400 mt-0.5">
                <span className="flex items-center gap-1 font-mono text-[11px]">
                  <Database className="w-3 h-3 text-emerald-400" />
                  Fonte: {source === 'supabase' ? 'Supabase Cloud (Ao Vivo)' : 'Armazenamento Local'}
                </span>
                <span className="text-stone-600">•</span>
                <button
                  onClick={onOpenSupabaseConfig}
                  className="text-emerald-400 hover:text-emerald-300 underline text-[11px]"
                >
                  {supabaseConfig.isConnected ? 'Ver Conexão Supabase' : 'Conectar ao Supabase'}
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onRefreshLeads}
              disabled={isLoading}
              className="p-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs border border-stone-700 flex items-center gap-1.5 transition-colors"
              title="Atualizar lista"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Atualizar</span>
            </button>

            <button
              onClick={exportToCSV}
              className="p-2 sm:px-3 sm:py-2 rounded-xl bg-emerald-900/80 hover:bg-emerald-800 text-emerald-200 text-xs font-semibold border border-emerald-700 flex items-center gap-1.5 transition-colors"
              title="Exportar CSV"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Exportar CSV</span>
            </button>

            <button
              onClick={onClose}
              className="w-9 h-9 rounded-xl bg-stone-800 text-stone-300 hover:text-white hover:bg-stone-700 flex items-center justify-center text-sm font-bold"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="p-4 bg-stone-950/60 border-b border-stone-800 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="w-4 h-4 text-stone-500 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Buscar por nome, telefone, e-mail ou lote..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-stone-900 border border-stone-800 rounded-xl pl-9 pr-3 py-2 text-stone-200 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter className="w-3.5 h-3.5 text-stone-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-stone-900 border border-stone-800 text-stone-200 rounded-xl px-3 py-2 focus:outline-none focus:border-emerald-500"
            >
              <option value="todos">Todos os Status</option>
              <option value="novo">Novo</option>
              <option value="em_atendimento">Em Atendimento</option>
              <option value="visita_agendada">Visita Agendada</option>
              <option value="proposta_enviada">Proposta Enviada</option>
              <option value="ganho">Venda Ganha</option>
              <option value="perdido">Perdido</option>
            </select>
          </div>
        </div>

        {/* Modal Main Body (Grid with Leads List + Detail Inspector) */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
          {/* Leads Table / List (Col 7) */}
          <div className="lg:col-span-7 overflow-y-auto p-4 space-y-2 border-r border-stone-800 max-h-[60vh] lg:max-h-none">
            {filteredLeads.length === 0 ? (
              <div className="p-12 text-center text-stone-500 space-y-2">
                <Users className="w-10 h-10 mx-auto text-stone-700" />
                <p>Nenhum lead encontrado com os filtros atuais.</p>
              </div>
            ) : (
              filteredLeads.map((lead) => (
                <div
                  key={lead.id}
                  onClick={() => {
                    setSelectedLead(lead);
                    setEditingNotes(lead.notes || '');
                  }}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                    selectedLead?.id === lead.id
                      ? 'bg-stone-800 border-emerald-500 shadow-md'
                      : 'bg-stone-950/80 border-stone-800 hover:border-stone-700'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-stone-100 text-sm">{lead.full_name}</span>
                        {getStatusBadge(lead.status)}
                      </div>
                      <div className="flex items-center gap-3 text-xs text-stone-400 mt-1">
                        <span className="flex items-center gap-1">
                          <Phone className="w-3 h-3 text-emerald-400" /> {lead.phone}
                        </span>
                        <span>•</span>
                        <span>{new Date(lead.created_at).toLocaleDateString('pt-BR')}</span>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="px-2 py-0.5 rounded bg-stone-900 border border-stone-700 text-emerald-300 font-mono text-xs font-bold block">
                        Lote {lead.preferred_lot_code || 'Geral'}
                      </span>
                      <span className="text-[10px] text-stone-500 mt-0.5 block">{lead.lot_size_interest}</span>
                    </div>
                  </div>

                  {lead.simulation_data && (
                    <div className="p-2 rounded-xl bg-stone-900 text-[11px] text-stone-300 flex items-center justify-between border border-stone-800">
                      <span>Simulou: Entrada R$ {(lead.simulation_data.downPayment / 1000).toFixed(0)}k</span>
                      <strong className="text-emerald-400">
                        {lead.simulation_data.installmentsCount}x de R$ {lead.simulation_data.monthlyInstallment.toLocaleString('pt-BR')}
                      </strong>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>

          {/* Lead Detail & Actions Sidebar (Col 5) */}
          <div className="lg:col-span-5 p-5 bg-stone-950 overflow-y-auto max-h-[60vh] lg:max-h-none flex flex-col justify-between">
            {selectedLead ? (
              <div className="space-y-4">
                <div className="flex items-start justify-between pb-3 border-b border-stone-800">
                  <div>
                    <h3 className="text-lg font-serif font-bold text-stone-100">{selectedLead.full_name}</h3>
                    <span className="text-xs text-stone-400 font-mono">ID: {selectedLead.id.slice(0, 8)}...</span>
                  </div>
                  <button
                    onClick={() => handleDelete(selectedLead.id)}
                    className="p-1.5 text-rose-400 hover:bg-rose-950/60 rounded-lg transition-colors"
                    title="Excluir lead"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Status Switcher */}
                <div>
                  <label className="text-xs font-semibold text-stone-400 block mb-1">Status do Funil:</label>
                  <select
                    value={selectedLead.status}
                    onChange={(e) => handleStatusChange(selectedLead.id, e.target.value as LeadStatus)}
                    disabled={isUpdating}
                    className="w-full bg-stone-900 border border-stone-800 rounded-xl px-3 py-2 text-xs text-stone-100 font-semibold focus:outline-none focus:border-emerald-500"
                  >
                    <option value="novo">Novo Cadastro</option>
                    <option value="em_atendimento">Em Atendimento</option>
                    <option value="visita_agendada">Visita Agendada no Terreno</option>
                    <option value="proposta_enviada">Proposta Formal Enviada</option>
                    <option value="ganho">Venda Ganha / Contrato Fechado</option>
                    <option value="perdido">Perdido / Desistiu</option>
                  </select>
                </div>

                {/* Contact Data Details */}
                <div className="p-3 rounded-2xl bg-stone-900/80 border border-stone-800 space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-stone-400">WhatsApp:</span>
                    <span className="font-semibold text-stone-200 font-mono">{selectedLead.phone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-400">E-mail:</span>
                    <span className="font-semibold text-stone-200">{selectedLead.email}</span>
                  </div>
                  {selectedLead.cpf && (
                    <div className="flex justify-between">
                      <span className="text-stone-400">CPF:</span>
                      <span className="font-semibold text-stone-200 font-mono">{selectedLead.cpf}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-stone-400">Pagamento Desejado:</span>
                    <span className="font-semibold text-emerald-400 uppercase text-[11px]">
                      {selectedLead.payment_method?.replace('_', ' ')}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-400">Melhor Horário:</span>
                    <span className="font-semibold text-stone-200">{selectedLead.preferred_contact_time}</span>
                  </div>
                </div>

                {/* Message if present */}
                {selectedLead.message && (
                  <div className="p-3 rounded-2xl bg-stone-900 border border-stone-800 text-xs">
                    <span className="text-stone-400 font-semibold block mb-1">Mensagem do Cliente:</span>
                    <p className="text-stone-200 italic">"{selectedLead.message}"</p>
                  </div>
                )}

                {/* Internal Notes */}
                <div>
                  <label className="text-xs font-semibold text-stone-400 block mb-1">Notas do Corretor:</label>
                  <textarea
                    rows={3}
                    value={editingNotes}
                    onChange={(e) => setEditingNotes(e.target.value)}
                    placeholder="Ex: Cliente visitou sábado com a esposa, gostou do lote B-01, aguarda proposta com carro..."
                    className="w-full bg-stone-900 border border-stone-800 rounded-xl p-2.5 text-xs text-stone-100 focus:outline-none focus:border-emerald-500"
                  />
                  <button
                    onClick={handleSaveNotes}
                    disabled={isUpdating}
                    className="mt-1 px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-medium border border-stone-700 flex items-center gap-1.5 transition-colors"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Salvar Notas</span>
                  </button>
                </div>

                {/* Action: Direct WhatsApp button */}
                <div className="pt-2">
                  <a
                    href={getWhatsAppLeadUrl(selectedLead)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-950 flex items-center justify-center gap-2 transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Iniciar Conversa no WhatsApp</span>
                  </a>
                </div>
              </div>
            ) : (
              <div className="text-center text-stone-500 py-16">
                <Users className="w-10 h-10 mx-auto text-stone-700 mb-2" />
                <p className="text-xs">Selecione um cliente na lista ao lado para ver detalhes e entrar em contato.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
