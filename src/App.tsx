/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { InteractiveMasterplan } from './components/InteractiveMasterplan';
import { FinancialSimulator } from './components/FinancialSimulator';
import { InfrastructureShowcase } from './components/InfrastructureShowcase';
import { LocationSection } from './components/LocationSection';
import { ConstructionProgress } from './components/ConstructionProgress';
import { LeadCaptureForm } from './components/LeadCaptureForm';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';
import { RealtorAdminModal } from './components/RealtorAdminModal';
import { SupabaseConfigModal } from './components/SupabaseConfigModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

import { Lead, Lot, SimulationData, SupabaseSettings } from './types';
import {
  fetchAllLeads,
  getSupabaseConfig,
  testConnection,
} from './services/supabaseClient';

export default function App() {
  const [supabaseConfig, setSupabaseConfig] = useState<SupabaseSettings>(getSupabaseConfig());
  const [leads, setLeads] = useState<Lead[]>([]);
  const [leadsSource, setLeadsSource] = useState<'supabase' | 'local'>('local');
  const [isLoadingLeads, setIsLoadingLeads] = useState(false);

  // Modals state
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isSupabaseConfigOpen, setIsSupabaseConfigOpen] = useState(false);

  // Interaction flow state between components
  const [selectedLotForInterest, setSelectedLotForInterest] = useState<Lot | null>(null);
  const [selectedLotForSimulation, setSelectedLotForSimulation] = useState<Lot | null>(null);
  const [activeSimulation, setActiveSimulation] = useState<SimulationData | null>(null);

  // Initial load: test supabase and load leads
  useEffect(() => {
    loadLeads();
    checkSupabaseHealth();
  }, []);

  const checkSupabaseHealth = async () => {
    const config = getSupabaseConfig();
    if (config.url && config.anonKey) {
      const result = await testConnection(config.url, config.anonKey);
      setSupabaseConfig({
        ...config,
        isConnected: result.success,
      });
    }
  };

  const loadLeads = async () => {
    setIsLoadingLeads(true);
    try {
      const result = await fetchAllLeads();
      setLeads(result.leads);
      setLeadsSource(result.source);
    } catch (err) {
      console.error('Error fetching leads:', err);
    } finally {
      setIsLoadingLeads(false);
    }
  };

  const handleConfigUpdated = () => {
    setSupabaseConfig(getSupabaseConfig());
    loadLeads();
  };

  const handleLeadSubmitted = (newLead: Lead) => {
    setLeads((prev) => [newLead, ...prev.filter((l) => l.id !== newLead.id)]);
  };

  // Scroll helpers
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectLotForInterest = (lot: Lot) => {
    setSelectedLotForInterest(lot);
    scrollToSection('cadastro');
  };

  const handleSelectLotForSimulation = (lot: Lot) => {
    setSelectedLotForSimulation(lot);
    scrollToSection('simulador');
  };

  const handleApplySimulationToForm = (simulation: SimulationData) => {
    setActiveSimulation(simulation);
    scrollToSection('cadastro');
  };

  return (
    <div className="min-h-screen bg-[#FDFCF8] text-[#2D2A26] font-sans selection:bg-[#4B5320] selection:text-white">
      {/* Header */}
      <Header
        onOpenSimulator={() => scrollToSection('simulador')}
        onOpenRegister={() => scrollToSection('cadastro')}
        onOpenAdmin={() => setIsAdminOpen(true)}
        onOpenSupabaseConfig={() => setIsSupabaseConfigOpen(true)}
        supabaseConfig={supabaseConfig}
        leadsCount={leads.length}
      />

      <main>
        {/* Hero Section */}
        <Hero
          onExploreLots={() => scrollToSection('lotes')}
          onOpenSimulator={() => scrollToSection('simulador')}
          onOpenRegister={() => scrollToSection('cadastro')}
        />

        {/* Masterplan & Lot Explorer */}
        <InteractiveMasterplan
          onSelectLotForInterest={handleSelectLotForInterest}
          onSelectLotForSimulation={handleSelectLotForSimulation}
        />

        {/* Financial Simulator */}
        <FinancialSimulator
          initialLot={selectedLotForSimulation}
          onApplySimulationToForm={handleApplySimulationToForm}
        />

        {/* Infrastructure & Club Showcase */}
        <InfrastructureShowcase />

        {/* Construction Progress */}
        <ConstructionProgress />

        {/* Strategic Location */}
        <LocationSection />

        {/* Lead Capture Form & Supabase Storage */}
        <LeadCaptureForm
          selectedLot={selectedLotForInterest}
          attachedSimulation={activeSimulation}
          supabaseConfig={supabaseConfig}
          onLeadSubmitted={handleLeadSubmitted}
          onOpenSupabaseConfig={() => setIsSupabaseConfigOpen(true)}
        />

        {/* FAQ */}
        <FAQSection onOpenRegister={() => scrollToSection('cadastro')} />
      </main>

      {/* Footer */}
      <Footer
        onOpenAdmin={() => setIsAdminOpen(true)}
        onOpenSupabaseConfig={() => setIsSupabaseConfigOpen(true)}
      />

      {/* Realtor CRM Dashboard Modal */}
      <RealtorAdminModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        leads={leads}
        onRefreshLeads={loadLeads}
        supabaseConfig={supabaseConfig}
        onOpenSupabaseConfig={() => {
          setIsAdminOpen(false);
          setIsSupabaseConfigOpen(true);
        }}
        isLoading={isLoadingLeads}
        source={leadsSource}
      />

      {/* Supabase Configuration & SQL Schema Modal */}
      <SupabaseConfigModal
        isOpen={isSupabaseConfigOpen}
        onClose={() => setIsSupabaseConfigOpen(false)}
        config={supabaseConfig}
        onConfigUpdated={handleConfigUpdated}
      />

      {/* Floating WhatsApp Quick Action Button */}
      <FloatingWhatsApp onOpenRegister={() => scrollToSection('cadastro')} />
    </div>
  );
}
