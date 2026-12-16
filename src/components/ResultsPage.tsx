import React, { useState } from 'react';
import {
  ArrowLeft,
  Search,
  Filter,
  SlidersHorizontal,
  Download,
  Bookmark,
  Share2,
  Mail,
  CheckCircle2,
  Phone,
  Eye,
  MapPin,
  Briefcase,
  IndianRupee,
  Clock,
  GraduationCap,
  Sparkles,
  X,
  FileSpreadsheet,
  Check,
  ChevronDown,
  Layers,
  LayoutGrid,
  List,
  Send,
  UserCheck,
  MessageSquare
} from 'lucide-react';
import { Candidate, SearchFilters } from '../types/candidate';
import { hasActiveSearchFilters } from '../data/mockCandidates';
import { ResultsFilterSidebar } from './ResultsFilterSidebar';

interface ResultsPageProps {
  filters: SearchFilters;
  candidates: (Candidate & { matchScore: number; matchReasons: string[] })[];
  totalPoolCount: number;
  onBackToSearch: () => void;
  onModifyFilter: (updater: (prev: SearchFilters) => SearchFilters) => void;
  onSelectCandidate: (candidate: Candidate & { matchScore: number; matchReasons: string[] }) => void;
  onToggleShortlist: (id: string) => void;
  onUnlockContact: (id: string) => void;
  onAddComment: (id: string, text: string) => void;
  onUpdateStatus: (id: string, status: Candidate['status']) => void;
}

export const ResultsPage: React.FC<ResultsPageProps> = ({
  filters,
  candidates,
  totalPoolCount,
  onBackToSearch,
  onModifyFilter,
  onSelectCandidate,
  onToggleShortlist,
  onUnlockContact,
  onAddComment,
  onUpdateStatus
}) => {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'relevance' | 'exp_desc' | 'exp_asc' | 'ctc_asc' | 'notice_asc' | 'active'>('relevance');
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');
  const [exportNotice, setExportNotice] = useState<string | null>(null);
  const [shareNotice, setShareNotice] = useState<string | null>(null);

  // Comments modal state per candidate
  const [activeCommentCand, setActiveCommentCand] = useState<(Candidate & { matchScore?: number; matchReasons?: string[] }) | null>(null);
  const [newCommentInput, setNewCommentInput] = useState('');

  const handleAddCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeCommentCand || !newCommentInput.trim()) return;
    onAddComment(activeCommentCand.id, newCommentInput.trim());
    const updatedComments = [
      {
        id: `comment-${Date.now()}`,
        author: 'Current Recruiter',
        date: 'Just now',
        text: newCommentInput.trim()
      },
      ...(activeCommentCand.comments || [])
    ];
    setActiveCommentCand({
      ...activeCommentCand,
      comments: updatedComments
    });
    setNewCommentInput('');
  };

  // Sourcing Modal state
  const [sourceModalOpen, setSourceModalOpen] = useState(false);
  const [sourcingCandidateIds, setSourcingCandidateIds] = useState<string[]>([]);
  const [selectedJobReq, setSelectedJobReq] = useState('Senior Java Backend Engineer (Req #401)');
  const [sourcingSuccess, setSourcingSuccess] = useState(false);

  const jobRequisitions = [
    'Senior Java Backend Engineer (Req #401)',
    'Full Stack Tech Lead - React & Node (Req #404)',
    'DevOps & Cloud Architect (Req #408)',
    'Python FastAPI Engineer (Req #412)',
    'Campus Graduate Trainee 2024 (Req #419)'
  ];

  // Sorting
  const sortedCandidates = [...candidates].sort((a, b) => {
    if (sortBy === 'relevance') {
      return b.matchScore - a.matchScore;
    }
    if (sortBy === 'exp_desc') {
      return b.totalExperienceYears - a.totalExperienceYears;
    }
    if (sortBy === 'exp_asc') {
      return a.totalExperienceYears - b.totalExperienceYears;
    }
    if (sortBy === 'ctc_asc') {
      return a.currentCtcLpa - b.currentCtcLpa;
    }
    if (sortBy === 'notice_asc') {
      return a.noticePeriodDays - b.noticePeriodDays;
    }
    if (sortBy === 'active') {
      return a.lastActiveDaysAgo - b.lastActiveDaysAgo;
    }
    return 0;
  });

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedIds(sortedCandidates.map((c) => c.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleToggleSelect = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((item) => item !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const handleExportCsv = () => {
    const count = selectedIds.length > 0 ? selectedIds.length : sortedCandidates.length;
    setExportNotice(`Exported ${count} candidate records to CSV (Jobcheck_Export_${Date.now()}.csv)`);
    setTimeout(() => setExportNotice(null), 4000);
  };

  const handleShareProfiles = (idsToShare: string[]) => {
    const count = idsToShare.length;
    setShareNotice(`Successfully generated secure share link for ${count} candidate profile(s). Copied to clipboard!`);
    setTimeout(() => setShareNotice(null), 4000);
  };

  const handleOpenSourceModal = (ids: string[]) => {
    setSourcingCandidateIds(ids);
    setSourceModalOpen(true);
    setSourcingSuccess(false);
  };

  const handleConfirmSource = (e: React.FormEvent) => {
    e.preventDefault();
    setSourcingSuccess(true);
    setTimeout(() => {
      setSourcingSuccess(false);
      setSourceModalOpen(false);
      setSelectedIds([]);
    }, 2000);
  };

  // Helper to remove active filter tag
  const removeFilterTag = (type: string, value?: string) => {
    onModifyFilter((prev) => {
      if (type === 'skill' && value) {
        return { ...prev, skills: prev.skills.filter((s) => s !== value) };
      }
      if (type === 'location' && value) {
        return { ...prev, preferredLocations: prev.preferredLocations.filter((l) => l !== value) };
      }
      if (type === 'keywords') {
        return { ...prev, keywords: '' };
      }
      if (type === 'designation' && value) {
        return { ...prev, designations: prev.designations.filter((d) => d !== value) };
      }
      if (type === 'experience') {
        return { ...prev, minExperience: '', maxExperience: '', includeFreshers: false };
      }
      if (type === 'ctc') {
        return { ...prev, minCtc: '', maxCtc: '' };
      }
      if (type === 'notice') {
        return { ...prev, noticePeriods: [] };
      }
      if (type === 'degree') {
        return { ...prev, degrees: [] };
      }
      if (type === 'yearOfPassing') {
        if (value) {
          const yr = Number(value);
          return {
            ...prev,
            yearsOfPassing: (prev.yearsOfPassing || []).filter((y) => y !== yr),
            minYearOfPassing: prev.minYearOfPassing === yr ? '' : prev.minYearOfPassing,
            maxYearOfPassing: prev.maxYearOfPassing === yr ? '' : prev.maxYearOfPassing
          };
        }
        return { ...prev, yearsOfPassing: [], minYearOfPassing: '', maxYearOfPassing: '' };
      }
      if (type === 'minEducation') {
        if (value) {
          return {
            ...prev,
            minEducations: (prev.minEducations || []).filter((e) => e !== value),
            minEducation: prev.minEducation === value ? '' : prev.minEducation
          };
        }
        return { ...prev, minEducations: [], minEducation: '' };
      }
      if (type === 'specialization') {
        if (value) {
          return {
            ...prev,
            specializations: (prev.specializations || []).filter((s) => s !== value),
            specialization: prev.specialization === value ? '' : prev.specialization
          };
        }
        return { ...prev, specializations: [], specialization: '' };
      }
      if (type === 'college') {
        if (value) {
          return { ...prev, colleges: prev.colleges.filter((c) => c !== value) };
        }
        return { ...prev, colleges: [] };
      }
      if (type === 'employmentType' && value) {
        return { ...prev, employmentTypes: prev.employmentTypes.filter((t) => t !== value) };
      }
      if (type === 'candidateName') {
        return { ...prev, candidateName: '' };
      }
      if (type === 'workMode' && value) {
        return { ...prev, workModes: prev.workModes.filter((m) => m !== value) };
      }
      return prev;
    });
  };

  return (
    <div className="flex-1 flex flex-col bg-[#FAF7F2] overflow-y-auto">
      {/* Top Results Navigation & Query Summary Bar */}
      <div className="bg-white border-b border-[#E8E2D5] px-6 sm:px-10 py-4 shadow-2xs">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {/* Back to Search Builder Button */}
            <button
              onClick={onBackToSearch}
              className="flex items-center gap-2 px-3.5 py-1.5 bg-[#FAF7F2] hover:bg-[#F2ECE0] text-[#265a7d] font-semibold text-xs rounded-md border border-[#DED7C8] transition-colors shadow-2xs group cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
              <span>Modify Search Criteria</span>
            </button>

            <div className="h-4 w-px bg-slate-200 hidden sm:block"></div>

            <div>
              <h1 className="text-base font-bold text-slate-900 leading-tight">
                Candidate Search Results
              </h1>
              <p className="text-xs text-slate-500">
                Found <span className="font-bold text-[#265a7d]">{candidates.length}</span> curated profiles
                {totalPoolCount > 0 && (
                  <>
                    {' '}
                    (simulated <span className="font-mono">{totalPoolCount.toLocaleString()}+</span> in pool)
                  </>
                )}
              </p>
            </div>
          </div>

          {/* Quick Actions Right */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleExportCsv}
              className="px-3 py-1.5 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-medium text-xs rounded flex items-center gap-1.5 transition-colors shadow-2xs"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
              <span>Export {selectedIds.length > 0 ? `(${selectedIds.length})` : 'All'} to CSV</span>
            </button>

            {/* View Mode Toggle */}
            <div className="flex items-center bg-slate-100 p-0.5 rounded border border-slate-200">
              <button
                onClick={() => setViewMode('cards')}
                className={`p-1.5 rounded transition-colors ${
                  viewMode === 'cards' ? 'bg-white text-[#265a7d] shadow-2xs' : 'text-slate-500 hover:text-slate-900'
                }`}
                title="Detailed Cards View"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setViewMode('table')}
                className={`p-1.5 rounded transition-colors ${
                  viewMode === 'table' ? 'bg-white text-[#265a7d] shadow-2xs' : 'text-slate-500 hover:text-slate-900'
                }`}
                title="Compact Table Grid"
              >
                <List className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Applied Filter Badges Summary Strip */}
        <div className="max-w-7xl mx-auto mt-3 pt-3 border-t border-slate-100 flex items-center gap-2 flex-wrap text-xs">
          <span className="text-slate-400 font-semibold text-[11px] uppercase tracking-wider">
            Active Query:
          </span>

          {filters.candidateType !== 'both' && (
            <span className="inline-flex items-center gap-1 bg-[#265a7d] text-white font-medium px-2 py-0.5 rounded text-[11px]">
              Type: {filters.candidateType === 'freshers' ? 'Freshers' : 'Experience'}
            </span>
          )}

          {filters.skills.map((s) => (
            <span
              key={s}
              className="inline-flex items-center gap-1 bg-[#EAF2F7] text-[#1E4D6E] font-medium px-2 py-0.5 rounded text-[11px] border border-[#C5DCEB]"
            >
              Skill: {s}
              <button onClick={() => removeFilterTag('skill', s)} className="hover:text-red-600">
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}

          {filters.keywords && (
            <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-800 font-medium px-2 py-0.5 rounded text-[11px] border border-slate-200">
              Keyword: "{filters.keywords}"
              <button onClick={() => removeFilterTag('keywords')} className="hover:text-red-600">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {filters.designations.map((d) => (
            <span
              key={d}
              className="inline-flex items-center gap-1 bg-slate-100 text-slate-800 font-medium px-2 py-0.5 rounded text-[11px] border border-slate-200"
            >
              Role: {d}
              <button onClick={() => removeFilterTag('designation', d)} className="hover:text-red-600">
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}

          {filters.includeFreshers ? (
            <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 font-medium px-2 py-0.5 rounded text-[11px] border border-emerald-200">
              Freshers (0 Yrs)
              <button onClick={() => removeFilterTag('experience')} className="hover:text-red-600">
                <X className="w-3 h-3" />
              </button>
            </span>
          ) : filters.candidateType !== 'freshers' && (filters.minExperience !== '' || filters.maxExperience !== '') ? (
            <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-800 font-medium px-2 py-0.5 rounded text-[11px] border border-slate-200">
              Exp: {filters.minExperience || 0} - {filters.maxExperience || '30'} Yrs
              <button onClick={() => removeFilterTag('experience')} className="hover:text-red-600">
                <X className="w-3 h-3" />
              </button>
            </span>
          ) : null}

          {filters.preferredLocations.map((l) => (
            <span
              key={l}
              className="inline-flex items-center gap-1 bg-amber-50 text-amber-900 font-medium px-2 py-0.5 rounded text-[11px] border border-amber-200"
            >
              Loc: {l}
              <button onClick={() => removeFilterTag('location', l)} className="hover:text-red-600">
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}

          {filters.candidateType !== 'freshers' && filters.noticePeriods.length > 0 && (
            <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 font-medium px-2 py-0.5 rounded text-[11px] border border-emerald-200">
              Notice: ≤ {Math.max(...filters.noticePeriods)} Days
              <button onClick={() => removeFilterTag('notice')} className="hover:text-red-600">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {(filters.yearsOfPassing && filters.yearsOfPassing.length > 0
            ? filters.yearsOfPassing
            : filters.minYearOfPassing !== '' || filters.maxYearOfPassing !== ''
            ? [filters.minYearOfPassing || filters.maxYearOfPassing]
            : []
          ).map((yr) => (
            <span
              key={String(yr)}
              className="inline-flex items-center gap-1 bg-slate-100 text-slate-800 font-medium px-2 py-0.5 rounded text-[11px] border border-slate-200"
            >
              Year: {yr}
              <button onClick={() => removeFilterTag('yearOfPassing', String(yr))} className="hover:text-red-600">
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}

          {(filters.minEducations && filters.minEducations.length > 0
            ? filters.minEducations
            : filters.minEducation
            ? [filters.minEducation]
            : []
          ).map((edu) => (
            <span
              key={edu}
              className="inline-flex items-center gap-1 bg-slate-100 text-slate-800 font-medium px-2 py-0.5 rounded text-[11px] border border-slate-200"
            >
              Qual: {edu}
              <button onClick={() => removeFilterTag('minEducation', edu)} className="hover:text-red-600">
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}

          {(filters.specializations && filters.specializations.length > 0
            ? filters.specializations
            : filters.specialization
            ? [filters.specialization]
            : []
          ).map((spec) => (
            <span
              key={spec}
              className="inline-flex items-center gap-1 bg-slate-100 text-slate-800 font-medium px-2 py-0.5 rounded text-[11px] border border-slate-200"
            >
              Spec: {spec}
              <button onClick={() => removeFilterTag('specialization', spec)} className="hover:text-red-600">
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}

          {filters.colleges
            .filter((c) => c.trim())
            .map((college) => (
              <span
                key={college}
                className="inline-flex items-center gap-1 bg-slate-100 text-slate-800 font-medium px-2 py-0.5 rounded text-[11px] border border-slate-200"
              >
                College: {college}
                <button onClick={() => removeFilterTag('college', college)} className="hover:text-red-600">
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}

          {filters.employmentTypes.map((pref) => (
            <span
              key={pref}
              className="inline-flex items-center gap-1 bg-slate-100 text-slate-800 font-medium px-2 py-0.5 rounded text-[11px] border border-slate-200"
            >
              Pref: {pref}
              <button onClick={() => removeFilterTag('employmentType', pref)} className="hover:text-red-600">
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}

          {(filters.minCtc !== '' || filters.maxCtc !== '') && (
            <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-800 font-medium px-2 py-0.5 rounded text-[11px] border border-slate-200">
              CTC: {filters.minCtc || 0} - {filters.maxCtc || 'Max'} LPA
              <button onClick={() => removeFilterTag('ctc')} className="hover:text-red-600">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {filters.candidateName && filters.candidateName.trim() && (
            <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-800 font-medium px-2 py-0.5 rounded text-[11px] border border-slate-200">
              Name: "{filters.candidateName.trim()}"
              <button onClick={() => removeFilterTag('candidateName')} className="hover:text-red-600">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {filters.candidateType !== 'freshers' &&
            filters.workModes.map((mode) => (
              <span
                key={mode}
                className="inline-flex items-center gap-1 bg-slate-100 text-slate-800 font-medium px-2 py-0.5 rounded text-[11px] border border-slate-200"
              >
                Mode: {mode}
                <button onClick={() => removeFilterTag('workMode', mode)} className="hover:text-red-600">
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}

          {/* Edit in criteria builder */}
          <button
            onClick={onBackToSearch}
            className="text-[11px] text-[#265a7d] hover:underline font-semibold ml-auto"
          >
            + Add more criteria
          </button>
        </div>
      </div>

      {/* Notifications / Toasts */}
      {exportNotice && (
        <div className="bg-emerald-600 text-white text-xs py-2 px-6 text-center font-medium shadow-sm transition-all animate-in fade-in">
          {exportNotice}
        </div>
      )}
      {shareNotice && (
        <div className="bg-[#265a7d] text-white text-xs py-2 px-6 text-center font-medium shadow-sm transition-all animate-in fade-in">
          {shareNotice}
        </div>
      )}

      {/* Main Results Layout */}
      <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-10 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Filter Sidebar Column (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          <ResultsFilterSidebar
            filters={filters}
            onModifyFilter={onModifyFilter}
          />

          {/* Recruiter Stats Card */}
          <div className="bg-[#FAF7F2] border border-[#E8E2D5] rounded-lg p-4 text-xs text-slate-600">
            <div className="font-semibold text-slate-800 mb-1">Search Batch Quality</div>
            <p className="text-[11px] leading-relaxed text-slate-500">
              98% of matching candidates have verified phone numbers, emails & recent resume activity in the past 14 days.
            </p>
          </div>
        </div>

        {/* Right Main Results List (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          {/* Controls Bar: Bulk Select & Sorting */}
          <div className="bg-white rounded-lg border border-[#E8E2D5] px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs shadow-2xs">
            <div className="flex items-center gap-3">
              <label className="flex items-center gap-2 cursor-pointer font-medium text-slate-700">
                <input
                  type="checkbox"
                  checked={selectedIds.length > 0 && selectedIds.length === sortedCandidates.length}
                  onChange={(e) => handleSelectAll(e.target.checked)}
                  className="rounded text-[#265a7d] focus:ring-[#265a7d]"
                />
                <span>Select All ({sortedCandidates.length})</span>
              </label>

              {selectedIds.length > 0 && (
                <div className="flex items-center gap-2 pl-3 border-l border-slate-200 flex-wrap">
                  <span className="font-bold text-[#265a7d]">{selectedIds.length} Selected:</span>
                  <button
                    onClick={() => handleOpenSourceModal(selectedIds)}
                    className="bg-[#265a7d] text-white px-2.5 py-1 rounded font-semibold text-[11px] hover:bg-[#1f4864] flex items-center gap-1 shadow-2xs"
                  >
                    <Briefcase className="w-3 h-3" />
                    <span>Source on Job</span>
                  </button>
                  <button
                    onClick={() => handleShareProfiles(selectedIds)}
                    className="bg-white border border-slate-300 text-slate-700 px-2.5 py-1 rounded font-semibold text-[11px] hover:bg-slate-50 flex items-center gap-1 shadow-2xs"
                  >
                    <Share2 className="w-3 h-3 text-slate-500" />
                    <span>Share Profiles</span>
                  </button>
                  <button
                    onClick={handleExportCsv}
                    className="bg-white border border-slate-300 text-slate-700 px-2.5 py-1 rounded font-semibold text-[11px] hover:bg-slate-50 flex items-center gap-1 shadow-2xs"
                  >
                    <Download className="w-3 h-3 text-slate-500" />
                    <span>Download Resumes</span>
                  </button>
                </div>
              )}
            </div>

            {/* Sort Selector */}
            <div className="flex items-center gap-2">
              <span className="text-slate-500 font-medium">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="border border-slate-300 rounded px-2.5 py-1 text-xs text-slate-800 bg-white outline-none focus:border-[#265a7d]"
              >
                <option value="relevance">Relevance (Match %)</option>
                <option value="exp_desc">Experience: High to Low</option>
                <option value="exp_asc">Experience: Low to High</option>
                <option value="ctc_asc">Current CTC: Low to High</option>
                <option value="notice_asc">Notice Period: Shortest First</option>
                <option value="active">Recently Active</option>
              </select>
            </div>
          </div>

          {/* Empty State */}
          {sortedCandidates.length === 0 ? (
            <div className="bg-white rounded-lg border border-[#E8E2D5] p-12 text-center shadow-xs">
              <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-full flex items-center justify-center mx-auto mb-3">
                <Search className="w-6 h-6" />
              </div>
              {!hasActiveSearchFilters(filters) ? (
                <>
                  <h3 className="text-base font-bold text-slate-800 mb-1">No Filters Applied</h3>
                  <p className="text-xs text-slate-500 max-w-md mx-auto mb-5">
                    Add at least one search filter (such as skills, location, qualification, experience, or candidate name) to view matching candidates.
                  </p>
                  <div className="flex items-center justify-center gap-3">
                    <button
                      onClick={onBackToSearch}
                      className="px-4 py-2 bg-[#265a7d] text-white rounded text-xs font-semibold hover:bg-[#1f4864]"
                    >
                      Adjust Search Builder
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <h3 className="text-base font-bold text-slate-800 mb-1">No Candidates Matched All Criteria</h3>
                  <p className="text-xs text-slate-500 max-w-md mx-auto mb-5">
                    Your combination of mandatory skills, experience, and notice period was too strict. Try broadening locations or adjusting the minimum salary.
                  </p>
                  <div className="flex items-center justify-center gap-3">
                    <button
                      onClick={onBackToSearch}
                      className="px-4 py-2 bg-[#265a7d] text-white rounded text-xs font-semibold hover:bg-[#1f4864]"
                    >
                      Adjust Search Builder
                    </button>
                    <button
                      onClick={() => onModifyFilter(() => ({ ...filters, matchAllSkills: false, noticePeriods: [] }))}
                      className="px-4 py-2 border border-slate-300 text-slate-700 rounded text-xs font-medium hover:bg-slate-50"
                    >
                      Loosen Strict Filters
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : viewMode === 'cards' ? (
            /* Candidate Profile Cards View with ALL requested fields */
            <div className="space-y-4">
              {sortedCandidates.map((cand) => {
                const isSelected = selectedIds.includes(cand.id);
                return (
                  <div
                    key={cand.id}
                    className={`bg-white rounded-lg border transition-all shadow-2xs hover:shadow-sm ${
                      isSelected
                        ? 'border-[#265a7d] ring-1 ring-[#265a7d]'
                        : 'border-[#E8E2D5] hover:border-slate-300'
                    }`}
                  >
                    <div className="p-5">
                      {/* Card Top: Checkbox, Avatar, Name, Email, Phone, Match Score */}
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div className="flex items-start gap-3">
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => handleToggleSelect(cand.id)}
                            className="mt-1 rounded text-[#265a7d] focus:ring-[#265a7d]"
                          />

                          <div
                            onClick={() => onSelectCandidate(cand)}
                            className="w-12 h-12 rounded-full overflow-hidden bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0 cursor-pointer"
                          >
                            {cand.avatar ? (
                              <img
                                src={cand.avatar}
                                alt={cand.name}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <span className="text-sm font-bold text-[#265a7d]">
                                {cand.name.split(' ').map((n) => n[0]).join('')}
                              </span>
                            )}
                          </div>

                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <h3
                                onClick={() => onSelectCandidate(cand)}
                                className="text-sm font-bold text-slate-900 hover:text-[#265a7d] cursor-pointer transition-colors"
                              >
                                {cand.name}
                              </h3>
                              <span className="text-[10px] bg-slate-100 text-slate-600 font-mono px-1.5 py-0.5 rounded">
                                #{cand.id.toUpperCase()}
                              </span>
                              {cand.lastActiveDaysAgo <= 2 && (
                                <span className="text-[10px] bg-emerald-50 text-emerald-700 font-semibold px-1.5 py-0.5 rounded border border-emerald-200">
                                  Active recently
                                </span>
                              )}
                            </div>

                            {/* Designation & Current / Previous Employer */}
                            <p className="text-xs text-slate-700 font-medium">
                              {cand.designation} <span className="text-slate-400">at</span>{' '}
                              <span className="font-semibold text-slate-900">{cand.currentCompany}</span>
                            </p>

                            {/* Direct Email & Phone Display */}
                            <div className="flex items-center gap-3 mt-1 text-[11px] text-slate-600 flex-wrap">
                              <span className="flex items-center gap-1 font-mono text-slate-700">
                                <Mail className="w-3 h-3 text-slate-400" /> {cand.email}
                              </span>
                              <span className="text-slate-300">|</span>
                              <span className="flex items-center gap-1 font-mono text-slate-700">
                                <Phone className="w-3 h-3 text-slate-400" /> {cand.phone}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Match Score Badge */}
                        <div className="text-right shrink-0">
                          <div className="inline-flex items-center gap-1 bg-[#EAF2F7] border border-[#C5DCEB] text-[#1E4D6E] px-2.5 py-1 rounded font-mono text-xs font-bold">
                            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                            <span>{cand.matchScore}% Match</span>
                          </div>
                          <div className="text-[10px] text-slate-400 mt-0.5 font-mono">
                            {cand.matchReasons[0] || 'Matches filters'}
                          </div>
                        </div>
                      </div>

                      {/* Recruitment Key Indicators: Exp, Current CTC, ECTC, Location, Preferred Locations (Multi) */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-[#FAF7F2] p-3 rounded-md text-xs mb-3 border border-[#EBE5D8]">
                        <div>
                          <span className="text-[11px] text-slate-400 block">Total Experience</span>
                          <span className="font-bold text-slate-800">{cand.totalExperienceYears} Yrs</span>
                        </div>
                        <div>
                          <span className="text-[11px] text-slate-400 block">Current & ECTC</span>
                          <span className="font-bold text-slate-800">
                            ₹{cand.currentCtcLpa} LPA <span className="text-slate-400 font-normal">→ ₹{cand.expectedCtcLpa} LPA</span>
                          </span>
                        </div>
                        <div>
                          <span className="text-[11px] text-slate-400 block">Current Location</span>
                          <span className="font-bold text-slate-800">
                            {cand.currentLocation}
                          </span>
                        </div>
                        <div>
                          <span className="text-[11px] text-slate-400 block">Preferred Locations (Multi)</span>
                          <span className="font-bold text-[#265a7d] truncate block" title={cand.preferredLocations.join(', ')}>
                            {cand.preferredLocations.join(', ')}
                          </span>
                        </div>
                      </div>

                      {/* Resume Headline Summary */}
                      <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-3">
                        {cand.resumeHeadline}
                      </p>

                      {/* Primary Skills Chips */}
                      <div className="flex items-center gap-1.5 flex-wrap mb-4">
                        <span className="text-[11px] text-slate-400 font-semibold mr-1">Skills:</span>
                        {cand.primarySkills.map((sk) => {
                          const isSearched = filters.skills.some((s) => s.toLowerCase() === sk.toLowerCase());
                          return (
                            <span
                              key={sk}
                              className={`text-[11px] px-2 py-0.5 rounded font-medium ${
                                isSearched
                                  ? 'bg-[#EAF2F7] text-[#1E4D6E] border border-[#265a7d] font-semibold'
                                  : 'bg-slate-100 text-slate-700 border border-slate-200'
                              }`}
                            >
                              {sk}
                            </span>
                          );
                        })}
                        {cand.secondarySkills.slice(0, 3).map((sk) => (
                          <span key={sk} className="text-[11px] bg-slate-50 text-slate-500 px-2 py-0.5 rounded border border-slate-200">
                            {sk}
                          </span>
                        ))}
                      </div>

                      {/* Card Bottom Actions: Source on Job, Comments, View Full Profile */}
                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 flex-wrap">
                        <div className="flex items-center gap-2 flex-wrap">
                          {/* Source on Job Button */}
                          <button
                            onClick={() => handleOpenSourceModal([cand.id])}
                            className="px-3 py-1.5 bg-[#265a7d] hover:bg-[#1f4864] text-white text-xs font-semibold rounded flex items-center gap-1.5 transition-colors shadow-2xs"
                          >
                            <Briefcase className="w-3.5 h-3.5" />
                            <span>Source on Job</span>
                          </button>

                          {/* Comments Button */}
                          <button
                            onClick={() => setActiveCommentCand(cand)}
                            className="px-3 py-1.5 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded flex items-center gap-1.5 transition-colors shadow-2xs relative"
                          >
                            <MessageSquare className="w-3.5 h-3.5 text-[#265a7d]" />
                            <span>Comments</span>
                            {cand.comments && cand.comments.length > 0 && (
                              <span className="bg-[#265a7d] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full ml-0.5">
                                {cand.comments.length}
                              </span>
                            )}
                          </button>

                          {/* Status Dropdown */}
                          <select
                            value={cand.status || 'New'}
                            onChange={(e) => onUpdateStatus(cand.id, e.target.value as Candidate['status'])}
                            aria-label="Candidate Status"
                            className="px-2.5 py-1.5 bg-slate-50 border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs font-semibold rounded focus:outline-none focus:ring-1 focus:ring-[#265a7d] cursor-pointer"
                          >
                            <option value="New">Status: New</option>
                            <option value="Reviewing">Status: Reviewing</option>
                            <option value="Shortlisted">Status: Shortlisted</option>
                            <option value="Interviewing">Status: Interviewing</option>
                            <option value="Offered">Status: Offered</option>
                            <option value="Rejected">Status: Rejected</option>
                            <option value="Hired">Status: Hired</option>
                          </select>
                        </div>

                        {/* View Full Profile CTA */}
                        <button
                          onClick={() => onSelectCandidate(cand)}
                          className="px-4 py-1.5 bg-white border border-[#265a7d] text-[#265a7d] hover:bg-slate-50 text-xs font-semibold rounded flex items-center gap-1.5 transition-colors shadow-2xs"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>View Full Profile</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            /* Compact Recruiter Table Grid View */
            <div className="bg-white rounded-lg border border-[#E8E2D5] overflow-hidden shadow-2xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-700">
                  <thead className="bg-[#FAF7F2] text-[11px] font-bold uppercase tracking-wider text-slate-500 border-b border-[#E8E2D5]">
                    <tr>
                      <th className="p-3 w-10"></th>
                      <th className="p-3">Candidate</th>
                      <th className="p-3">Experience</th>
                      <th className="p-3">Current / Exp CTC</th>
                      <th className="p-3">Location / Pref</th>
                      <th className="p-3">Skills</th>
                      <th className="p-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {sortedCandidates.map((cand) => {
                      const isSelected = selectedIds.includes(cand.id);
                      return (
                        <tr key={cand.id} className="hover:bg-slate-50/80 transition-colors">
                          <td className="p-3">
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => handleToggleSelect(cand.id)}
                              className="rounded text-[#265a7d] focus:ring-[#265a7d]"
                            />
                          </td>
                          <td className="p-3">
                            <div className="flex items-center gap-2">
                              <span
                                onClick={() => onSelectCandidate(cand)}
                                className="font-bold text-slate-950 hover:text-[#265a7d] cursor-pointer"
                              >
                                {cand.name}
                              </span>
                              <span className="text-[10px] text-slate-500 font-mono">{cand.email}</span>
                            </div>
                            <div className="text-[11px] text-slate-500">{cand.designation} at {cand.currentCompany}</div>
                          </td>
                          <td className="p-3 font-medium">{cand.totalExperienceYears} Yrs</td>
                          <td className="p-3 font-mono">₹{cand.currentCtcLpa} → ₹{cand.expectedCtcLpa} LPA</td>
                          <td className="p-3">
                            <div className="font-medium text-slate-900">{cand.currentLocation}</div>
                            <div className="text-[10px] text-[#265a7d]">Pref: {cand.preferredLocations.slice(0, 2).join(', ')}</div>
                          </td>
                          <td className="p-3">
                            <div className="flex items-center gap-1 flex-wrap">
                              {cand.primarySkills.slice(0, 2).map((s) => (
                                <span key={s} className="bg-slate-100 px-1.5 py-0.5 rounded text-[10px]">{s}</span>
                              ))}
                            </div>
                          </td>
                          <td className="p-3 text-right space-x-2">
                            <button
                              onClick={() => handleOpenSourceModal([cand.id])}
                              className="px-2.5 py-1 bg-[#265a7d] text-white rounded font-medium text-[11px] hover:bg-[#1f4864]"
                            >
                              Source
                            </button>
                            <button
                              onClick={() => onSelectCandidate(cand)}
                              className="px-2.5 py-1 border border-slate-300 rounded text-slate-700 font-medium text-[11px] hover:bg-slate-50"
                            >
                              View
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Sourcing Modal */}
      {sourceModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <h3 className="text-base font-bold text-slate-900">
              Source {sourcingCandidateIds.length} Candidate(s) on Job Requisition
            </h3>
            <p className="text-xs text-slate-500">
              Select the active job requisition to assign these candidates for direct recruiter outreach and interview pipeline tracking.
            </p>

            {sourcingSuccess ? (
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded text-center text-emerald-800 text-xs font-semibold">
                ✓ Successfully sourced {sourcingCandidateIds.length} candidate(s) to "{selectedJobReq}"!
              </div>
            ) : (
              <form onSubmit={handleConfirmSource} className="space-y-4 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1.5">Select Job Requisition</label>
                  <select
                    value={selectedJobReq}
                    onChange={(e) => setSelectedJobReq(e.target.value)}
                    className="w-full border border-slate-300 rounded p-2 text-xs bg-white text-slate-800 outline-none focus:border-[#265a7d]"
                  >
                    {jobRequisitions.map((req) => (
                      <option key={req} value={req}>{req}</option>
                    ))}
                  </select>
                </div>

                <div className="pt-2 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setSourceModalOpen(false)}
                    className="px-4 py-2 border border-slate-300 rounded text-slate-600 font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-[#265a7d] text-white rounded font-semibold hover:bg-[#1f4864]"
                  >
                    Confirm Sourcing
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Comments Modal / Drawer */}
      {activeCommentCand && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-2xs">
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full overflow-hidden border border-[#E8E2D5] flex flex-col max-h-[85vh] animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="px-6 py-4 bg-[#FAF7F2] border-b border-[#E8E2D5] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#EAF2F7] text-[#265a7d] font-bold flex items-center justify-center text-sm">
                  {activeCommentCand.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Comments for {activeCommentCand.name}</h3>
                  <p className="text-[11px] text-slate-500">{activeCommentCand.designation} at {activeCommentCand.currentCompany}</p>
                </div>
              </div>
              <button
                onClick={() => setActiveCommentCand(null)}
                className="w-8 h-8 rounded-full hover:bg-slate-200/80 flex items-center justify-center text-slate-500 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body: Comments List + Add Comment Form */}
            <div className="p-6 overflow-y-auto space-y-4 flex-1 bg-slate-50/50">
              {/* Add Comment Form */}
              <form onSubmit={handleAddCommentSubmit} className="bg-white p-4 rounded-lg border border-[#E8E2D5] shadow-2xs space-y-3">
                <label className="block text-xs font-bold text-slate-700">Add New Recruiter Note / Comment</label>
                <textarea
                  value={newCommentInput}
                  onChange={(e) => setNewCommentInput(e.target.value)}
                  placeholder="Type your feedback, interview observation, or note here..."
                  rows={3}
                  className="w-full text-xs p-3 rounded-md border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-[#265a7d] text-slate-800 placeholder:text-slate-400"
                ></textarea>
                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={!newCommentInput.trim()}
                    className="px-4 py-2 bg-[#265a7d] hover:bg-[#1f4864] disabled:bg-slate-300 text-white font-semibold text-xs rounded-md shadow-2xs transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Post Comment</span>
                  </button>
                </div>
              </form>

              {/* Existing Comments */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Previous Comments ({activeCommentCand.comments?.length || 0})
                </h4>
                {(!activeCommentCand.comments || activeCommentCand.comments.length === 0) ? (
                  <div className="text-center py-8 bg-white rounded-lg border border-slate-200 text-slate-400 text-xs">
                    No comments or notes added for this candidate yet. Be the first to add one!
                  </div>
                ) : (
                  activeCommentCand.comments.map((cm) => (
                    <div key={cm.id} className="bg-white p-4 rounded-lg border border-slate-200 shadow-2xs space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#265a7d]">{cm.author}</span>
                        <span className="text-[10px] text-slate-400 font-mono">{cm.date}</span>
                      </div>
                      <p className="text-xs text-slate-700 whitespace-pre-line leading-relaxed">{cm.text}</p>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-3 bg-white border-t border-[#E8E2D5] flex justify-end">
              <button
                onClick={() => setActiveCommentCand(null)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-md transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
