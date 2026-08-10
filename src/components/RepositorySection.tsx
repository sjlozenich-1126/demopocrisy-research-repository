import React, { useState } from 'react';
import { useArchive } from '../context/ArchiveContext';
import { DocumentRef } from '../types';
import { FileText, Download, Lock, CheckCircle, Search, ExternalLink, Filter, Eye, ShieldAlert, Sparkles, X } from 'lucide-react';

export const RepositorySection: React.FC = () => {
  const { documents, isAdmin } = useArchive();
  const [selectedDoc, setSelectedDoc] = useState<DocumentRef | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('All');

  // Filter documents according to admin status & search
  const visibleDocuments = documents.filter(doc => {
    // Non-admin only sees published items
    if (!isAdmin && doc.status !== 'published') return false;
    
    // Type filter
    if (typeFilter !== 'All' && doc.type !== typeFilter) return false;

    // Search query
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        doc.title.toLowerCase().includes(q) ||
        doc.code.toLowerCase().includes(q) ||
        doc.summary.toLowerCase().includes(q) ||
        doc.scope.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const categories = ['All', 'Master Report', 'Compendium', 'Network Analysis', 'Legal Audit', 'Court Filing', 'Administrative Record'];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-[#E5E3DF] pb-4 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#8C8A84]">
            Module 04 / Document & Evidence Index
          </span>
          <h2 className="text-3xl font-serif font-medium text-[#1A1A1A] mt-1">
            Research & Evidentiary Archive
          </h2>
        </div>
        <p className="text-xs text-[#55534E] max-w-md">
          Primary source reports, social network analysis datasets, forensic medical audits, and e-filed court documents.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4 bg-[#F1EFEC] p-4 border border-[#E5E3DF]">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-thin">
          <Filter className="w-3.5 h-3.5 text-[#8C8A84] shrink-0" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setTypeFilter(cat)}
              className={`px-3 py-1 text-xs font-mono uppercase tracking-wider transition-all whitespace-nowrap ${
                typeFilter === cat
                  ? 'bg-[#1A1A1A] text-white font-bold'
                  : 'bg-white text-[#55534E] hover:text-[#1A1A1A] border border-[#E5E3DF]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative md:w-72 shrink-0">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#8C8A84]" />
          <input
            type="text"
            placeholder="Search dossier repository..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-[#E5E3DF] text-xs py-1.5 pl-9 pr-3 text-[#1A1A1A] placeholder-[#8C8A84] focus:outline-none focus:border-[#1A1A1A]"
          />
        </div>
      </div>

      {/* Document Grid */}
      <div className="space-y-4">
        {visibleDocuments.length === 0 ? (
          <div className="bg-[#F9F8F6] border border-dashed border-[#8C8A84] p-12 text-center text-xs text-[#55534E]">
            No repository documents found matching criteria.
          </div>
        ) : (
          visibleDocuments.map((doc) => (
            <div 
              key={doc.id} 
              className="bg-[#F9F8F6] border border-[#E5E3DF] p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-[#1A1A1A] transition-all relative"
            >
              <div className="space-y-2 max-w-2xl">
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="px-2 py-0.5 bg-[#1A1A1A] text-white font-mono text-[9px] uppercase tracking-widest">
                    {doc.type}
                  </span>
                  <span className="text-xs font-mono text-[#8C8A84]">{doc.code}</span>
                  <span className="text-xs text-[#8C8A84]">• {doc.date}</span>

                  {isAdmin && (
                    <span className={`px-2 py-0.5 text-[9px] font-mono uppercase font-bold border ${
                      doc.status === 'published' 
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-200' 
                        : doc.status === 'under_review' 
                        ? 'bg-amber-50 text-amber-800 border-amber-200' 
                        : 'bg-gray-100 text-gray-700 border-gray-300'
                    }`}>
                      STATUS: {doc.status}
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-serif font-medium text-[#1A1A1A]">{doc.title}</h3>
                <p className="text-xs text-[#55534E] leading-relaxed">{doc.summary}</p>
                
                <div className="text-[10px] text-[#8C8A84] font-mono">
                  Scope: <strong className="text-[#1A1A1A]">{doc.scope}</strong>
                  {doc.author && <span> • Author: <strong className="text-[#1A1A1A]">{doc.author}</strong></span>}
                </div>
              </div>

              <div className="flex flex-col gap-2 shrink-0 md:items-end">
                <button 
                  onClick={() => setSelectedDoc(doc)}
                  className="px-4 py-2 bg-[#F1EFEC] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white border border-[#DCDAD7] text-xs font-medium font-mono uppercase tracking-wider transition-all flex items-center gap-2"
                >
                  <FileText className="w-3.5 h-3.5" /> Read Dossier
                </button>
                <span className="text-[9px] text-[#8C8A84] font-mono flex items-center gap-1">
                  <CheckCircle className="w-3 h-3 text-emerald-700" /> Peer Reviewed ILSF
                </span>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Dossier Modal Reader */}
      {selectedDoc && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-[#F9F8F6] border-2 border-[#1A1A1A] w-full max-w-3xl max-h-[85vh] flex flex-col p-6 md:p-8 shadow-xl space-y-6 overflow-y-auto">
            <div className="flex justify-between items-start border-b border-[#E5E3DF] pb-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-0.5 bg-[#1A1A1A] text-white font-mono text-[9px] uppercase tracking-widest">
                    {selectedDoc.type}
                  </span>
                  <span className="text-xs font-mono text-[#8C8A84]">{selectedDoc.code}</span>
                  <span className="text-xs text-[#8C8A84]">• {selectedDoc.date}</span>
                </div>
                <h3 className="text-2xl font-serif font-medium text-[#1A1A1A]">{selectedDoc.title}</h3>
              </div>
              <button 
                onClick={() => setSelectedDoc(null)}
                className="p-1 hover:bg-[#E5E3DF] transition-all text-[#1A1A1A]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs leading-relaxed text-[#1A1A1A]">
              <div className="bg-[#F1EFEC] p-4 border border-[#E5E3DF]">
                <span className="text-[10px] font-mono uppercase font-bold text-[#8C8A84] block mb-1">
                  Dossier Executive Summary
                </span>
                <p className="font-serif text-sm font-medium">{selectedDoc.summary}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-[11px] font-mono border-y border-[#E5E3DF] py-3 text-[#55534E]">
                <div>
                  <span className="text-[#8C8A84] block">Scope & Jurisdiction</span>
                  <strong className="text-[#1A1A1A]">{selectedDoc.scope}</strong>
                </div>
                <div>
                  <span className="text-[#8C8A84] block">Index Classification</span>
                  <strong className="text-[#1A1A1A]">International Legal Studies Framework (ILSF)</strong>
                </div>
              </div>

              {selectedDoc.content ? (
                <div className="space-y-3 pt-2">
                  <h4 className="font-mono text-[10px] uppercase font-bold text-[#8C8A84]">Full Dossier Text</h4>
                  <div className="bg-white p-6 border border-[#E5E3DF] whitespace-pre-line font-mono text-[11px] leading-relaxed text-[#1A1A1A]">
                    {selectedDoc.content}
                  </div>
                </div>
              ) : (
                <div className="bg-white p-6 border border-[#E5E3DF] text-center space-y-2">
                  <FileText className="w-8 h-8 text-[#8C8A84] mx-auto" />
                  <p className="text-xs font-medium text-[#1A1A1A]">Official Court & Research Records Attached</p>
                  <p className="text-[11px] text-[#8C8A84]">
                    This official dossier is verified under index <strong className="font-mono">{selectedDoc.code}</strong>. Certified court transcripts, Kumu network topology files, and medical logs are archived under court case records.
                  </p>
                </div>
              )}
            </div>

            <div className="flex justify-between items-center pt-4 border-t border-[#E5E3DF]">
              <span className="text-[10px] font-mono text-[#8C8A84]">
                Verified Legal Research Archive • King County & Seattle
              </span>
              <button 
                onClick={() => setSelectedDoc(null)}
                className="px-4 py-2 bg-[#1A1A1A] text-white text-xs font-mono uppercase font-semibold"
              >
                Close Dossier
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Access Note */}
      <div className="bg-[#F1EFEC] p-6 border border-[#DCDAD7] flex items-start gap-4">
        <Lock className="w-5 h-5 text-[#8C8A84] shrink-0 mt-0.5" />
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">
            Academic & Legal Research Citation Notice
          </h4>
          <p className="text-xs text-[#55534E] leading-relaxed">
            All reports, data models, and case audits contained in this archive are published for academic research, legal studies, and policy development under the International Legal Studies Framework (ILSF). Case references correspond directly to King County Superior Court and Seattle Municipal Court docket records (2021–2026).
          </p>
        </div>
      </div>
    </div>
  );
};
