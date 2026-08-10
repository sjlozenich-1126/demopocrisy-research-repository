import React, { createContext, useContext, useState, useEffect } from 'react';
import { DocumentRef, AnalysisArticle } from '../types';
import { DOCUMENT_REPOSITORY } from '../data/researchData';
import { INITIAL_ANALYSIS_ARTICLES } from '../data/analysisData';

interface ArchiveContextType {
  documents: DocumentRef[];
  analysisArticles: AnalysisArticle[];
  isAdmin: boolean;
  adminUsername: string | null;
  login: (passcode: string, username?: string) => boolean;
  logout: () => void;
  addDocument: (doc: Omit<DocumentRef, 'id'>) => DocumentRef;
  updateDocumentStatus: (id: string, status: 'published' | 'draft' | 'under_review') => void;
  deleteDocument: (id: string) => void;
  addAnalysisArticle: (article: Omit<AnalysisArticle, 'id' | 'updatedAt'>) => AnalysisArticle;
  updateAnalysisArticle: (id: string, updated: Partial<AnalysisArticle>) => void;
  updateAnalysisStatus: (id: string, status: 'published' | 'draft' | 'under_review') => void;
  deleteAnalysisArticle: (id: string) => void;
  exportDataJSON: () => string;
}

const ArchiveContext = createContext<ArchiveContextType | undefined>(undefined);

const LOCAL_STORAGE_DOCS_KEY = 'demopocrisy_docs_v1';
const LOCAL_STORAGE_ARTICLES_KEY = 'demopocrisy_articles_v1';
const LOCAL_STORAGE_ADMIN_KEY = 'demopocrisy_admin_session';

export const ArchiveProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // 1. Initial State Setup
  const [documents, setDocuments] = useState<DocumentRef[]>(() => {
    const defaultDocs = DOCUMENT_REPOSITORY.map(d => ({ ...d, status: 'published' as const }));
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_DOCS_KEY);
      if (saved) {
        const parsed: DocumentRef[] = JSON.parse(saved);
        const existingIds = new Set(parsed.map(d => d.id));
        const missing = defaultDocs.filter(d => !existingIds.has(d.id));
        return [...missing, ...parsed];
      }
    } catch (e) {
      console.error('Failed to load saved docs', e);
    }
    return defaultDocs;
  });

  const [analysisArticles, setAnalysisArticles] = useState<AnalysisArticle[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_ARTICLES_KEY);
      if (saved) {
        const parsed: AnalysisArticle[] = JSON.parse(saved);
        const existingIds = new Set(parsed.map(a => a.id));
        const missing = INITIAL_ANALYSIS_ARTICLES.filter(a => !existingIds.has(a.id));
        return [...missing, ...parsed];
      }
    } catch (e) {
      console.error('Failed to load saved articles', e);
    }
    return INITIAL_ANALYSIS_ARTICLES;
  });

  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    try {
      return localStorage.getItem(LOCAL_STORAGE_ADMIN_KEY) === 'true';
    } catch (e) {
      return false;
    }
  });

  const [adminUsername, setAdminUsername] = useState<string | null>(() => {
    return isAdmin ? 'Admin Lead Researcher' : null;
  });

  // 2. LocalStorage Persistence Sync
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_DOCS_KEY, JSON.stringify(documents));
    } catch (e) {
      console.error('Failed to save docs', e);
    }
  }, [documents]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_ARTICLES_KEY, JSON.stringify(analysisArticles));
    } catch (e) {
      console.error('Failed to save articles', e);
    }
  }, [analysisArticles]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_ADMIN_KEY, isAdmin ? 'true' : 'false');
    } catch (e) {
      console.error('Failed to save admin state', e);
    }
  }, [isAdmin]);

  // 3. Admin Authentication
  const login = (passcode: string, username = 'Admin Researcher'): boolean => {
    // Valid admin passkeys
    const validKeys = ['demopocrisyspqr', 'admin2026', 'demopocrisy', 'admin', 'researcher'];
    if (validKeys.includes(passcode.trim().toLowerCase())) {
      setIsAdmin(true);
      setAdminUsername(username);
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAdmin(false);
    setAdminUsername(null);
  };

  // 4. Document Operations
  const addDocument = (docData: Omit<DocumentRef, 'id'>): DocumentRef => {
    const newDoc: DocumentRef = {
      ...docData,
      id: `doc-${Date.now()}`
    };
    setDocuments(prev => [newDoc, ...prev]);
    return newDoc;
  };

  const updateDocumentStatus = (id: string, status: 'published' | 'draft' | 'under_review') => {
    setDocuments(prev => prev.map(d => d.id === id ? { ...d, status } : d));
  };

  const deleteDocument = (id: string) => {
    setDocuments(prev => prev.filter(d => d.id !== id));
  };

  // 5. Analysis Article Operations
  const addAnalysisArticle = (articleData: Omit<AnalysisArticle, 'id' | 'updatedAt'>): AnalysisArticle => {
    const newArticle: AnalysisArticle = {
      ...articleData,
      id: `art-${Date.now()}`,
      updatedAt: new Date().toISOString().split('T')[0]
    };
    setAnalysisArticles(prev => [newArticle, ...prev]);
    return newArticle;
  };

  const updateAnalysisArticle = (id: string, updated: Partial<AnalysisArticle>) => {
    setAnalysisArticles(prev => prev.map(a => a.id === id ? {
      ...a,
      ...updated,
      updatedAt: new Date().toISOString().split('T')[0]
    } : a));
  };

  const updateAnalysisStatus = (id: string, status: 'published' | 'draft' | 'under_review') => {
    setAnalysisArticles(prev => prev.map(a => a.id === id ? {
      ...a,
      status,
      updatedAt: new Date().toISOString().split('T')[0]
    } : a));
  };

  const deleteAnalysisArticle = (id: string) => {
    setAnalysisArticles(prev => prev.filter(a => a.id !== id));
  };

  // 6. Export for GitHub Review & Commit
  const exportDataJSON = () => {
    return JSON.stringify({
      timestamp: new Date().toISOString(),
      documents,
      analysisArticles
    }, null, 2);
  };

  return (
    <ArchiveContext.Provider
      value={{
        documents,
        analysisArticles,
        isAdmin,
        adminUsername,
        login,
        logout,
        addDocument,
        updateDocumentStatus,
        deleteDocument,
        addAnalysisArticle,
        updateAnalysisArticle,
        updateAnalysisStatus,
        deleteAnalysisArticle,
        exportDataJSON
      }}
    >
      {children}
    </ArchiveContext.Provider>
  );
};

export const useArchive = () => {
  const context = useContext(ArchiveContext);
  if (!context) {
    throw new Error('useArchive must be used within an ArchiveProvider');
  }
  return context;
};
