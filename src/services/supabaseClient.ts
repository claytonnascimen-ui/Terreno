import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { Lead, SupabaseSettings } from '../types';

const STORAGE_KEY_CONFIG = 'reserva_supabase_config';
const STORAGE_KEY_LOCAL_LEADS = 'reserva_local_leads';

// Default initial config from Vite env if present
const metaEnv = (import.meta as unknown as { env?: Record<string, string> }).env || {};
const DEFAULT_URL = metaEnv.VITE_SUPABASE_URL || '';
const DEFAULT_KEY = metaEnv.VITE_SUPABASE_ANON_KEY || '';
const DEFAULT_TABLE = 'terreno_leads';

let cachedClient: SupabaseClient | null = null;
let currentConfig: SupabaseSettings = loadInitialConfig();

function loadInitialConfig(): SupabaseSettings {
  try {
    const saved = localStorage.getItem(STORAGE_KEY_CONFIG);
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        url: parsed.url || DEFAULT_URL,
        anonKey: parsed.anonKey || DEFAULT_KEY,
        tableName: parsed.tableName || DEFAULT_TABLE,
        isConnected: false,
        isCustom: !!parsed.url,
      };
    }
  } catch (e) {
    console.warn('Error reading supabase config from storage', e);
  }

  return {
    url: DEFAULT_URL,
    anonKey: DEFAULT_KEY,
    tableName: DEFAULT_TABLE,
    isConnected: false,
    isCustom: false,
  };
}

export function getSupabaseConfig(): SupabaseSettings {
  return { ...currentConfig };
}

export function saveSupabaseConfig(url: string, anonKey: string, tableName = 'terreno_leads') {
  currentConfig = {
    url: url.trim(),
    anonKey: anonKey.trim(),
    tableName: tableName.trim() || DEFAULT_TABLE,
    isConnected: false,
    isCustom: true,
  };
  localStorage.setItem(STORAGE_KEY_CONFIG, JSON.stringify(currentConfig));
  cachedClient = null; // reset client
}

export function getSupabaseClient(): SupabaseClient | null {
  if (cachedClient) return cachedClient;

  const url = currentConfig.url || DEFAULT_URL;
  const key = currentConfig.anonKey || DEFAULT_KEY;

  if (!url || !key || url.includes('your-project') || key.includes('your-anon-public-key')) {
    return null;
  }

  try {
    cachedClient = createClient(url, key);
    return cachedClient;
  } catch (err) {
    console.error('Failed to initialize Supabase client:', err);
    return null;
  }
}

export async function testConnection(url?: string, key?: string): Promise<{ success: boolean; message: string }> {
  const testUrl = (url ?? currentConfig.url).trim();
  const testKey = (key ?? currentConfig.anonKey).trim();

  if (!testUrl || !testKey) {
    return {
      success: false,
      message: 'URL e Chave Pública Anon são obrigatórias para conectar.',
    };
  }

  try {
    const testClient = createClient(testUrl, testKey);
    // Ping by querying table
    const { error } = await testClient.from(currentConfig.tableName || DEFAULT_TABLE).select('id').limit(1);

    if (error) {
      if (error.code === '42P01' || error.message.includes('relation') || error.message.includes('does not exist')) {
        return {
          success: false,
          message: `Conectou ao Supabase com sucesso, mas a tabela "${currentConfig.tableName || DEFAULT_TABLE}" ainda não foi criada. Use o script SQL fornecido para criá-la.`,
        };
      }
      return {
        success: false,
        message: `Erro do Supabase: ${error.message} (${error.code || 'sem código'})`,
      };
    }

    currentConfig.isConnected = true;
    return {
      success: true,
      message: 'Conexão com o Supabase estabelecida com sucesso!',
    };
  } catch (err: unknown) {
    return {
      success: false,
      message: `Falha na conexão: ${err instanceof Error ? err.message : String(err)}`,
    };
  }
}

// Local mock storage helper
export function getLocalLeads(): Lead[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY_LOCAL_LEADS);
    if (data) {
      return JSON.parse(data);
    }
  } catch (e) {
    console.error('Error reading local leads', e);
  }
  return [];
}

export function saveLocalLead(lead: Lead) {
  try {
    const existing = getLocalLeads();
    const updated = [lead, ...existing.filter((l) => l.id !== lead.id)];
    localStorage.setItem(STORAGE_KEY_LOCAL_LEADS, JSON.stringify(updated));
  } catch (e) {
    console.error('Error saving local lead', e);
  }
}

export function deleteLocalLead(id: string) {
  try {
    const existing = getLocalLeads();
    const updated = existing.filter((l) => l.id !== id);
    localStorage.setItem(STORAGE_KEY_LOCAL_LEADS, JSON.stringify(updated));
  } catch (e) {
    console.error('Error deleting local lead', e);
  }
}

export function updateLocalLead(id: string, updates: Partial<Lead>) {
  try {
    const existing = getLocalLeads();
    const index = existing.findIndex((l) => l.id === id);
    if (index !== -1) {
      existing[index] = { ...existing[index], ...updates };
      localStorage.setItem(STORAGE_KEY_LOCAL_LEADS, JSON.stringify(existing));
    }
  } catch (e) {
    console.error('Error updating local lead', e);
  }
}

// Main API: Submit Lead
export async function submitLeadInterest(leadData: Omit<Lead, 'id' | 'created_at' | 'status'> & { status?: Lead['status'] }): Promise<{ success: boolean; lead: Lead; destination: 'supabase' | 'local'; message: string }> {
  const newLead: Lead = {
    id: typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `lead_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    created_at: new Date().toISOString(),
    status: leadData.status || 'novo',
    full_name: leadData.full_name,
    email: leadData.email,
    phone: leadData.phone,
    cpf: leadData.cpf,
    preferred_lot_id: leadData.preferred_lot_id,
    preferred_lot_code: leadData.preferred_lot_code,
    lot_size_interest: leadData.lot_size_interest,
    budget_range: leadData.budget_range,
    payment_method: leadData.payment_method,
    preferred_contact_time: leadData.preferred_contact_time,
    message: leadData.message,
    simulation_data: leadData.simulation_data,
    notes: leadData.notes || '',
    source: 'Landing Page Reserva Imperial',
  };

  // Always mirror in local storage for instant offline availability & backup
  saveLocalLead(newLead);

  const client = getSupabaseClient();

  if (!client) {
    return {
      success: true,
      lead: newLead,
      destination: 'local',
      message: 'Cadastro recebido com sucesso! (Salvo localmente. Conecte o Supabase nas configurações para sincronizar na nuvem)',
    };
  }

  try {
    const tableName = currentConfig.tableName || DEFAULT_TABLE;
    const { error } = await client.from(tableName).insert([
      {
        id: newLead.id,
        created_at: newLead.created_at,
        full_name: newLead.full_name,
        email: newLead.email,
        phone: newLead.phone,
        cpf: newLead.cpf || null,
        preferred_lot_id: newLead.preferred_lot_id || null,
        preferred_lot_code: newLead.preferred_lot_code || null,
        lot_size_interest: newLead.lot_size_interest || null,
        budget_range: newLead.budget_range || null,
        payment_method: newLead.payment_method || null,
        preferred_contact_time: newLead.preferred_contact_time || null,
        message: newLead.message || null,
        status: newLead.status,
        simulation_data: newLead.simulation_data ? JSON.stringify(newLead.simulation_data) : null,
        notes: newLead.notes || null,
        source: newLead.source,
      },
    ]);

    if (error) {
      console.warn('Supabase insert returned error, lead kept in local backup:', error);
      return {
        success: true,
        lead: newLead,
        destination: 'local',
        message: `Cadastro guardado com segurança! Notificação Supabase: ${error.message}`,
      };
    }

    return {
      success: true,
      lead: newLead,
      destination: 'supabase',
      message: 'Interesse cadastrado com sucesso no banco de dados Supabase!',
    };
  } catch (err: unknown) {
    console.error('Error communicating with Supabase:', err);
    return {
      success: true,
      lead: newLead,
      destination: 'local',
      message: 'Interesse gravado! (Backup local ativo)',
    };
  }
}

// Fetch all leads (from Supabase if connected, else fallback to local)
export async function fetchAllLeads(): Promise<{ leads: Lead[]; source: 'supabase' | 'local'; error?: string }> {
  const client = getSupabaseClient();
  const localLeads = getLocalLeads();

  if (!client) {
    return { leads: localLeads, source: 'local' };
  }

  try {
    const tableName = currentConfig.tableName || DEFAULT_TABLE;
    const { data, error } = await client
      .from(tableName)
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.warn('Failed to fetch from Supabase, using local mirror:', error.message);
      return { leads: localLeads, source: 'local', error: error.message };
    }

    if (data) {
      const parsed: Lead[] = data.map((item: Record<string, unknown>) => {
        let simData;
        if (typeof item.simulation_data === 'string') {
          try {
            simData = JSON.parse(item.simulation_data);
          } catch {
            simData = undefined;
          }
        } else if (item.simulation_data && typeof item.simulation_data === 'object') {
          simData = item.simulation_data;
        }

        return {
          id: String(item.id),
          created_at: String(item.created_at || new Date().toISOString()),
          full_name: String(item.full_name || ''),
          email: String(item.email || ''),
          phone: String(item.phone || ''),
          cpf: item.cpf ? String(item.cpf) : undefined,
          preferred_lot_id: item.preferred_lot_id ? String(item.preferred_lot_id) : undefined,
          preferred_lot_code: item.preferred_lot_code ? String(item.preferred_lot_code) : undefined,
          lot_size_interest: item.lot_size_interest ? String(item.lot_size_interest) : undefined,
          budget_range: item.budget_range ? String(item.budget_range) : undefined,
          payment_method: item.payment_method as Lead['payment_method'],
          preferred_contact_time: item.preferred_contact_time as Lead['preferred_contact_time'],
          message: item.message ? String(item.message) : undefined,
          status: (item.status as Lead['status']) || 'novo',
          simulation_data: simData,
          notes: item.notes ? String(item.notes) : '',
          source: item.source ? String(item.source) : 'Supabase',
        };
      });

      return { leads: parsed, source: 'supabase' };
    }

    return { leads: localLeads, source: 'local' };
  } catch (err: unknown) {
    return { leads: localLeads, source: 'local', error: err instanceof Error ? err.message : String(err) };
  }
}

// Update lead status
export async function updateLead(id: string, updates: Partial<Lead>): Promise<boolean> {
  updateLocalLead(id, updates);

  const client = getSupabaseClient();
  if (client) {
    try {
      const payload: Record<string, unknown> = { ...updates };
      if (updates.simulation_data) {
        payload.simulation_data = JSON.stringify(updates.simulation_data);
      }
      await client.from(currentConfig.tableName || DEFAULT_TABLE).update(payload).eq('id', id);
    } catch (err) {
      console.warn('Error updating lead in Supabase:', err);
    }
  }
  return true;
}

// Delete lead
export async function deleteLead(id: string): Promise<boolean> {
  deleteLocalLead(id);

  const client = getSupabaseClient();
  if (client) {
    try {
      await client.from(currentConfig.tableName || DEFAULT_TABLE).delete().eq('id', id);
    } catch (err) {
      console.warn('Error deleting lead from Supabase:', err);
    }
  }
  return true;
}

// Generate the exact SQL DDL script for Supabase SQL Editor
export function getSupabaseSQLScript(tableName = 'terreno_leads'): string {
  return `-- ==========================================
-- SCRIPT DE CRIAÇÃO DA TABELA NO SUPABASE
-- Execute no SQL Editor do seu projeto Supabase:
-- ==========================================

CREATE TABLE IF NOT EXISTS public.${tableName} (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    cpf TEXT,
    preferred_lot_id TEXT,
    preferred_lot_code TEXT,
    lot_size_interest TEXT,
    budget_range TEXT,
    payment_method TEXT,
    preferred_contact_time TEXT,
    message TEXT,
    status TEXT DEFAULT 'novo' NOT NULL,
    simulation_data JSONB,
    notes TEXT,
    source TEXT DEFAULT 'Landing Page'
);

-- Habilitar Row Level Security (RLS)
ALTER TABLE public.${tableName} ENABLE ROW LEVEL SECURITY;

-- Política 1: Permitir inserção pública de novos cadastros (Leads) da Landing Page
CREATE POLICY "Permitir insercao publica de leads"
ON public.${tableName}
FOR INSERT
WITH CHECK (true);

-- Política 2: Permitir leitura e atualizacao para o painel de vendas / anon
CREATE POLICY "Permitir leitura de leads para corretores"
ON public.${tableName}
FOR SELECT
USING (true);

CREATE POLICY "Permitir atualizacao de status"
ON public.${tableName}
FOR UPDATE
USING (true);

CREATE POLICY "Permitir remocao de leads"
ON public.${tableName}
FOR DELETE
USING (true);

-- Comentário da tabela
COMMENT ON TABLE public.${tableName} IS 'Cadastro de clientes interessados na compra de lotes e terrenos';
`;
}
