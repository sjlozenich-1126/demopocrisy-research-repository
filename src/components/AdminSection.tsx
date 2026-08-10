import React, { useState } from 'react';
import { useArchive } from '../context/ArchiveContext';
import { DocumentRef, AnalysisArticle } from '../types';
import { 
  ShieldCheck, 
  Lock, 
  PlusCircle, 
  FileText, 
  BookOpen, 
  CheckCircle, 
  AlertTriangle, 
  Trash2, 
  Edit3, 
  GitBranch, 
  Copy, 
  Check, 
  Eye, 
  LogOut, 
  Layers, 
  Sparkles,
  ArrowRight,
  Send
} from 'lucide-react';

export const AdminSection: React.FC = () => {
  const { 
    isAdmin, 
    adminUsername, 
    login, 
    logout, 
    documents, 
    analysisArticles,
    addDocument, 
    updateDocumentStatus, 
    deleteDocument,
    addAnalysisArticle, 
    updateAnalysisStatus, 
    deleteAnalysisArticle,
    exportDataJSON 
  } = useArchive();

  // Login form state
  const [passcode, setPasscode] = useState('');
  const [loginError, setLoginError] = useState(false);

  // Admin active sub-tab
  const [adminTab, setAdminTab] = useState<'add_repo' | 'add_analysis' | 'review_queue' | 'github_sync'>('add_repo');

  // Form states for New Repository File
  const [docTitle, setDocTitle] = useState('');
  const [docCode, setDocCode] = useState('');
  const [docType, setDocType] = useState<DocumentRef['type']>('Master Report');
  const [docDate, setDocDate] = useState(new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }));
  const [docScope, setDocScope] = useState('King County & Seattle Municipal Courts');
  const [docSummary, setDocSummary] = useState('');
  const [docContent, setDocContent] = useState('');
  const [docStatus, setDocStatus] = useState<'published' | 'draft' | 'under_review'>('published');
  const [docSuccessMsg, setDocSuccessMsg] = useState('');

  // Form states for New Analysis Article
  const [artTitle, setArtTitle] = useState('');
  const [artCategory, setArtCategory] = useState<AnalysisArticle['category']>('Procedural Due Process');
  const [artAuthor, setArtAuthor] = useState('Shane J. Lozenich / Demopocrisy Collective');
  const [artDate, setArtDate] = useState(new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }));
  const [artReadTime, setArtReadTime] = useState('5 min read');
  const [artExcerpt, setArtExcerpt] = useState('');
  const [artContent, setArtContent] = useState('');
  const [artTags, setArtTags] = useState('Procedural Justice, Due Process, Systems Audit');
  const [artStatus, setArtStatus] = useState<'published' | 'draft' | 'under_review'>('published');
  const [artSuccessMsg, setArtSuccessMsg] = useState('');

  // GitHub Export Tool State
  const [copiedExport, setCopiedExport] = useState(false);

  // Handle Login submission
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = login(passcode, 'Admin Researcher');
    if (!success) {
      setLoginError(true);
    } else {
      setLoginError(false);
      setPasscode('');
    }
  };

  // Handle Adding Repository Document
  const handleAddDocument = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docTitle || !docSummary) return;

    addDocument({
      title: docTitle,
      code: docCode || `REF_${Date.now().toString().slice(-6)}`,
      type: docType,
      date: docDate,
      scope: docScope,
      summary: docSummary,
      content: docContent,
      status: docStatus,
      author: adminUsername || 'Admin Lead'
    });

    setDocSuccessMsg(`Successfully added document "${docTitle}" (${docStatus.toUpperCase()})`);
    setDocTitle('');
    setDocCode('');
    setDocSummary('');
    setDocContent('');
    setTimeout(() => setDocSuccessMsg(''), 4000);
  };

  // Handle Adding Analysis Article
  const handleAddAnalysis = (e: React.FormEvent) => {
    e.preventDefault();
    if (!artTitle || !artContent) return;

    const tagsArray = artTags
      .split(',')
      .map(t => t.trim())
      .filter(t => t.length > 0);

    addAnalysisArticle({
      title: artTitle,
      category: artCategory,
      author: artAuthor,
      date: artDate,
      readTime: artReadTime,
      excerpt: artExcerpt || artContent.slice(0, 150) + '...',
      content: artContent,
      tags: tagsArray,
      status: artStatus
    });

    setArtSuccessMsg(`Successfully created analysis essay "${artTitle}" (${artStatus.toUpperCase()})`);
    setArtTitle('');
    setArtExcerpt('');
    setArtContent('');
    setTimeout(() => setArtSuccessMsg(''), 4000);
  };

  // Copy JSON payload for GitHub
  const handleCopyExport = () => {
    navigator.clipboard.writeText(exportDataJSON());
    setCopiedExport(true);
    setTimeout(() => setCopiedExport(false), 2500);
  };

  // UNAUTHENTICATED VIEW - ADMIN LOGIN GATE
  if (!isAdmin) {
    return (
      <div className="max-w-md mx-auto my-12 bg-[#F9F8F6] border-2 border-[#1A1A1A] p-8 space-y-6 shadow-md">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-[#1A1A1A] text-white flex items-center justify-center mx-auto font-mono font-bold text-lg">
            <Lock className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-serif font-medium text-[#1A1A1A]">
            Admin Portal Access
          </h2>
          <p className="text-xs text-[#55534E]">
            Authenticate as Lead Researcher to manage repository files, publish analysis essays, and review changes prior to GitHub synchronization.
          </p>
        </div>

        <form onSubmit={handleLoginSubmit} className="space-y-4">
          <div>
            <label className="text-[10px] uppercase font-mono font-bold text-[#8C8A84] block mb-1">
              Admin Password
            </label>
            <input
              type="password"
              placeholder="Enter password"
              value={passcode}
              onChange={(e) => {
                setPasscode(e.target.value);
                setLoginError(false);
              }}
              className="w-full bg-white border border-[#E5E3DF] p-3 text-sm text-[#1A1A1A] font-mono focus:outline-none focus:border-[#1A1A1A]"
              required
            />
          </div>

          {loginError && (
            <div className="bg-red-50 border border-red-200 text-red-800 p-3 text-xs font-mono flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Invalid password. Access restricted to authorized personnel.</span>
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-[#1A1A1A] text-white py-3 text-xs font-mono uppercase font-bold tracking-wider hover:bg-[#333] transition-all flex items-center justify-center gap-2"
          >
            <ShieldCheck className="w-4 h-4" /> Authenticate Session
          </button>
        </form>

        <div className="bg-[#F1EFEC] p-3 border border-[#E5E3DF] text-[10px] text-[#8C8A84] font-mono text-center">
          Restricted Portal • Authorized Lead Researcher Access
        </div>
      </div>
    );
  }

  // AUTHENTICATED VIEW - FULL ADMIN PORTAL
  return (
    <div className="space-y-8">
      {/* Admin Status Header */}
      <div className="bg-[#1A1A1A] text-white p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white text-[#1A1A1A] flex items-center justify-center font-mono font-bold text-sm">
            ADM
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <h3 className="text-sm font-mono uppercase font-bold tracking-wider">
                Admin Control Portal • Logged in as {adminUsername}
              </h3>
            </div>
            <p className="text-xs text-[#8C8A84] mt-0.5 font-sans">
              Publish repository files, draft research essays, review approval queues, and prepare GitHub commits.
            </p>
          </div>
        </div>

        <button
          onClick={logout}
          className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs font-mono uppercase tracking-wider transition-all flex items-center gap-2 shrink-0"
        >
          <LogOut className="w-3.5 h-3.5" /> Logout Session
        </button>
      </div>

      {/* Admin Module Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-[#E5E3DF] pb-4">
        <button
          onClick={() => setAdminTab('add_repo')}
          className={`px-4 py-2.5 text-xs font-mono uppercase tracking-wider transition-all flex items-center gap-2 ${
            adminTab === 'add_repo'
              ? 'bg-[#1A1A1A] text-white font-bold'
              : 'bg-[#F1EFEC] text-[#55534E] hover:text-[#1A1A1A] border border-[#E5E3DF]'
          }`}
        >
          <PlusCircle className="w-3.5 h-3.5" /> Add Repository File
        </button>

        <button
          onClick={() => setAdminTab('add_analysis')}
          className={`px-4 py-2.5 text-xs font-mono uppercase tracking-wider transition-all flex items-center gap-2 ${
            adminTab === 'add_analysis'
              ? 'bg-[#1A1A1A] text-white font-bold'
              : 'bg-[#F1EFEC] text-[#55534E] hover:text-[#1A1A1A] border border-[#E5E3DF]'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" /> Add Analysis Essay (Blog)
        </button>

        <button
          onClick={() => setAdminTab('review_queue')}
          className={`px-4 py-2.5 text-xs font-mono uppercase tracking-wider transition-all flex items-center gap-2 ${
            adminTab === 'review_queue'
              ? 'bg-[#1A1A1A] text-white font-bold'
              : 'bg-[#F1EFEC] text-[#55534E] hover:text-[#1A1A1A] border border-[#E5E3DF]'
          }`}
        >
          <Layers className="w-3.5 h-3.5" /> Review & Moderation Queue ({documents.length + analysisArticles.length})
        </button>

        <button
          onClick={() => setAdminTab('github_sync')}
          className={`px-4 py-2.5 text-xs font-mono uppercase tracking-wider transition-all flex items-center gap-2 ${
            adminTab === 'github_sync'
              ? 'bg-[#1A1A1A] text-white font-bold'
              : 'bg-[#F1EFEC] text-[#55534E] hover:text-[#1A1A1A] border border-[#E5E3DF]'
          }`}
        >
          <GitBranch className="w-3.5 h-3.5" /> GitHub Commit & Sync
        </button>
      </div>

      {/* TAB 1: ADD REPOSITORY FILE */}
      {adminTab === 'add_repo' && (
        <div className="bg-[#F9F8F6] border border-[#E5E3DF] p-6 md:p-8 space-y-6">
          <div>
            <h3 className="text-xl font-serif font-medium text-[#1A1A1A]">
              Index New Repository File / Court Record
            </h3>
            <p className="text-xs text-[#55534E] mt-1">
              Add new master reports, legal audits, filings, or data files directly to the open-access Repository page.
            </p>
          </div>

          {docSuccessMsg && (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 p-4 text-xs font-mono flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-600" />
              <span>{docSuccessMsg}</span>
            </div>
          )}

          <form onSubmit={handleAddDocument} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-[10px] uppercase font-mono font-bold text-[#8C8A84] block mb-1">
                  Document Title *
                </label>
                <input
                  type="text"
                  placeholder="e.g., Forensic Audit of King County Jail Transfer Protocols"
                  value={docTitle}
                  onChange={(e) => setDocTitle(e.target.value)}
                  className="w-full bg-white border border-[#E5E3DF] p-2.5 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
                  required
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-mono font-bold text-[#8C8A84] block mb-1">
                  Reference Code / Index ID
                </label>
                <input
                  type="text"
                  placeholder="e.g., AUDIT_2026_KCJ"
                  value={docCode}
                  onChange={(e) => setDocCode(e.target.value)}
                  className="w-full bg-white border border-[#E5E3DF] p-2.5 text-xs text-[#1A1A1A] font-mono focus:outline-none focus:border-[#1A1A1A]"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-mono font-bold text-[#8C8A84] block mb-1">
                  Document Type / Category
                </label>
                <select
                  value={docType}
                  onChange={(e) => setDocType(e.target.value as any)}
                  className="w-full bg-white border border-[#E5E3DF] p-2.5 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
                >
                  <option value="Master Report">Master Report</option>
                  <option value="Compendium">Compendium</option>
                  <option value="Network Analysis">Network Analysis</option>
                  <option value="Legal Audit">Legal Audit</option>
                  <option value="Court Filing">Court Filing</option>
                  <option value="Administrative Record">Administrative Record</option>
                  <option value="Evidence Docket">Evidence Docket</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] uppercase font-mono font-bold text-[#8C8A84] block mb-1">
                  Publication Status
                </label>
                <select
                  value={docStatus}
                  onChange={(e) => setDocStatus(e.target.value as any)}
                  className="w-full bg-white border border-[#E5E3DF] p-2.5 text-xs text-[#1A1A1A] font-mono focus:outline-none focus:border-[#1A1A1A]"
                >
                  <option value="published">Published (Visible on Repository Page)</option>
                  <option value="under_review">Under Review (Draft Queue)</option>
                  <option value="draft">Draft Only</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] uppercase font-mono font-bold text-[#8C8A84] block mb-1">
                  Date
                </label>
                <input
                  type="text"
                  value={docDate}
                  onChange={(e) => setDocDate(e.target.value)}
                  className="w-full bg-white border border-[#E5E3DF] p-2.5 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-mono font-bold text-[#8C8A84] block mb-1">
                  Scope / Jurisdiction
                </label>
                <input
                  type="text"
                  value={docScope}
                  onChange={(e) => setDocScope(e.target.value)}
                  className="w-full bg-white border border-[#E5E3DF] p-2.5 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] uppercase font-mono font-bold text-[#8C8A84] block mb-1">
                Executive Summary *
              </label>
              <textarea
                rows={3}
                placeholder="Concise overview of the document findings and scope..."
                value={docSummary}
                onChange={(e) => setDocSummary(e.target.value)}
                className="w-full bg-white border border-[#E5E3DF] p-3 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
                required
              />
            </div>

            <div>
              <label className="text-[10px] uppercase font-mono font-bold text-[#8C8A84] block mb-1">
                Full Dossier Content / Legal Analysis Text (Optional)
              </label>
              <textarea
                rows={6}
                placeholder="Full markdown/text content for reader modal..."
                value={docContent}
                onChange={(e) => setDocContent(e.target.value)}
                className="w-full bg-white border border-[#E5E3DF] p-3 text-xs font-mono text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
              />
            </div>

            <button
              type="submit"
              className="px-6 py-3 bg-[#1A1A1A] text-white text-xs font-mono uppercase font-bold tracking-wider hover:bg-[#333] transition-all flex items-center gap-2"
            >
              <Send className="w-4 h-4" /> Index & Publish Repository Document
            </button>
          </form>
        </div>
      )}

      {/* TAB 2: ADD ANALYSIS ESSAY */}
      {adminTab === 'add_analysis' && (
        <div className="bg-[#F9F8F6] border border-[#E5E3DF] p-6 md:p-8 space-y-6">
          <div>
            <h3 className="text-xl font-serif font-medium text-[#1A1A1A]">
              Publish New Analysis Essay / Blog Post
            </h3>
            <p className="text-xs text-[#55534E] mt-1">
              Create peer-oriented forensic commentary, legal critiques, and updates for the Analysis Journal module.
            </p>
          </div>

          {artSuccessMsg && (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 p-4 text-xs font-mono flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-600" />
              <span>{artSuccessMsg}</span>
            </div>
          )}

          <form onSubmit={handleAddAnalysis} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-[10px] uppercase font-mono font-bold text-[#8C8A84] block mb-1">
                  Essay Title *
                </label>
                <input
                  type="text"
                  placeholder="e.g., The Mechanics of Anonymity Privileges in Superior Court"
                  value={artTitle}
                  onChange={(e) => setArtTitle(e.target.value)}
                  className="w-full bg-white border border-[#E5E3DF] p-2.5 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
                  required
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-mono font-bold text-[#8C8A84] block mb-1">
                  Category
                </label>
                <select
                  value={artCategory}
                  onChange={(e) => setArtCategory(e.target.value as any)}
                  className="w-full bg-white border border-[#E5E3DF] p-2.5 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
                >
                  <option value="Procedural Due Process">Procedural Due Process</option>
                  <option value="Institutional Systems">Institutional Systems</option>
                  <option value="Forensic Data">Forensic Data</option>
                  <option value="Legal Commentary">Legal Commentary</option>
                  <option value="Case Deep Dive">Case Deep Dive</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] uppercase font-mono font-bold text-[#8C8A84] block mb-1">
                  Author / Byline
                </label>
                <input
                  type="text"
                  value={artAuthor}
                  onChange={(e) => setArtAuthor(e.target.value)}
                  className="w-full bg-white border border-[#E5E3DF] p-2.5 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-mono font-bold text-[#8C8A84] block mb-1">
                  Publication Status
                </label>
                <select
                  value={artStatus}
                  onChange={(e) => setArtStatus(e.target.value as any)}
                  className="w-full bg-white border border-[#E5E3DF] p-2.5 text-xs text-[#1A1A1A] font-mono focus:outline-none focus:border-[#1A1A1A]"
                >
                  <option value="published">Published (Visible on Analysis Feed)</option>
                  <option value="under_review">Under Review (Draft Queue)</option>
                  <option value="draft">Draft Only</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] uppercase font-mono font-bold text-[#8C8A84] block mb-1">
                  Date
                </label>
                <input
                  type="text"
                  value={artDate}
                  onChange={(e) => setArtDate(e.target.value)}
                  className="w-full bg-white border border-[#E5E3DF] p-2.5 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-mono font-bold text-[#8C8A84] block mb-1">
                  Estimated Read Time
                </label>
                <input
                  type="text"
                  value={artReadTime}
                  onChange={(e) => setArtReadTime(e.target.value)}
                  className="w-full bg-white border border-[#E5E3DF] p-2.5 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] uppercase font-mono font-bold text-[#8C8A84] block mb-1">
                Tags (Comma Separated)
              </label>
              <input
                type="text"
                placeholder="Due Process, Sixth Amendment, SPD, System Audit"
                value={artTags}
                onChange={(e) => setArtTags(e.target.value)}
                className="w-full bg-white border border-[#E5E3DF] p-2.5 text-xs font-mono text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
              />
            </div>

            <div>
              <label className="text-[10px] uppercase font-mono font-bold text-[#8C8A84] block mb-1">
                Short Excerpt / Teaser
              </label>
              <input
                type="text"
                placeholder="Brief 1-2 sentence teaser for feed cards..."
                value={artExcerpt}
                onChange={(e) => setArtExcerpt(e.target.value)}
                className="w-full bg-white border border-[#E5E3DF] p-2.5 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
              />
            </div>

            <div>
              <label className="text-[10px] uppercase font-mono font-bold text-[#8C8A84] block mb-1">
                Full Essay Content *
              </label>
              <textarea
                rows={10}
                placeholder="Write full essay body text..."
                value={artContent}
                onChange={(e) => setArtContent(e.target.value)}
                className="w-full bg-white border border-[#E5E3DF] p-3 text-xs text-[#1A1A1A] font-sans leading-relaxed focus:outline-none focus:border-[#1A1A1A]"
                required
              />
            </div>

            <button
              type="submit"
              className="px-6 py-3 bg-[#1A1A1A] text-white text-xs font-mono uppercase font-bold tracking-wider hover:bg-[#333] transition-all flex items-center gap-2"
            >
              <Send className="w-4 h-4" /> Publish Analysis Essay
            </button>
          </form>
        </div>
      )}

      {/* TAB 3: REVIEW & MODERATION QUEUE */}
      {adminTab === 'review_queue' && (
        <div className="space-y-6">
          <div className="bg-[#F9F8F6] border border-[#E5E3DF] p-6">
            <h3 className="text-xl font-serif font-medium text-[#1A1A1A]">
              Review & Moderation Queue
            </h3>
            <p className="text-xs text-[#55534E] mt-1">
              Review, edit status (Draft / Under Review / Published), or remove existing Repository documents and Analysis essays.
            </p>
          </div>

          {/* Repository Items Management */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#1A1A1A] flex items-center gap-2 border-b border-[#E5E3DF] pb-2">
              <FileText className="w-4 h-4 text-[#8C8A84]" /> Repository Documents ({documents.length})
            </h4>

            <div className="space-y-2">
              {documents.map((doc) => (
                <div key={doc.id} className="bg-white p-4 border border-[#E5E3DF] flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-[#1A1A1A]">{doc.code}</span>
                      <span className="text-[#8C8A84]">• {doc.type}</span>
                      <span className="text-[#8C8A84]">• {doc.date}</span>
                    </div>
                    <h5 className="font-serif font-semibold text-[#1A1A1A] text-sm">{doc.title}</h5>
                    <p className="text-[#55534E] text-[11px]">{doc.summary}</p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <select
                      value={doc.status}
                      onChange={(e) => updateDocumentStatus(doc.id, e.target.value as any)}
                      className={`text-[10px] font-mono uppercase font-bold p-1.5 border ${
                        doc.status === 'published' 
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-300' 
                          : doc.status === 'under_review' 
                          ? 'bg-amber-50 text-amber-800 border-amber-300' 
                          : 'bg-gray-100 text-gray-700 border-gray-300'
                      }`}
                    >
                      <option value="published">Published</option>
                      <option value="under_review">Under Review</option>
                      <option value="draft">Draft</option>
                    </select>

                    <button
                      onClick={() => deleteDocument(doc.id)}
                      className="p-1.5 text-red-700 hover:bg-red-50 border border-red-200 transition-all"
                      title="Delete document"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Analysis Articles Management */}
          <div className="space-y-3 pt-6">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#1A1A1A] flex items-center gap-2 border-b border-[#E5E3DF] pb-2">
              <BookOpen className="w-4 h-4 text-[#8C8A84]" /> Analysis Essays & Posts ({analysisArticles.length})
            </h4>

            <div className="space-y-2">
              {analysisArticles.map((art) => (
                <div key={art.id} className="bg-white p-4 border border-[#E5E3DF] flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 bg-[#1A1A1A] text-white font-mono text-[9px] uppercase">{art.category}</span>
                      <span className="text-[#8C8A84]">• {art.date}</span>
                      <span className="text-[#8C8A84]">• By {art.author}</span>
                    </div>
                    <h5 className="font-serif font-semibold text-[#1A1A1A] text-sm">{art.title}</h5>
                    <p className="text-[#55534E] text-[11px] line-clamp-1">{art.excerpt}</p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <select
                      value={art.status}
                      onChange={(e) => updateAnalysisStatus(art.id, e.target.value as any)}
                      className={`text-[10px] font-mono uppercase font-bold p-1.5 border ${
                        art.status === 'published' 
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-300' 
                          : art.status === 'under_review' 
                          ? 'bg-amber-50 text-amber-800 border-amber-300' 
                          : 'bg-gray-100 text-gray-700 border-gray-300'
                      }`}
                    >
                      <option value="published">Published</option>
                      <option value="under_review">Under Review</option>
                      <option value="draft">Draft</option>
                    </select>

                    <button
                      onClick={() => deleteAnalysisArticle(art.id)}
                      className="p-1.5 text-red-700 hover:bg-red-50 border border-red-200 transition-all"
                      title="Delete article"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: GITHUB COMMIT & SYNC TOOL */}
      {adminTab === 'github_sync' && (
        <div className="bg-[#F9F8F6] border border-[#E5E3DF] p-6 md:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E5E3DF] pb-4">
            <div>
              <div className="flex items-center gap-2">
                <GitBranch className="w-5 h-5 text-[#1A1A1A]" />
                <h3 className="text-xl font-serif font-medium text-[#1A1A1A]">
                  GitHub Commit & Repository Sync Readiness
                </h3>
              </div>
              <p className="text-xs text-[#55534E] mt-1">
                Review your dynamic updates (Repository files & Analysis articles) and sync or push changes to GitHub.
              </p>
            </div>

            <button
              onClick={handleCopyExport}
              className="px-4 py-2.5 bg-[#1A1A1A] text-white hover:bg-[#333] transition-all text-xs font-mono uppercase font-bold tracking-wider flex items-center gap-2 shrink-0"
            >
              {copiedExport ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              {copiedExport ? 'Copied JSON Payload!' : 'Copy Data Payload JSON'}
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-3">
              <span className="text-[10px] uppercase font-mono font-bold text-[#8C8A84] block">
                Export Payload Preview (Repository & Articles JSON State)
              </span>
              <pre className="bg-white p-4 border border-[#E5E3DF] text-[11px] font-mono text-[#1A1A1A] max-h-[350px] overflow-y-auto whitespace-pre-wrap leading-relaxed">
                {exportDataJSON()}
              </pre>
            </div>

            <div className="space-y-4 bg-[#F1EFEC] p-6 border border-[#E5E3DF] text-xs leading-relaxed">
              <h4 className="font-mono font-bold uppercase tracking-wider text-[#1A1A1A]">
                How to Push Changes to GitHub
              </h4>
              <ol className="list-decimal list-inside space-y-2 text-[#55534E]">
                <li>
                  <strong className="text-[#1A1A1A]">Review Changes</strong>: All newly added files and articles are currently saved in your active session.
                </li>
                <li>
                  <strong className="text-[#1A1A1A]">Copy JSON Payload</strong>: Click "Copy Data Payload JSON" to export your state backup if desired.
                </li>
                <li>
                  <strong className="text-[#1A1A1A]">Export / Push via AI Studio</strong>:
                  Open the top-right Settings menu (<strong className="text-[#1A1A1A]">⚙️ Settings</strong>) in AI Studio and select <strong className="text-[#1A1A1A]">Export to GitHub</strong> or <strong className="text-[#1A1A1A]">Push Commit</strong>.
                </li>
              </ol>

              <div className="pt-2 border-t border-[#DCDAD7]">
                <span className="text-[10px] font-mono font-bold text-[#8C8A84] block uppercase mb-1">
                  Commit Status
                </span>
                <span className="text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-1 font-mono text-[10px] font-bold block text-center">
                  READY FOR GITHUB EXPORT
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
