import React from 'react';
import { NETWORK_METRICS } from '../data/researchData';
import { Network, GitCommit, ShieldAlert, Cpu, CheckCircle2 } from 'lucide-react';

export const NetworkSection: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-[#E5E3DF] pb-4 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#8C8A84]">
            Module 02 / Quantitative Systems Analysis
          </span>
          <h2 className="text-3xl font-serif font-medium text-[#1A1A1A] mt-1">
            Social Network Analysis & Structural Metrics
          </h2>
        </div>
        <p className="text-xs text-[#55534E] max-w-md">
          Structured Kumu mapping (57 Nodes, 80 Connections) analyzing betweenness centrality, closeness, degree, and reach efficiency across four node categories.
        </p>
      </div>

      {/* Metric Cards Banner */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-[#F1EFEC] p-5 border border-[#E5E3DF]">
          <span className="text-[10px] uppercase font-bold text-[#8C8A84] block mb-1">Total Nodes</span>
          <span className="text-3xl font-serif font-bold text-[#1A1A1A]">57</span>
          <span className="text-[10px] text-[#55534E] block mt-1">Cases, Agencies, Pathologies, Reforms</span>
        </div>
        <div className="bg-[#F1EFEC] p-5 border border-[#E5E3DF]">
          <span className="text-[10px] uppercase font-bold text-[#8C8A84] block mb-1">Structural Edges</span>
          <span className="text-3xl font-serif font-bold text-[#1A1A1A]">80</span>
          <span className="text-[10px] text-[#55534E] block mt-1">Directional Relationship Links</span>
        </div>
        <div className="bg-[#F1EFEC] p-5 border border-[#E5E3DF]">
          <span className="text-[10px] uppercase font-bold text-[#8C8A84] block mb-1">Highest Betweenness</span>
          <span className="text-lg font-serif font-bold text-[#1A1A1A]">SPD (0.0040)</span>
          <span className="text-[10px] text-[#55534E] block mt-1">Sole Structural Inter-System Bridge</span>
        </div>
        <div className="bg-[#F1EFEC] p-5 border border-[#E5E3DF]">
          <span className="text-[10px] uppercase font-bold text-[#8C8A84] block mb-1">Highest Degree</span>
          <span className="text-lg font-serif font-bold text-[#1A1A1A]">Case 21-1-04347-2</span>
          <span className="text-[10px] text-[#55534E] block mt-1">15 Active Structural Connections</span>
        </div>
      </div>

      {/* Main Structural Findings */}
      <div className="bg-[#F9F8F6] border border-[#E5E3DF] p-6 md:p-8 space-y-6">
        <h3 className="text-xs uppercase tracking-widest font-bold text-[#1A1A1A] flex items-center gap-2">
          <Network className="w-4 h-4 text-[#8C8A84]" /> Four Key Structural Network Findings
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-5 border border-[#E5E3DF] space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-mono font-bold bg-[#1A1A1A] text-white px-2 py-0.5">Finding 01</span>
              <h4 className="text-sm font-serif font-semibold text-[#1A1A1A]">Single Enforcement Chokepoint</h4>
            </div>
            <p className="text-xs text-[#55534E] leading-relaxed">
              Seattle Police Department holds the sole meaningful betweenness centrality (0.0040) in the network. All prosecutorial and judicial bodies have near-zero betweenness, meaning accountability and information flow bottleneck strictly at police intake.
            </p>
          </div>

          <div className="bg-white p-5 border border-[#E5E3DF] space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-mono font-bold bg-[#1A1A1A] text-white px-2 py-0.5">Finding 02</span>
              <h4 className="text-sm font-serif font-semibold text-[#1A1A1A]">Cases as System Infrastructure</h4>
            </div>
            <p className="text-xs text-[#55534E] leading-relaxed">
              Legal case events — not institutional agencies — hold the highest degree, closeness, and reach values. Agencies act as passive recipients of case pressure rather than self-reforming initiators.
            </p>
          </div>

          <div className="bg-white p-5 border border-[#E5E3DF] space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-mono font-bold bg-[#1A1A1A] text-white px-2 py-0.5">Finding 03</span>
              <h4 className="text-sm font-serif font-semibold text-[#1A1A1A]">Medicalization Pipeline Efficiency</h4>
            </div>
            <p className="text-xs text-[#55534E] leading-relaxed">
              Case 658959 exhibits the highest reach efficiency (0.025). A single undocumented medical transfer cascades through Harborview, DOC, competency frameworks, and reform nodes simultaneously.
            </p>
          </div>

          <div className="bg-white p-5 border border-[#E5E3DF] space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-mono font-bold bg-[#1A1A1A] text-white px-2 py-0.5">Finding 04</span>
              <h4 className="text-sm font-serif font-semibold text-[#1A1A1A]">Economic Incentivization Gap</h4>
            </div>
            <p className="text-xs text-[#55534E] leading-relaxed">
              Case 664676 provides the sole 'Root cause mechanism' link (to Economic Incentivization of Detention during labor negotiations), yet no corresponding reform node existed in prior models.
            </p>
          </div>
        </div>
      </div>

      {/* Network Metrics Table */}
      <div className="bg-[#F9F8F6] border border-[#E5E3DF] p-6 space-y-4">
        <h3 className="text-xs uppercase tracking-widest font-bold text-[#1A1A1A]">
          Computed Kumu Network Topology Table
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-[#E5E3DF] bg-[#F1EFEC] text-[#8C8A84] uppercase font-bold text-[10px] tracking-wider">
                <th className="p-3">Rank</th>
                <th className="p-3">Node / Entity</th>
                <th className="p-3">Category</th>
                <th className="p-3">Degree</th>
                <th className="p-3">Betweenness</th>
                <th className="p-3">Closeness</th>
                <th className="p-3">Reach</th>
                <th className="p-3">Diagnostic Significance</th>
              </tr>
            </thead>
            <tbody className="divide-y border-[#E5E3DF] bg-white">
              {NETWORK_METRICS.map((metric) => (
                <tr key={metric.rank} className="hover:bg-[#F9F8F6] transition-colors">
                  <td className="p-3 font-mono font-bold text-[#8C8A84]">#{metric.rank}</td>
                  <td className="p-3 font-serif font-medium text-[#1A1A1A]">{metric.node}</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 text-[9px] font-mono uppercase bg-[#F1EFEC] text-[#1A1A1A] border border-[#DCDAD7]">
                      {metric.category}
                    </span>
                  </td>
                  <td className="p-3 font-mono text-[#55534E]">{metric.degree ?? '—'}</td>
                  <td className="p-3 font-mono text-[#55534E]">{metric.betweenness?.toFixed(4) ?? '—'}</td>
                  <td className="p-3 font-mono text-[#55534E]">{metric.closeness?.toFixed(3) ?? '—'}</td>
                  <td className="p-3 font-mono text-[#55534E]">{metric.reach ?? '—'}</td>
                  <td className="p-3 text-[#55534E] text-[11px] leading-relaxed max-w-xs">{metric.interpretation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
