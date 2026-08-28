import React, { useState } from 'react';
import {
  Database,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Play,
  ExternalLink,
  Shield,
  Code2,
  Save,
} from 'lucide-react';
import { SupabaseSettings } from '../types';
import {
  getSupabaseSQLScript,
  saveSupabaseConfig,
  testConnection,
} from '../services/supabaseClient';

interface SupabaseConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: SupabaseSettings;
  onConfigUpdated: () => void;
}

export const SupabaseConfigModal: React.FC<SupabaseConfigModalProps> = ({
  isOpen,
  onClose,
  config,
  onConfigUpdated,
}) => {
  const [url, setUrl] = useState(config.url);
  const [anonKey, setAnonKey] = useState(config.anonKey);
  const [tableName, setTableName] = useState(config.tableName || 'terreno_leads');
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);
  const [copiedSQL, setCopiedSQL] = useState(false);
  const [activeTab, setActiveTab] = useState<'config' | 'sql'>('config');

  if (!isOpen) return null;

  const handleSave = async () => {
    saveSupabaseConfig(url, anonKey, tableName);
    setIsTesting(true);
    const result = await testConnection(url, anonKey);
    setTestResult(result);
    setIsTesting(false);
    onConfigUpdated();
  };

  const handleTestOnly = async () => {
    setIsTesting(true);
    const result = await testConnection(url, anonKey);
    setTestResult(result);
    setIsTesting(false);
  };

  const copySQL = () => {
    navigator.clipboard.writeText(getSupabaseSQLScript(tableName));
    setCopiedSQL(true);
    setTimeout(() => setCopiedSQL(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-white border border-[#E5E2D9] rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden animate-fade-in text-[#2D2A26]">
        {/* Header */}
        <div className="p-6 bg-[#FDFCF8] border-b border-[#E5E2D9] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#F0F3E8] border border-[#C5CEB0] text-[#4B5320] flex items-center justify-center">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-serif font-bold text-[#1A1816]">
                Integração Banco de Dados Supabase
              </h2>
              <p className="text-xs text-[#5C574F]">
                Conecte seu projeto Supabase para persistência dos cadastros de clientes
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-xl bg-[#F7F5F0] text-[#5C574F] hover:text-[#1A1816] hover:bg-[#EBE7DF] flex items-center justify-center text-sm border border-[#E5E2D9]"
          >
            ✕
          </button>
        </div>

        {/* Tab switch */}
        <div className="flex border-b border-[#E5E2D9] bg-[#F7F5F0] px-6 pt-2">
          <button
            onClick={() => setActiveTab('config')}
            className={`pb-3 px-4 text-xs font-semibold border-b-2 transition-colors ${
              activeTab === 'config'
                ? 'border-[#4B5320] text-[#4B5320]'
                : 'border-transparent text-[#7C6A50] hover:text-[#2D2A26]'
            }`}
          >
            Credenciais & Conexão
          </button>
          <button
            onClick={() => setActiveTab('sql')}
            className={`pb-3 px-4 text-xs font-semibold border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === 'sql'
                ? 'border-[#4B5320] text-[#4B5320]'
                : 'border-transparent text-[#7C6A50] hover:text-[#2D2A26]'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>Script SQL da Tabela</span>
          </button>
        </div>

        {/* Tab 1: Config */}
        {activeTab === 'config' ? (
          <div className="p-6 space-y-5">
            {/* Status Alert */}
            {testResult && (
              <div
                className={`p-4 rounded-2xl border text-xs flex items-start gap-3 ${
                  testResult.success
                    ? 'bg-[#F0F3E8] border-[#C5CEB0] text-[#2D2A26]'
                    : 'bg-rose-50 border-rose-200 text-rose-900'
                }`}
              >
                {testResult.success ? (
                  <CheckCircle2 className="w-4 h-4 text-[#4B5320] shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                )}
                <div>
                  <strong className="block font-semibold">
                    {testResult.success ? 'Conexão Estabelecida!' : 'Aviso de Conexão'}
                  </strong>
                  <span>{testResult.message}</span>
                </div>
              </div>
            )}

            {/* Input URL */}
            <div>
              <label className="block text-xs font-semibold text-[#1A1816] mb-1">
                Project URL do Supabase:
              </label>
              <input
                type="text"
                placeholder="https://xyzcompany.supabase.co"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="w-full bg-[#FDFCF8] border border-[#E5E2D9] rounded-xl px-3.5 py-2.5 text-xs text-[#2D2A26] font-mono focus:outline-none focus:border-[#4B5320]"
              />
              <span className="text-[10px] text-[#7C6A50] block mt-1">
                Encontrado em: Supabase Dashboard &gt; Project Settings &gt; API &gt; Project URL
              </span>
            </div>

            {/* Input Key */}
            <div>
              <label className="block text-xs font-semibold text-[#1A1816] mb-1">
                Anon / Public API Key:
              </label>
              <input
                type="password"
                placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
                value={anonKey}
                onChange={(e) => setAnonKey(e.target.value)}
                className="w-full bg-[#FDFCF8] border border-[#E5E2D9] rounded-xl px-3.5 py-2.5 text-xs text-[#2D2A26] font-mono focus:outline-none focus:border-[#4B5320]"
              />
              <span className="text-[10px] text-[#7C6A50] block mt-1">
                Encontrado em: Supabase Dashboard &gt; Project Settings &gt; API &gt; Project API keys (anon / public)
              </span>
            </div>

            {/* Table Name */}
            <div>
              <label className="block text-xs font-semibold text-[#1A1816] mb-1">
                Nome da Tabela no Supabase:
              </label>
              <input
                type="text"
                value={tableName}
                onChange={(e) => setTableName(e.target.value)}
                className="w-full bg-[#FDFCF8] border border-[#E5E2D9] rounded-xl px-3.5 py-2.5 text-xs text-[#2D2A26] font-mono focus:outline-none focus:border-[#4B5320]"
              />
            </div>

            <div className="p-3.5 rounded-2xl bg-[#F7F5F0] border border-[#E5E2D9] text-[11px] text-[#5C574F] space-y-1">
              <div className="flex items-center gap-1.5 text-[#4B5320] font-semibold">
                <Shield className="w-3.5 h-3.5" />
                <span>Modo de Operação Resiliente:</span>
              </div>
              <p>
                Mesmo antes de você cadastrar suas chaves do Supabase, o formulário armazena todos os cadastros no banco local do navegador e sincroniza assim que a conexão for validada.
              </p>
            </div>

            {/* Buttons */}
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={handleTestOnly}
                disabled={isTesting}
                className="px-4 py-2.5 rounded-xl bg-[#F7F5F0] hover:bg-[#EBE7DF] text-[#2D2A26] text-xs font-semibold border border-[#E5E2D9] transition-colors flex items-center gap-1.5"
              >
                <Play className="w-3.5 h-3.5 text-[#4B5320]" />
                <span>{isTesting ? 'Testando...' : 'Testar Conexão'}</span>
              </button>

              <button
                type="button"
                onClick={handleSave}
                disabled={isTesting}
                className="px-5 py-2.5 rounded-xl bg-[#4B5320] hover:bg-[#3D441A] text-white text-xs font-bold shadow-md shadow-[#4B5320]/20 transition-all flex items-center gap-1.5"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Salvar & Conectar</span>
              </button>
            </div>
          </div>
        ) : (
          /* Tab 2: SQL Helper */
          <div className="p-6 space-y-4">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#5C574F] font-medium">
                Execute este código no <strong>SQL Editor</strong> do seu Supabase para criar a tabela com Row Level Security (RLS):
              </span>
              <button
                onClick={copySQL}
                className="px-3 py-1.5 rounded-lg bg-[#F0F3E8] hover:bg-[#E2E8D6] text-[#4B5320] font-semibold text-xs border border-[#C5CEB0] flex items-center gap-1.5 transition-colors shrink-0"
              >
                {copiedSQL ? <Check className="w-3.5 h-3.5 text-[#4B5320]" /> : <Copy className="w-3.5 h-3.5 text-[#4B5320]" />}
                <span>{copiedSQL ? 'Copiado!' : 'Copiar SQL'}</span>
              </button>
            </div>

            <pre className="p-4 rounded-2xl bg-[#1F2410] border border-[#2E361C] text-[11px] font-mono text-[#D4A373] overflow-x-auto max-h-[300px]">
              {getSupabaseSQLScript(tableName)}
            </pre>

            <div className="flex items-center justify-between pt-2 text-xs text-[#7C6A50]">
              <span>Depois de executar no Supabase, retorne à aba de credenciais e clique em "Testar Conexão".</span>
              <a
                href="https://supabase.com/dashboard"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#4B5320] hover:underline font-semibold flex items-center gap-1 shrink-0"
              >
                <span>Abrir Supabase</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
