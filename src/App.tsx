import React, { useState } from 'react';
import { RESEARCH_OVERVIEW, CASE_STUDIES } from './data/researchData';
import { CasesSection } from './components/CasesSection';
import { NetworkSection } from './components/NetworkSection';
import { ReformsSection } from './components/ReformsSection';
import { RepositorySection } from './components/RepositorySection';
import { AnalysisSection } from './components/AnalysisSection';
import { AdminSection } from './components/AdminSection';
import { ArchiveProvider, useArchive } from './context/ArchiveContext';
import { 
  BookOpen, 
  Scale, 
  Network, 
  ShieldCheck, 
  Archive, 
  Search, 
  FileText, 
  ArrowRight,
  ChevronRight,
  Database,
  BarChart3,
  Feather,
  Lock,
  ShieldAlert,
  UserCheck
} from 'lucide-react';

function AppContent() {
  const [activeModule, setActiveModule] = useState<'overview' | 'cases' | 'network' | 'reforms' | 'repository' | 'analysis' | 'admin'>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const { isAdmin } = useArchive();

  return (
    <div className="min-h-screen bg-[#F9F8F6] text-[#1A1A1A] font-sans flex flex-col p-4 md:p-8 lg:p-12 border-[6px] md:border-[12px] border-white selection:bg-[#1A1A1A] selection:text-white">
      {/* Top Header */}
      <header className="flex flex-col md:flex-row justify-between items-start mb-10 pb-8 border-b border-[#E5E3DF] gap-6">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-[#8C8A84] mb-2">
            Project Vol. 04 / Academic & Legal Research Repository
          </span>
          <h1 className="text-5xl md:text-7xl font-serif leading-none font-medium tracking-tight text-[#1A1A1A]">
            DEMOPOCRISY.
          </h1>
          <p className="mt-4 text-base md:text-lg text-[#55534E] max-w-xl leading-relaxed font-sans">
            An interdisciplinary forensic audit of institutional disparity, legal incongruence, court case dockets, and the mechanics of modern democratic structures.
          </p>
        </div>

        <div className="flex flex-col md:items-end text-left md:text-right shrink-0">
          <div className="flex items-center gap-2 mb-4">
            {isAdmin && (
              <span className="bg-emerald-800 text-white text-[9px] font-mono font-bold px-2 py-1 uppercase tracking-wider flex items-center gap-1">
                <UserCheck className="w-3 h-3" /> Admin Mode Active
              </span>
            )}
            <div className="w-10 h-10 bg-[#1A1A1A] text-white flex items-center justify-center font-mono font-bold text-xs">
              DP
            </div>
          </div>
          <span className="text-[10px] uppercase tracking-widest font-bold text-[#1A1A1A]">
            Index Ref. 2026-DP
          </span>
          <span className="text-xs text-[#8C8A84] font-mono">
            {RESEARCH_OVERVIEW.jurisdiction}
          </span>
        </div>
      </header>

      {/* Navigation Bar */}
      <nav className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#E5E3DF] mb-8">
        <div className="flex flex-wrap gap-2 md:gap-3">
          <button
            onClick={() => setActiveModule('overview')}
            className={`px-3.5 py-2 text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
              activeModule === 'overview'
                ? 'bg-[#1A1A1A] text-white'
                : 'bg-[#F1EFEC] text-[#55534E] hover:text-[#1A1A1A] border border-[#E5E3DF]'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" /> Overview
          </button>

          <button
            onClick={() => setActiveModule('cases')}
            className={`px-3.5 py-2 text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
              activeModule === 'cases'
                ? 'bg-[#1A1A1A] text-white'
                : 'bg-[#F1EFEC] text-[#55534E] hover:text-[#1A1A1A] border border-[#E5E3DF]'
            }`}
          >
            <Scale className="w-3.5 h-3.5" /> Case Matrix (01)
          </button>

          <button
            onClick={() => setActiveModule('network')}
            className={`px-3.5 py-2 text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
              activeModule === 'network'
                ? 'bg-[#1A1A1A] text-white'
                : 'bg-[#F1EFEC] text-[#55534E] hover:text-[#1A1A1A] border border-[#E5E3DF]'
            }`}
          >
            <Network className="w-3.5 h-3.5" /> Network Metrics (02)
          </button>

          <button
            onClick={() => setActiveModule('reforms')}
            className={`px-3.5 py-2 text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
              activeModule === 'reforms'
                ? 'bg-[#1A1A1A] text-white'
                : 'bg-[#F1EFEC] text-[#55534E] hover:text-[#1A1A1A] border border-[#E5E3DF]'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" /> Policy Reforms (03)
          </button>

          <button
            onClick={() => setActiveModule('repository')}
            className={`px-3.5 py-2 text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
              activeModule === 'repository'
                ? 'bg-[#1A1A1A] text-white'
                : 'bg-[#F1EFEC] text-[#55534E] hover:text-[#1A1A1A] border border-[#E5E3DF]'
            }`}
          >
            <Archive className="w-3.5 h-3.5" /> Repository (04)
          </button>

          <button
            onClick={() => setActiveModule('analysis')}
            className={`px-3.5 py-2 text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
              activeModule === 'analysis'
                ? 'bg-[#1A1A1A] text-white'
                : 'bg-[#F1EFEC] text-[#55534E] hover:text-[#1A1A1A] border border-[#E5E3DF]'
            }`}
          >
            <Feather className="w-3.5 h-3.5" /> Analysis Journal (05)
          </button>

          <button
            onClick={() => setActiveModule('admin')}
            className={`px-3.5 py-2 text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
              activeModule === 'admin'
                ? 'bg-[#1A1A1A] text-white'
                : isAdmin
                ? 'bg-emerald-100 text-emerald-900 border border-emerald-300 hover:bg-emerald-200'
                : 'bg-[#F1EFEC] text-[#55534E] hover:text-[#1A1A1A] border border-[#E5E3DF]'
            }`}
          >
            <Lock className="w-3.5 h-3.5" /> Admin Portal {isAdmin && '✓'}
          </button>
        </div>

        {/* Global Quick Search */}
        <div className="relative w-full md:w-64">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#8C8A84]" />
          <input
            type="text"
            placeholder="Search cases or terms..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              if (activeModule !== 'cases' && e.target.value) {
                setActiveModule('cases');
              }
            }}
            className="w-full bg-[#F1EFEC] border border-[#E5E3DF] text-xs py-2 pl-9 pr-3 text-[#1A1A1A] placeholder-[#8C8A84] focus:outline-none focus:border-[#1A1A1A]"
          />
        </div>
      </nav>

      {/* Main Dynamic Workspace */}
      <main className="flex-1">
        {activeModule === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Primary Abstract Column */}
            <section className="lg:col-span-7 flex flex-col justify-between space-y-8">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <span className="w-8 h-[1px] bg-[#1A1A1A]"></span>
                  <h2 className="text-xs uppercase tracking-[0.2em] font-bold text-[#1A1A1A]">
                    Executive Abstract & Scope
                  </h2>
                </div>

                <div className="bg-white p-8 border border-[#E5E3DF] space-y-4">
                  <h3 className="text-2xl font-serif font-medium text-[#1A1A1A]">
                    Systemic Audit of Procedural & Institutional Disparity
                  </h3>
                  <p className="text-sm text-[#55534E] leading-relaxed">
                    {RESEARCH_OVERVIEW.abstract}
                  </p>
                  <p className="text-sm text-[#55534E] leading-relaxed">
                    The research analyzes a 5-year timeline (2021–2026) documenting arrest-to-prosecution handoffs, competency-based diversion tracks, database synchronization errors, and housing court Unlawful Detainer processes.
                  </p>
                </div>

                {/* Key Research Highlights */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                  <div className="border-t border-[#E5E3DF] pt-5 group cursor-pointer" onClick={() => setActiveModule('cases')}>
                    <span className="text-[10px] text-[#8C8A84] font-mono block mb-2">MODULE 01</span>
                    <h4 className="text-lg font-serif mb-2 text-[#1A1A1A] group-hover:underline">Legal Case Stratigraphy</h4>
                    <p className="text-xs text-[#55534E] leading-relaxed mb-4">
                      In-depth forensic breakdown of 8 court cases examining due process, Miranda compliance, and evidence discovery.
                    </p>
                    <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider">
                      <span>Explore Case Matrix</span>
                      <ArrowRight className="w-3 h-3" />
                    </div>
                  </div>

                  <div className="border-t border-[#E5E3DF] pt-5 group cursor-pointer" onClick={() => setActiveModule('network')}>
                    <span className="text-[10px] text-[#8C8A84] font-mono block mb-2">MODULE 02</span>
                    <h4 className="text-lg font-serif mb-2 text-[#1A1A1A] group-hover:underline">Social Network Analysis</h4>
                    <p className="text-xs text-[#55534E] leading-relaxed mb-4">
                      57-node Kumu topology mapping betweenness centrality, degree connectivity, and reach efficiency across agencies.
                    </p>
                    <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider">
                      <span>View Topology Metrics</span>
                      <ArrowRight className="w-3 h-3" />
                    </div>
                  </div>

                  <div className="border-t border-[#E5E3DF] pt-5 group cursor-pointer" onClick={() => setActiveModule('reforms')}>
                    <span className="text-[10px] text-[#8C8A84] font-mono block mb-2">MODULE 03</span>
                    <h4 className="text-lg font-serif mb-2 text-[#1A1A1A] group-hover:underline">31 Legislative Reforms</h4>
                    <p className="text-xs text-[#55534E] leading-relaxed mb-4">
                      Policy agenda addressing real-time booking tracking, competency oversight, and third-party rental relief mandates.
                    </p>
                    <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider">
                      <span>Review Policy Agenda</span>
                      <ArrowRight className="w-3 h-3" />
                    </div>
                  </div>

                  <div className="border-t border-[#E5E3DF] pt-5 group cursor-pointer" onClick={() => setActiveModule('analysis')}>
                    <span className="text-[10px] text-[#8C8A84] font-mono block mb-2">MODULE 05</span>
                    <h4 className="text-lg font-serif mb-2 text-[#1A1A1A] group-hover:underline">Analysis & Commentary Journal</h4>
                    <p className="text-xs text-[#55534E] leading-relaxed mb-4">
                      Peer-oriented research essays, blog commentary, and legal critiques on due process and administrative systems.
                    </p>
                    <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider">
                      <span>Read Research Essays</span>
                      <ArrowRight className="w-3 h-3" />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Metrics & Metrics Column */}
            <section className="lg:col-span-5 flex flex-col justify-between">
              <div className="bg-[#F1EFEC] p-8 h-full flex flex-col border border-[#E5E3DF]">
                <h2 className="text-xs uppercase tracking-[0.2em] font-bold mb-6 text-[#1A1A1A]">
                  Repository Data Indicators
                </h2>

                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-white p-4 border border-[#DCDAD7]">
                    <span className="text-3xl font-serif font-bold text-[#1A1A1A]">08</span>
                    <span className="text-[10px] uppercase font-bold text-[#8C8A84] block mt-1">Cases Analyzed</span>
                  </div>
                  <div className="bg-white p-4 border border-[#DCDAD7]">
                    <span className="text-3xl font-serif font-bold text-[#1A1A1A]">05</span>
                    <span className="text-[10px] uppercase font-bold text-[#8C8A84] block mt-1">Years Covered</span>
                  </div>
                  <div className="bg-white p-4 border border-[#DCDAD7]">
                    <span className="text-3xl font-serif font-bold text-[#1A1A1A]">19</span>
                    <span className="text-[10px] uppercase font-bold text-[#8C8A84] block mt-1">Failure Modes</span>
                  </div>
                  <div className="bg-white p-4 border border-[#DCDAD7]">
                    <span className="text-3xl font-serif font-bold text-[#1A1A1A]">31</span>
                    <span className="text-[10px] uppercase font-bold text-[#8C8A84] block mt-1">Proposed Reforms</span>
                  </div>
                </div>

                <h3 className="text-xs uppercase tracking-wider font-bold text-[#1A1A1A] mb-4">
                  Recent Case Entries in Matrix
                </h3>

                <ul className="space-y-4 flex-1">
                  {CASE_STUDIES.slice(0, 4).map((c) => (
                    <li 
                      key={c.id} 
                      onClick={() => setActiveModule('cases')}
                      className="flex justify-between items-end border-b border-[#DCDAD7] pb-3 cursor-pointer group"
                    >
                      <div className="flex flex-col">
                        <span className="text-[9px] uppercase font-bold font-mono text-[#8C8A84]">{c.caseNumber}</span>
                        <span className="text-xs font-serif font-medium text-[#1A1A1A] group-hover:underline">
                          {c.title}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-[#8C8A84]">{c.dates.split(' ')[0]}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 pt-6 border-t border-[#DCDAD7]">
                  <p className="text-[11px] leading-relaxed text-[#8C8A84] italic">
                    All research contained herein is conducted under the International Legal Studies Framework (ILSF) for academic, legal, and institutional reform purposes.
                  </p>
                </div>
              </div>
            </section>
          </div>
        )}

        {activeModule === 'cases' && <CasesSection />}
        {activeModule === 'network' && <NetworkSection />}
        {activeModule === 'reforms' && <ReformsSection />}
        {activeModule === 'repository' && <RepositorySection />}
        {activeModule === 'analysis' && <AnalysisSection />}
        {activeModule === 'admin' && <AdminSection />}
      </main>

      {/* Clean Minimalism Footer */}
      <footer className="mt-16 flex flex-col md:flex-row justify-between items-start md:items-end border-t border-[#E5E3DF] pt-6 gap-6">
        <div className="flex flex-wrap gap-8">
          <div className="flex flex-col">
            <span className="text-[9px] uppercase font-bold text-[#8C8A84] mb-1">Lead Researcher</span>
            <span className="text-xs font-medium text-[#1A1A1A]">{RESEARCH_OVERVIEW.leadResearcher}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[9px] uppercase font-bold text-[#8C8A84] mb-1">Affiliation</span>
            <span className="text-xs font-medium text-[#1A1A1A]">Legal Research & Systems Audit Division</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[9px] uppercase font-bold text-[#8C8A84] mb-1">Jurisdiction</span>
            <span className="text-xs font-medium text-[#1A1A1A]">King County, WA</span>
          </div>
        </div>

        <div className="text-[9px] uppercase tracking-widest text-[#8C8A84]">
          © 2026 Demopocrisy Collective / All Rights Reserved
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <ArchiveProvider>
      <AppContent />
    </ArchiveProvider>
  );
}
