import React, { useState } from 'react';
import { useArchive } from '../context/ArchiveContext';
import { AnalysisArticle } from '../types';
import { BookOpen, Calendar, Clock, Tag, User, Search, Filter, ArrowRight, X, ChevronRight, Share2, Check } from 'lucide-react';

export const AnalysisSection: React.FC = () => {
  const { analysisArticles, isAdmin } = useArchive();
  const [selectedArticle, setSelectedArticle] = useState<AnalysisArticle | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories = [
    'All',
    'Procedural Due Process',
    'Institutional Systems',
    'Forensic Data',
    'Legal Commentary',
    'Case Deep Dive'
  ];

  const filteredArticles = analysisArticles.filter(art => {
    // Non-admin sees only published
    if (!isAdmin && art.status !== 'published') return false;

    // Category filter
    if (selectedCategory !== 'All' && art.category !== selectedCategory) return false;

    // Search query
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        art.title.toLowerCase().includes(q) ||
        art.excerpt.toLowerCase().includes(q) ||
        art.content.toLowerCase().includes(q) ||
        art.tags.some(t => t.toLowerCase().includes(q))
      );
    }
    return true;
  });

  const handleShare = (art: AnalysisArticle) => {
    const shareText = `${art.title} — Demopocrisy Research Journal`;
    navigator.clipboard.writeText(`${shareText}\n${window.location.origin}`);
    setCopiedId(art.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-[#E5E3DF] pb-4 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#8C8A84]">
            Module 05 / Research Journal & Commentary
          </span>
          <h2 className="text-3xl font-serif font-medium text-[#1A1A1A] mt-1">
            Analysis, Blog & Forensic Essays
          </h2>
        </div>
        <p className="text-xs text-[#55534E] max-w-md">
          Peer-oriented forensic commentary, systems critique, legal analysis, and empirical case studies on procedural justice.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4 bg-[#F1EFEC] p-4 border border-[#E5E3DF]">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-thin">
          <Filter className="w-3.5 h-3.5 text-[#8C8A84] shrink-0" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 text-xs font-mono uppercase tracking-wider transition-all whitespace-nowrap ${
                selectedCategory === cat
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
            placeholder="Search analysis & essays..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-[#E5E3DF] text-xs py-1.5 pl-9 pr-3 text-[#1A1A1A] placeholder-[#8C8A84] focus:outline-none focus:border-[#1A1A1A]"
          />
        </div>
      </div>

      {/* Article Grid / Feed */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredArticles.length === 0 ? (
          <div className="col-span-full bg-[#F9F8F6] border border-dashed border-[#8C8A84] p-12 text-center text-xs text-[#55534E]">
            No analysis essays match your query or category selection.
          </div>
        ) : (
          filteredArticles.map((art) => (
            <article
              key={art.id}
              className="bg-[#F9F8F6] border border-[#E5E3DF] p-6 flex flex-col justify-between hover:border-[#1A1A1A] transition-all group cursor-pointer space-y-4"
              onClick={() => setSelectedArticle(art)}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 bg-[#1A1A1A] text-white font-mono text-[9px] uppercase tracking-widest">
                    {art.category}
                  </span>
                  {isAdmin && (
                    <span className={`px-2 py-0.5 text-[9px] font-mono uppercase font-bold border ${
                      art.status === 'published' 
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-200' 
                        : art.status === 'under_review' 
                        ? 'bg-amber-50 text-amber-800 border-amber-200' 
                        : 'bg-gray-100 text-gray-700 border-gray-300'
                    }`}>
                      {art.status}
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-serif font-medium text-[#1A1A1A] group-hover:underline leading-snug">
                  {art.title}
                </h3>

                <p className="text-xs text-[#55534E] leading-relaxed line-clamp-3">
                  {art.excerpt}
                </p>
              </div>

              <div className="space-y-4 border-t border-[#E5E3DF] pt-4">
                {/* Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {art.tags.slice(0, 3).map((tag, idx) => (
                    <span key={idx} className="bg-[#F1EFEC] text-[#55534E] text-[10px] font-mono px-2 py-0.5 border border-[#E5E3DF]">
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Footer Metadata */}
                <div className="flex items-center justify-between text-[10px] text-[#8C8A84] font-mono pt-1">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-[#8C8A84]" /> {art.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#8C8A84]" /> {art.readTime}
                    </span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#1A1A1A] group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </article>
          ))
        )}
      </div>

      {/* Full Article Modal Reader */}
      {selectedArticle && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-[#F9F8F6] border-2 border-[#1A1A1A] w-full max-w-4xl max-h-[90vh] flex flex-col p-6 md:p-10 shadow-xl space-y-6 overflow-y-auto">
            {/* Modal Navigation */}
            <div className="flex justify-between items-start border-b border-[#E5E3DF] pb-4">
              <div className="space-y-2">
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="px-2 py-0.5 bg-[#1A1A1A] text-white font-mono text-[9px] uppercase tracking-widest">
                    {selectedArticle.category}
                  </span>
                  <span className="text-xs text-[#8C8A84] font-mono flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> {selectedArticle.date}
                  </span>
                  <span className="text-xs text-[#8C8A84] font-mono flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {selectedArticle.readTime}
                  </span>
                  <span className="text-xs text-[#8C8A84] font-mono flex items-center gap-1">
                    <User className="w-3 h-3" /> {selectedArticle.author}
                  </span>
                </div>
                <h3 className="text-2xl md:text-3xl font-serif font-medium text-[#1A1A1A]">
                  {selectedArticle.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleShare(selectedArticle)}
                  className="p-2 bg-[#F1EFEC] hover:bg-[#1A1A1A] hover:text-white transition-all text-[#1A1A1A] border border-[#E5E3DF] flex items-center gap-1 text-xs font-mono"
                  title="Copy citation link"
                >
                  {copiedId === selectedArticle.id ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
                </button>
                <button 
                  onClick={() => setSelectedArticle(null)}
                  className="p-2 hover:bg-[#E5E3DF] transition-all text-[#1A1A1A]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Article Excerpt */}
            <div className="bg-[#F1EFEC] p-4 border-l-4 border-[#1A1A1A] text-sm text-[#1A1A1A] font-serif italic">
              "{selectedArticle.excerpt}"
            </div>

            {/* Article Body Content */}
            <div className="space-y-4 font-sans text-sm leading-relaxed text-[#1A1A1A] whitespace-pre-line bg-white p-6 border border-[#E5E3DF]">
              {selectedArticle.content}
            </div>

            {/* Tags & Footer */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-t border-[#E5E3DF] pt-4 gap-4">
              <div className="flex items-center gap-2 flex-wrap">
                <Tag className="w-3.5 h-3.5 text-[#8C8A84]" />
                {selectedArticle.tags.map((tag, i) => (
                  <span key={i} className="bg-[#F1EFEC] text-[#1A1A1A] text-[10px] font-mono px-2 py-0.5 border border-[#E5E3DF]">
                    #{tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-3">
                <span className="text-[10px] font-mono text-[#8C8A84]">
                  Demopocrisy Forensic Audit Series
                </span>
                <button 
                  onClick={() => setSelectedArticle(null)}
                  className="px-4 py-2 bg-[#1A1A1A] text-white text-xs font-mono uppercase font-semibold"
                >
                  Close Article
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
