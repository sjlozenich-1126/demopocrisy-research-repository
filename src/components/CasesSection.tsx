import React, { useState } from 'react';
import { CASE_STUDIES, CaseStudy } from '../data/researchData';
import { TimelineVisualization, TIMELINE_DATA } from './TimelineVisualization';
import { ChevronRight, FileText, AlertTriangle, ShieldCheck, Scale, ArrowRight, ExternalLink, Columns, Layers, ArrowLeftRight } from 'lucide-react';

export const CasesSection: React.FC = () => {
  const [selectedCaseId, setSelectedCaseId] = useState<string>(CASE_STUDIES[0].id);
  const [compareCaseId, setCompareCaseId] = useState<string>(CASE_STUDIES[1].id);
  const [viewMode, setMetricViewMode] = useState<'single' | 'compare'>('single');
  const [activeTab, setActiveTab] = useState<'overview' | 'collapse' | 'violations' | 'reforms'>('overview');

  const selectedCase = CASE_STUDIES.find(c => c.id === selectedCaseId) || CASE_STUDIES[0];
  const compareCase = CASE_STUDIES.find(c => c.id === compareCaseId) || CASE_STUDIES[1];

  const getTimelineData = (id: string) => TIMELINE_DATA.find(t => t.id === id);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-[#E5E3DF] pb-4 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#8C8A84]">
            Module 01 / Primary Case Studies
          </span>
          <h2 className="text-3xl font-serif font-medium text-[#1A1A1A] mt-1">
            Legal Case Matrix & Stratigraphic Audits
          </h2>
        </div>
        
        {/* Mode Toggle Button */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setMetricViewMode('single')}
            className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-wider font-mono transition-all flex items-center gap-1.5 ${
              viewMode === 'single'
                ? 'bg-[#1A1A1A] text-white'
                : 'bg-[#F1EFEC] text-[#55534E] hover:text-[#1A1A1A] border border-[#E5E3DF]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" /> Single Audit
          </button>
          <button
            onClick={() => setMetricViewMode('compare')}
            className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-wider font-mono transition-all flex items-center gap-1.5 ${
              viewMode === 'compare'
                ? 'bg-[#1A1A1A] text-white'
                : 'bg-[#F1EFEC] text-[#55534E] hover:text-[#1A1A1A] border border-[#E5E3DF]'
            }`}
          >
            <Columns className="w-3.5 h-3.5" /> Side-by-Side Compare
          </button>
        </div>
      </div>

      {/* Recharts Timeline Visualization */}
      <TimelineVisualization
        selectedCaseId={selectedCaseId}
        onSelectCase={(id) => {
          if (viewMode === 'compare' && id !== selectedCaseId) {
            setCompareCaseId(id);
          } else {
            setSelectedCaseId(id);
            setActiveTab('overview');
          }
        }}
      />

      {/* VIEW MODE 1: SINGLE CASE AUDIT */}
      {viewMode === 'single' && (
        <>
          {/* Case Selector Tabs */}
          <div className="flex overflow-x-auto pb-2 gap-2 border-b border-[#E5E3DF] scrollbar-thin">
            {CASE_STUDIES.map((c) => {
              const isSelected = c.id === selectedCaseId;
              return (
                <button
                  key={c.id}
                  onClick={() => {
                    setSelectedCaseId(c.id);
                    setActiveTab('overview');
                  }}
                  className={`px-4 py-2.5 text-xs font-medium whitespace-nowrap transition-all border-t-2 ${
                    isSelected
                      ? 'border-[#1A1A1A] bg-[#F1EFEC] text-[#1A1A1A] font-semibold'
                      : 'border-transparent text-[#55534E] hover:text-[#1A1A1A] hover:bg-[#F9F8F6]'
                  }`}
                >
                  <span className="text-[10px] block text-[#8C8A84] font-mono">{c.caseNumber}</span>
                  {c.title.replace('The City of Seattle vs. ', '').replace('The State of Washington vs. ', '')}
                </button>
              );
            })}
          </div>

          {/* Case Details Card */}
          <div className="bg-[#F9F8F6] border border-[#E5E3DF] p-6 md:p-8">
            {/* Case Header */}
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pb-6 border-b border-[#E5E3DF]">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="px-2 py-0.5 bg-[#1A1A1A] text-white text-[10px] font-mono uppercase tracking-wider">
                    {selectedCase.caseNumber}
                  </span>
                  <span className="text-xs text-[#8C8A84] font-mono">{selectedCase.dates}</span>
                  <span className="text-xs text-[#8C8A84] font-semibold">• {selectedCase.jurisdiction}</span>
                </div>
                <h3 className="text-2xl font-serif font-medium text-[#1A1A1A]">{selectedCase.title}</h3>
                <p className="text-sm font-medium text-[#55534E] mt-1">Cause: {selectedCase.cause}</p>
              </div>

              <div className="bg-[#F1EFEC] p-4 border border-[#E5E3DF] md:min-w-[280px]">
                <span className="text-[9px] uppercase font-bold tracking-widest text-[#8C8A84] block mb-1">
                  Disposition / Status
                </span>
                <p className="text-xs font-serif font-medium text-[#1A1A1A]">{selectedCase.outcome}</p>
                <span className="text-[10px] text-[#55534E] block mt-2">
                  Presiding: <strong className="text-[#1A1A1A]">{selectedCase.presidingJudge}</strong>
                </span>
              </div>
            </div>

            {/* Inner Tab Navigation */}
            <div className="flex gap-6 border-b border-[#E5E3DF] my-6 text-xs uppercase tracking-wider font-semibold">
              <button
                onClick={() => setActiveTab('overview')}
                className={`pb-2 border-b-2 transition-all ${
                  activeTab === 'overview' ? 'border-[#1A1A1A] text-[#1A1A1A]' : 'border-transparent text-[#8C8A84] hover:text-[#1A1A1A]'
                }`}
              >
                Executive Summary
              </button>
              <button
                onClick={() => setActiveTab('collapse')}
                className={`pb-2 border-b-2 transition-all ${
                  activeTab === 'collapse' ? 'border-[#1A1A1A] text-[#1A1A1A]' : 'border-transparent text-[#8C8A84] hover:text-[#1A1A1A]'
                }`}
              >
                Procedural Breakdown
              </button>
              <button
                onClick={() => setActiveTab('violations')}
                className={`pb-2 border-b-2 transition-all ${
                  activeTab === 'violations' ? 'border-[#1A1A1A] text-[#1A1A1A]' : 'border-transparent text-[#8C8A84] hover:text-[#1A1A1A]'
                }`}
              >
                Constitutional Claims
              </button>
              <button
                onClick={() => setActiveTab('reforms')}
                className={`pb-2 border-b-2 transition-all ${
                  activeTab === 'reforms' ? 'border-[#1A1A1A] text-[#1A1A1A]' : 'border-transparent text-[#8C8A84] hover:text-[#1A1A1A]'
                }`}
              >
                Proposed Reforms
              </button>
            </div>

            {/* Tab Contents */}
            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h4 className="text-xs uppercase tracking-widest font-bold text-[#1A1A1A] flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#8C8A84]" /> Case Summary
                  </h4>
                  <p className="text-sm text-[#55534E] leading-relaxed font-sans">{selectedCase.summary}</p>
                </div>
                <div className="space-y-4">
                  <h4 className="text-xs uppercase tracking-widest font-bold text-[#1A1A1A] flex items-center gap-2">
                    <Scale className="w-4 h-4 text-[#8C8A84]" /> Contextual Origins
                  </h4>
                  <p className="text-sm text-[#55534E] leading-relaxed font-sans">{selectedCase.contextualOrigins}</p>
                </div>
              </div>
            )}

            {activeTab === 'collapse' && (
              <div className="space-y-6">
                <div className="bg-[#F1EFEC] p-6 border-l-4 border-[#1A1A1A]">
                  <h4 className="text-xs uppercase tracking-widest font-bold text-[#1A1A1A] mb-2">
                    Procedural Mechanics & Sequence
                  </h4>
                  <p className="text-sm text-[#1A1A1A] font-serif leading-relaxed">{selectedCase.proceduralCollapse}</p>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs uppercase tracking-widest font-bold text-[#1A1A1A] flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-[#8C8A84]" /> Key Systemic Vulnerabilities Exposed
                  </h4>
                  <ul className="space-y-2">
                    {selectedCase.keyVulnerabilities.map((vuln, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-xs text-[#55534E] bg-white p-3 border border-[#E5E3DF]">
                        <span className="font-mono text-[#8C8A84] font-bold">0{idx + 1}.</span>
                        <span>{vuln}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'violations' && (
              <div className="space-y-4">
                <h4 className="text-xs uppercase tracking-widest font-bold text-[#1A1A1A] mb-4">
                  Constitutional & Statutory Rights Implicated
                </h4>
                <div className="grid grid-cols-1 gap-4">
                  {selectedCase.constitutionalViolations.map((v, idx) => (
                    <div key={idx} className="border border-[#E5E3DF] bg-white p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span className="px-2 py-1 bg-[#F1EFEC] font-mono text-[10px] font-bold text-[#1A1A1A] border border-[#DCDAD7]">
                          {v.amendment}
                        </span>
                        <p className="text-xs text-[#1A1A1A] font-medium">{v.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'reforms' && (
              <div className="space-y-4">
                <h4 className="text-xs uppercase tracking-widest font-bold text-[#1A1A1A] flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#8C8A84]" /> Prescribed Legislative & Policy Reforms
                </h4>
                <div className="space-y-3">
                  {selectedCase.proposedReforms.map((reform, idx) => (
                    <div key={idx} className="flex items-start gap-3 bg-white p-4 border border-[#E5E3DF]">
                      <ArrowRight className="w-4 h-4 text-[#1A1A1A] shrink-0 mt-0.5" />
                      <span className="text-xs text-[#1A1A1A] font-medium leading-relaxed">{reform}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </>
      )}

      {/* VIEW MODE 2: SIDE-BY-SIDE COMPARISON */}
      {viewMode === 'compare' && (
        <div className="space-y-6">
          {/* Comparison Selector Bar */}
          <div className="bg-[#F1EFEC] border border-[#E5E3DF] p-4 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            {/* Case A Selection */}
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-mono font-bold text-[#8C8A84] block">
                Primary Benchmark (Case A)
              </label>
              <select
                value={selectedCaseId}
                onChange={(e) => setSelectedCaseId(e.target.value)}
                className="w-full bg-white border border-[#E5E3DF] p-2 text-xs font-serif text-[#1A1A1A] font-medium focus:outline-none focus:border-[#1A1A1A]"
              >
                {CASE_STUDIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.caseNumber} - {c.title}
                  </option>
                ))}
              </select>
            </div>

            {/* Case B Selection */}
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-mono font-bold text-[#8C8A84] block">
                Comparative Matter (Case B)
              </label>
              <select
                value={compareCaseId}
                onChange={(e) => setCompareCaseId(e.target.value)}
                className="w-full bg-white border border-[#E5E3DF] p-2 text-xs font-serif text-[#1A1A1A] font-medium focus:outline-none focus:border-[#1A1A1A]"
              >
                {CASE_STUDIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.caseNumber} - {c.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Side-By-Side Comparison Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* COLUMN 1: CASE A */}
            <div className="bg-[#F9F8F6] border-2 border-[#1A1A1A] p-6 space-y-6">
              <div className="border-b border-[#E5E3DF] pb-4">
                <span className="px-2 py-0.5 bg-[#1A1A1A] text-white text-[9px] font-mono uppercase tracking-wider mb-2 inline-block">
                  Case A • {selectedCase.caseNumber}
                </span>
                <h3 className="text-xl font-serif font-medium text-[#1A1A1A]">{selectedCase.title}</h3>
                <p className="text-xs text-[#55534E] font-medium mt-1">Cause: {selectedCase.cause}</p>
                <div className="mt-2 text-[11px] font-mono text-[#8C8A84]">{selectedCase.dates} • {selectedCase.jurisdiction}</div>
              </div>

              {/* Timeline Metrics */}
              {(() => {
                const t = getTimelineData(selectedCase.id);
                return (
                  <div className="bg-[#F1EFEC] p-4 border border-[#E5E3DF] space-y-2">
                    <span className="text-[9px] uppercase font-bold text-[#8C8A84] block font-mono">Quantitative Timeline Metrics</span>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <span className="text-[10px] text-[#55534E] block">Custodial Days</span>
                        <strong className="text-sm font-mono text-[#1A1A1A]">{t?.custodialDays ?? 0} days</strong>
                      </div>
                      <div>
                        <span className="text-[10px] text-[#55534E] block">Procedural Limbo</span>
                        <strong className="text-sm font-mono text-[#1A1A1A]">{t?.proceduralStagnationDays ?? 0} days</strong>
                      </div>
                    </div>
                    <div className="pt-2 border-t border-[#DCDAD7]">
                      <span className="text-[10px] text-[#8C8A84] block font-mono">Primary Bottleneck:</span>
                      <span className="text-xs font-medium text-[#1A1A1A]">{t?.bottleneckType}</span>
                    </div>
                  </div>
                );
              })()}

              {/* Disposition */}
              <div className="space-y-1">
                <span className="text-[10px] uppercase font-bold text-[#8C8A84] block font-mono">Disposition & Outcome</span>
                <p className="text-xs font-serif font-semibold text-[#1A1A1A] bg-white p-3 border border-[#E5E3DF]">{selectedCase.outcome}</p>
              </div>

              {/* Summary */}
              <div className="space-y-1">
                <span className="text-[10px] uppercase font-bold text-[#8C8A84] block font-mono">Core Case Summary</span>
                <p className="text-xs text-[#55534E] leading-relaxed bg-white p-3 border border-[#E5E3DF]">{selectedCase.summary}</p>
              </div>

              {/* Constitutional Claims */}
              <div className="space-y-2">
                <span className="text-[10px] uppercase font-bold text-[#8C8A84] block font-mono">Constitutional Violations</span>
                <div className="space-y-1.5">
                  {selectedCase.constitutionalViolations.map((v, i) => (
                    <div key={i} className="bg-white p-2.5 border border-[#E5E3DF] text-xs">
                      <span className="font-mono font-bold text-[#1A1A1A] block text-[10px] mb-0.5">{v.amendment}</span>
                      <span className="text-[#55534E]">{v.description}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Systemic Vulnerabilities */}
              <div className="space-y-2">
                <span className="text-[10px] uppercase font-bold text-[#8C8A84] block font-mono">Systemic Vulnerabilities</span>
                <ul className="space-y-1">
                  {selectedCase.keyVulnerabilities.map((vuln, i) => (
                    <li key={i} className="text-xs text-[#55534E] bg-white p-2.5 border border-[#E5E3DF] flex items-start gap-2">
                      <span className="font-mono text-[#8C8A84] font-bold shrink-0">•</span>
                      <span>{vuln}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* COLUMN 2: CASE B */}
            <div className="bg-[#F9F8F6] border-2 border-[#8C8A84] p-6 space-y-6">
              <div className="border-b border-[#E5E3DF] pb-4">
                <span className="px-2 py-0.5 bg-[#8C8A84] text-white text-[9px] font-mono uppercase tracking-wider mb-2 inline-block">
                  Case B • {compareCase.caseNumber}
                </span>
                <h3 className="text-xl font-serif font-medium text-[#1A1A1A]">{compareCase.title}</h3>
                <p className="text-xs text-[#55534E] font-medium mt-1">Cause: {compareCase.cause}</p>
                <div className="mt-2 text-[11px] font-mono text-[#8C8A84]">{compareCase.dates} • {compareCase.jurisdiction}</div>
              </div>

              {/* Timeline Metrics */}
              {(() => {
                const t = getTimelineData(compareCase.id);
                return (
                  <div className="bg-[#F1EFEC] p-4 border border-[#E5E3DF] space-y-2">
                    <span className="text-[9px] uppercase font-bold text-[#8C8A84] block font-mono">Quantitative Timeline Metrics</span>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <span className="text-[10px] text-[#55534E] block">Custodial Days</span>
                        <strong className="text-sm font-mono text-[#1A1A1A]">{t?.custodialDays ?? 0} days</strong>
                      </div>
                      <div>
                        <span className="text-[10px] text-[#55534E] block">Procedural Limbo</span>
                        <strong className="text-sm font-mono text-[#1A1A1A]">{t?.proceduralStagnationDays ?? 0} days</strong>
                      </div>
                    </div>
                    <div className="pt-2 border-t border-[#DCDAD7]">
                      <span className="text-[10px] text-[#8C8A84] block font-mono">Primary Bottleneck:</span>
                      <span className="text-xs font-medium text-[#1A1A1A]">{t?.bottleneckType}</span>
                    </div>
                  </div>
                );
              })()}

              {/* Disposition */}
              <div className="space-y-1">
                <span className="text-[10px] uppercase font-bold text-[#8C8A84] block font-mono">Disposition & Outcome</span>
                <p className="text-xs font-serif font-semibold text-[#1A1A1A] bg-white p-3 border border-[#E5E3DF]">{compareCase.outcome}</p>
              </div>

              {/* Summary */}
              <div className="space-y-1">
                <span className="text-[10px] uppercase font-bold text-[#8C8A84] block font-mono">Core Case Summary</span>
                <p className="text-xs text-[#55534E] leading-relaxed bg-white p-3 border border-[#E5E3DF]">{compareCase.summary}</p>
              </div>

              {/* Constitutional Claims */}
              <div className="space-y-2">
                <span className="text-[10px] uppercase font-bold text-[#8C8A84] block font-mono">Constitutional Violations</span>
                <div className="space-y-1.5">
                  {compareCase.constitutionalViolations.map((v, i) => (
                    <div key={i} className="bg-white p-2.5 border border-[#E5E3DF] text-xs">
                      <span className="font-mono font-bold text-[#1A1A1A] block text-[10px] mb-0.5">{v.amendment}</span>
                      <span className="text-[#55534E]">{v.description}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Systemic Vulnerabilities */}
              <div className="space-y-2">
                <span className="text-[10px] uppercase font-bold text-[#8C8A84] block font-mono">Systemic Vulnerabilities</span>
                <ul className="space-y-1">
                  {compareCase.keyVulnerabilities.map((vuln, i) => (
                    <li key={i} className="text-xs text-[#55534E] bg-white p-2.5 border border-[#E5E3DF] flex items-start gap-2">
                      <span className="font-mono text-[#8C8A84] font-bold shrink-0">•</span>
                      <span>{vuln}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

