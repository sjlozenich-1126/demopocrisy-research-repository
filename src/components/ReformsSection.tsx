import React, { useState } from 'react';
import { CONSOLIDATED_REFORMS, ReformItem } from '../data/researchData';
import { ShieldCheck, Filter, ArrowUpRight, CheckSquare } from 'lucide-react';

export const ReformsSection: React.FC = () => {
  const [selectedDomain, setSelectedDomain] = useState<string>('All');

  const domains = ['All', ...Array.from(new Set(CONSOLIDATED_REFORMS.map(r => r.domain)))];

  const filteredReforms = selectedDomain === 'All'
    ? CONSOLIDATED_REFORMS
    : CONSOLIDATED_REFORMS.filter(r => r.domain === selectedDomain);

  const getPriorityStyle = (priority: ReformItem['priority']) => {
    switch (priority) {
      case 'Critical':
        return 'bg-[#1A1A1A] text-white';
      case 'High':
        return 'bg-[#8C8A84] text-white';
      case 'Moderate':
        return 'bg-[#F1EFEC] text-[#1A1A1A] border border-[#DCDAD7]';
      case 'Gap':
        return 'bg-[#E5E3DF] text-[#1A1A1A] border border-[#1A1A1A] font-bold';
      default:
        return 'bg-[#F1EFEC] text-[#55534E]';
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-[#E5E3DF] pb-4 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#8C8A84]">
            Module 03 / Prescriptive Agenda
          </span>
          <h2 className="text-3xl font-serif font-medium text-[#1A1A1A] mt-1">
            Consolidated Legislative & Policy Reforms
          </h2>
        </div>
        <p className="text-xs text-[#55534E] max-w-md">
          31 total reforms catalogued across 7 institutional domains to restore procedural integrity, due process safeguards, and data accountability.
        </p>
      </div>

      {/* Domain Filters */}
      <div className="flex flex-wrap gap-2 pb-2 border-b border-[#E5E3DF]">
        <span className="text-xs font-bold text-[#8C8A84] self-center mr-2 uppercase tracking-wider flex items-center gap-1">
          <Filter className="w-3 h-3" /> Filter Domain:
        </span>
        {domains.map((dom) => (
          <button
            key={dom}
            onClick={() => setSelectedDomain(dom)}
            className={`px-3 py-1.5 text-xs font-medium transition-all ${
              selectedDomain === dom
                ? 'bg-[#1A1A1A] text-white font-semibold'
                : 'bg-[#F1EFEC] text-[#55534E] hover:text-[#1A1A1A] border border-[#E5E3DF]'
            }`}
          >
            {dom}
          </button>
        ))}
      </div>

      {/* Reforms Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredReforms.map((reform) => (
          <div key={reform.id} className="bg-[#F9F8F6] border border-[#E5E3DF] p-6 flex flex-col justify-between hover:border-[#1A1A1A] transition-all">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[9px] uppercase tracking-widest font-mono font-bold text-[#8C8A84]">
                  {reform.domain}
                </span>
                <span className={`px-2 py-0.5 text-[9px] uppercase tracking-wider font-mono ${getPriorityStyle(reform.priority)}`}>
                  {reform.priority} Priority
                </span>
              </div>

              <h3 className="text-lg font-serif font-medium text-[#1A1A1A] mb-2 flex items-start justify-between gap-2">
                <span>{reform.id}. {reform.title}</span>
              </h3>

              <p className="text-xs text-[#55534E] leading-relaxed mb-4">
                {reform.description}
              </p>
            </div>

            <div className="pt-3 border-t border-[#E5E3DF] flex items-center justify-between">
              <span className="text-[10px] text-[#8C8A84] font-mono">
                Source: {reform.associatedCases.join(', ')}
              </span>
              <span className="text-[10px] uppercase font-bold text-[#1A1A1A] flex items-center gap-1">
                Policy Draft <ArrowUpRight className="w-3 h-3" />
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
