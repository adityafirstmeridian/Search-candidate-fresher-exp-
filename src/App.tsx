/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { SearchPage } from './components/SearchPage';
import { ResultsPage } from './components/ResultsPage';
import { BatchTagSearch } from './components/BatchTagSearch';
import { CandidateDetailPage } from './components/CandidateDetailPage';
import {
  Candidate,
  SearchFilters,
  SavedSearchItem
} from './types/candidate';
import {
  INITIAL_CANDIDATES,
  DEFAULT_FILTERS,
  SAMPLE_SAVED_SEARCHES,
  filterAndScoreCandidates
} from './data/mockCandidates';
import {
  Users,
  CheckSquare,
  UploadCloud,
  Database,
  GraduationCap,
  BarChart2,
  ArrowRight,
  Search
} from 'lucide-react';

export default function App() {
  // Navigation State
  // 'search' = dedicated search criteria builder page
  // 'results' = dedicated candidate results discovery page
  // 'batch' = search by batch or tag
  const [currentPage, setCurrentPage] = useState<'search' | 'results' | 'pipeline' | 'batch_upload' | 'database' | 'campus' | 'analytics' | 'home'>('search');
  const [searchSubTab, setSearchSubTab] = useState<'profile' | 'batch'>('profile');
  const [activeCompany, setActiveCompany] = useState('DIGIONE');

  // Candidate state & filters
  const [candidatesList, setCandidatesList] = useState<Candidate[]>(INITIAL_CANDIDATES);
  const [filters, setFilters] = useState<SearchFilters>(DEFAULT_FILTERS);
  const [savedSearches, setSavedSearches] = useState<typeof SAMPLE_SAVED_SEARCHES>(SAMPLE_SAVED_SEARCHES);

  // Candidate detail inspection modal
  const [selectedCandidate, setSelectedCandidate] = useState<(Candidate & { matchScore: number; matchReasons: string[] }) | null>(null);

  // Compute live search results based on active filters
  const { results: scoredResults, totalCount } = useMemo(() => {
    return filterAndScoreCandidates(candidatesList, filters);
  }, [candidatesList, filters]);

  // Actions
  const handleExecuteSearch = () => {
    // Navigate strictly to the dedicated results page (does not show on the same page)
    setCurrentPage('results');
  };

  const handleBackToSearch = () => {
    setCurrentPage('search');
  };

  const handleApplySavedSearch = (savedItem: (typeof SAMPLE_SAVED_SEARCHES)[0]) => {
    setFilters(savedItem.filters);
    setCurrentPage('results');
  };

  const handleSaveCurrentSearch = (name: string) => {
    const newSaved: (typeof SAMPLE_SAVED_SEARCHES)[0] = {
      id: `saved-${Date.now()}`,
      name,
      filters: { ...filters },
      count: totalCount,
      date: 'Just now'
    };
    setSavedSearches([newSaved, ...savedSearches]);
  };

  const handleImportCandidates = (newCands: Candidate[]) => {
    setCandidatesList((prev) => [...newCands, ...prev]);
  };

  const handleToggleShortlist = (candidateId: string) => {
    setCandidatesList((prev) =>
      prev.map((c) => {
        if (c.id === candidateId) {
          return { ...c, isShortlisted: !c.isShortlisted };
        }
        return c;
      })
    );

    if (selectedCandidate && selectedCandidate.id === candidateId) {
      setSelectedCandidate({
        ...selectedCandidate,
        isShortlisted: !selectedCandidate.isShortlisted
      });
    }
  };

  const handleUnlockContact = (candidateId: string) => {
    setCandidatesList((prev) =>
      prev.map((c) => {
        if (c.id === candidateId) {
          return { ...c, isUnlocked: true };
        }
        return c;
      })
    );

    if (selectedCandidate && selectedCandidate.id === candidateId) {
      setSelectedCandidate({
        ...selectedCandidate,
        isUnlocked: true
      });
    }
  };

  const handleAddComment = (candidateId: string, text: string) => {
    const newComment = {
      id: `comment-${Date.now()}`,
      author: 'Current Recruiter',
      date: 'Just now',
      text
    };
    setCandidatesList((prev) =>
      prev.map((c) => {
        if (c.id === candidateId) {
          const existing = c.comments || [];
          return { ...c, comments: [newComment, ...existing] };
        }
        return c;
      })
    );
    if (selectedCandidate && selectedCandidate.id === candidateId) {
      const existing = selectedCandidate.comments || [];
      setSelectedCandidate({
        ...selectedCandidate,
        comments: [newComment, ...existing]
      });
    }
  };

  const handleUpdateStatus = (candidateId: string, status: Candidate['status']) => {
    setCandidatesList((prev) =>
      prev.map((c) => {
        if (c.id === candidateId) {
          return { ...c, status };
        }
        return c;
      })
    );
    if (selectedCandidate && selectedCandidate.id === candidateId) {
      setSelectedCandidate({
        ...selectedCandidate,
        status
      });
    }
  };

  const shortlistedCount = useMemo(() => {
    return candidatesList.filter((c) => c.isShortlisted).length;
  }, [candidatesList]);

  return (
    <div className="flex flex-col h-screen w-screen bg-[#FAF7F2] text-slate-800 antialiased overflow-hidden font-sans">
      {/* Top Header */}
      <Header
        currentCompany={activeCompany}
        onSelectCompany={setActiveCompany}
        activeView={
          currentPage === 'search'
            ? 'Candidate Search Builder'
            : currentPage === 'results'
            ? 'Search Results'
            : currentPage.toUpperCase()
        }
      />

      {/* Main Body with Sidebar + Main Workspace */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Navigation Sidebar */}
        <Sidebar
          currentTab={currentPage}
          onSelectTab={(tab) => {
            if (tab === 'search') {
              setCurrentPage('search');
            } else {
              setCurrentPage(tab as any);
            }
          }}
          onLogout={() => {
            if (confirm('Do you want to switch or log out of Jobcheck?')) {
              window.location.reload();
            }
          }}
        />

        {/* Content Area */}
        <main className="flex-1 flex flex-col overflow-hidden relative">
          {/* Candidate Detailed Profile Full Screen Page */}
          {selectedCandidate ? (
            <CandidateDetailPage
              candidate={selectedCandidate}
              onBack={() => setSelectedCandidate(null)}
              onToggleShortlist={handleToggleShortlist}
              onUnlockContact={handleUnlockContact}
              onAddComment={handleAddComment}
              onUpdateStatus={handleUpdateStatus}
            />
          ) : (
            <>
              {/* 1. Page: Candidate Search Configuration / Builder Page */}
              {currentPage === 'search' && (
                <>
                  {searchSubTab === 'profile' ? (
                    <SearchPage
                      filters={filters}
                      onChangeFilters={setFilters}
                      onExecuteSearch={handleExecuteSearch}
                      matchingCount={totalCount > 0 ? totalCount : scoredResults.length}
                      savedSearches={savedSearches}
                      onApplySavedSearch={handleApplySavedSearch}
                      onSaveCurrentSearch={handleSaveCurrentSearch}
                      activeSubTab={searchSubTab}
                      onChangeSubTab={setSearchSubTab}
                    />
                  ) : (
                    <div className="flex-1 flex flex-col overflow-hidden">
                      {/* Top subtab toggle bar */}
                      <div className="bg-white border-b border-[#E8E2D5] px-6 sm:px-10 pt-5 pb-3">
                        <div className="max-w-6xl mx-auto flex items-center gap-8 text-base border-b border-slate-200">
                          <button
                            onClick={() => setSearchSubTab('profile')}
                            className="pb-3 font-semibold text-slate-500 hover:text-slate-800"
                          >
                            Profile Search
                          </button>
                          <button
                            onClick={() => setSearchSubTab('batch')}
                            className="pb-3 font-semibold text-[#265a7d] border-b-2 border-[#265a7d]"
                          >
                            Search by Batch or Tag
                          </button>
                        </div>
                      </div>
                      <BatchTagSearch
                        onSearchWithFilters={(patch) => setFilters((p) => ({ ...p, ...patch }))}
                        onOpenBatchResults={() => setCurrentPage('results')}
                        onImportCandidates={handleImportCandidates}
                      />
                    </div>
                  )}
                </>
              )}

              {/* 2. Page: Dedicated Results Page */}
              {currentPage === 'results' && (
                <ResultsPage
                  filters={filters}
                  candidates={scoredResults}
                  totalPoolCount={totalCount}
                  onBackToSearch={handleBackToSearch}
                  onModifyFilter={(updater) => setFilters(updater)}
                  onSelectCandidate={(cand) => setSelectedCandidate(cand)}
                  onToggleShortlist={handleToggleShortlist}
                  onUnlockContact={handleUnlockContact}
                  onAddComment={handleAddComment}
                  onUpdateStatus={handleUpdateStatus}
                />
              )}

              {/* 3. Pipeline / Shortlists Page */}
              {currentPage === 'pipeline' && (
                <div className="flex-1 p-6 sm:p-10 overflow-y-auto bg-[#FAF7F2]">
                  <div className="max-w-5xl mx-auto space-y-6">
                    <div className="bg-white p-6 rounded-lg border border-[#E8E2D5] flex items-center justify-between">
                      <div>
                        <h2 className="text-base font-bold text-slate-900">Active Recruitment Pipeline</h2>
                        <p className="text-xs text-slate-500">
                          You have {shortlistedCount} candidate(s) shortlisted in active requisitions.
                        </p>
                      </div>
                      <button
                        onClick={() => setCurrentPage('search')}
                        className="px-4 py-2 bg-[#265a7d] text-white text-xs font-semibold rounded hover:bg-[#1f4864] flex items-center gap-1.5"
                      >
                        <Search className="w-3.5 h-3.5" />
                        <span>Search More Candidates</span>
                      </button>
                    </div>

                    <div className="bg-white rounded-lg border border-[#E8E2D5] p-6">
                      {candidatesList.filter((c) => c.isShortlisted).length === 0 ? (
                        <div className="text-center py-12 text-slate-500 text-xs">
                          <CheckSquare className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                          <p>No candidates shortlisted yet.</p>
                          <button
                            onClick={() => setCurrentPage('search')}
                            className="mt-3 text-[#265a7d] font-semibold hover:underline"
                          >
                            Start searching and shortlist profiles
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          {candidatesList
                            .filter((c) => c.isShortlisted)
                            .map((cand) => (
                              <div
                                key={cand.id}
                                className="p-4 rounded border border-slate-200 flex items-center justify-between hover:bg-slate-50"
                              >
                                <div>
                                  <h4 className="font-bold text-slate-900 text-sm">{cand.name}</h4>
                                  <p className="text-xs text-slate-600">{cand.designation} · {cand.currentCompany}</p>
                                  <p className="text-[11px] text-slate-400 mt-0.5 font-mono">{cand.totalExperienceYears} Yrs Exp · ₹{cand.currentCtcLpa} LPA · {cand.noticeStatusText}</p>
                                </div>
                                <div className="flex items-center gap-2">
                                  <button
                                    onClick={() => setSelectedCandidate({ ...cand, matchScore: 95, matchReasons: ['Shortlisted candidate'] })}
                                    className="px-3 py-1.5 bg-[#265a7d] text-white rounded text-xs font-semibold hover:bg-[#1f4864]"
                                  >
                                    View Profile
                                  </button>
                                  <button
                                    onClick={() => handleToggleShortlist(cand.id)}
                                    className="px-3 py-1.5 border border-slate-300 text-slate-600 rounded text-xs hover:bg-slate-100"
                                  >
                                    Remove
                                  </button>
                                </div>
                              </div>
                            ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* 4. Batch Upload View */}
              {currentPage === 'batch_upload' && (
                <div className="flex-1 p-6 sm:p-10 overflow-y-auto bg-[#FAF7F2]">
                  <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg border border-[#E8E2D5] space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-[#265a7d]/10 text-[#265a7d] rounded-lg">
                        <UploadCloud className="w-6 h-6" />
                      </div>
                      <div>
                        <h2 className="text-base font-bold text-slate-900">Bulk Candidate Import & Normalization</h2>
                        <p className="text-xs text-slate-500">Upload candidate resumes in bulk (.zip, .pdf) or spreadsheet files (.xlsx, .csv).</p>
                      </div>
                    </div>

                    <div className="border-2 border-dashed border-slate-300 p-8 rounded-lg text-center bg-slate-50">
                      <UploadCloud className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                      <p className="text-xs text-slate-600 font-semibold mb-1">Drag and drop CSV or ZIP archives here</p>
                      <p className="text-[11px] text-slate-400 mb-4">Supported formats: XLSX, CSV, ZIP (up to 50MB)</p>
                      <button
                        onClick={() => alert('Batch file dialog opened. Ready to parse candidates.')}
                        className="px-4 py-2 bg-[#265a7d] text-white text-xs font-semibold rounded hover:bg-[#1f4864]"
                      >
                        Browse Files
                      </button>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex justify-end">
                      <button
                        onClick={() => setCurrentPage('search')}
                        className="text-xs text-[#265a7d] font-semibold hover:underline"
                      >
                        ← Return to Candidate Search
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* 5. Talent Database Pool */}
              {currentPage === 'database' && (
                <div className="flex-1 p-6 sm:p-10 overflow-y-auto bg-[#FAF7F2]">
                  <div className="max-w-5xl mx-auto space-y-4">
                    <div className="bg-white p-6 rounded-lg border border-[#E8E2D5] flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-3 bg-teal-50 text-teal-700 rounded-lg">
                          <Database className="w-6 h-6" />
                        </div>
                        <div>
                          <h2 className="text-base font-bold text-slate-900">Master Talent Database</h2>
                          <p className="text-xs text-slate-500">5,42,000+ indexed profiles across India & Global tech hubs.</p>
                        </div>
                      </div>
                      <button
                        onClick={() => setCurrentPage('search')}
                        className="px-4 py-2 bg-[#265a7d] text-white text-xs font-semibold rounded hover:bg-[#1f4864]"
                      >
                        Filter & Search Talent
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                      <div className="bg-white p-4 rounded-lg border border-[#E8E2D5]">
                        <span className="text-slate-400 block mb-1">Software & Cloud</span>
                        <span className="text-xl font-bold font-mono text-slate-900">2,85,400</span>
                      </div>
                      <div className="bg-white p-4 rounded-lg border border-[#E8E2D5]">
                        <span className="text-slate-400 block mb-1">FinTech & Banking</span>
                        <span className="text-xl font-bold font-mono text-slate-900">1,24,900</span>
                      </div>
                      <div className="bg-white p-4 rounded-lg border border-[#E8E2D5]">
                        <span className="text-slate-400 block mb-1">Campus 2024-2025</span>
                        <span className="text-xl font-bold font-mono text-slate-900">82,100</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* 6. Campus & Analytics views */}
              {(currentPage === 'campus' || currentPage === 'analytics' || currentPage === 'home') && (
                <div className="flex-1 p-6 sm:p-10 overflow-y-auto bg-[#FAF7F2]">
                  <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg border border-[#E8E2D5] space-y-4">
                    <h2 className="text-base font-bold text-slate-900 capitalize">
                      {currentPage === 'home' ? 'Recruiter Dashboard' : currentPage === 'campus' ? 'Campus Hiring Drives' : 'Analytics & Sourcing Reports'}
                    </h2>
                    <p className="text-xs text-slate-500">
                      Ready to discover top talent? Switch to the candidate search builder to configure criteria.
                    </p>
                    <div className="pt-4">
                      <button
                        onClick={() => setCurrentPage('search')}
                        className="px-5 py-2.5 bg-[#265a7d] text-white text-xs font-semibold rounded hover:bg-[#1f4864] flex items-center gap-2"
                      >
                        <span>Launch Candidate Search</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}
