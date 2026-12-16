import React, { useState } from 'react';
import {
  ArrowLeft,
  MapPin,
  Briefcase,
  IndianRupee,
  Clock,
  GraduationCap,
  Download,
  Phone,
  Mail,
  CheckCircle2,
  Bookmark,
  Share2,
  Calendar,
  Building,
  Award,
  FileText,
  UserCheck,
  Sparkles,
  Check,
  Send,
  Building2,
  FileSpreadsheet
} from 'lucide-react';
import { Candidate } from '../types/candidate';

interface CandidateDetailPageProps {
  candidate: Candidate & { matchScore?: number; matchReasons?: string[] };
  onBack: () => void;
  onToggleShortlist: (id: string) => void;
  onUnlockContact: (id: string) => void;
  onAddComment?: (id: string, text: string) => void;
  onUpdateStatus?: (id: string, status: Candidate['status']) => void;
}

export const CandidateDetailPage: React.FC<CandidateDetailPageProps> = ({
  candidate,
  onBack,
  onToggleShortlist,
  onUnlockContact,
  onUpdateStatus
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'experience' | 'projects' | 'notes'>('overview');
  const [pipelineStage, setPipelineStage] = useState('Screening');
  const [recruiterNotes, setRecruiterNotes] = useState([
    {
      id: 'note-1',
      author: 'Priya Recruiter',
      date: 'Today, 11:30 AM',
      text: 'Spoke with candidate over phone. Strong backend fundamentals and clear communication. Immediate joiner, highly interested in our tech stack.'
    }
  ]);
  const [newNoteText, setNewNoteText] = useState('');
  const [scheduleModalOpen, setScheduleModalOpen] = useState(false);
  const [interviewDate, setInterviewDate] = useState('2026-10-12');
  const [interviewTime, setInterviewTime] = useState('14:30');
  const [scheduledSuccess, setScheduledSuccess] = useState(false);
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteText.trim()) return;
    const note = {
      id: `note-${Date.now()}`,
      author: 'Current Recruiter',
      date: 'Just now',
      text: newNoteText.trim()
    };
    setRecruiterNotes([note, ...recruiterNotes]);
    setNewNoteText('');
  };

  const handleScheduleInterview = (e: React.FormEvent) => {
    e.preventDefault();
    setScheduledSuccess(true);
    setTimeout(() => {
      setScheduledSuccess(false);
      setScheduleModalOpen(false);
    }, 2000);
  };

  const handleDownloadResume = () => {
    setExportNotice(`Successfully downloaded candidate resume PDF: ${candidate.name.replace(/\s+/g, '_')}_Resume.pdf`);
    setTimeout(() => setExportNotice(null), 4000);
  };

  return (
    <div className="flex-1 flex flex-col bg-[#FAF7F2] overflow-y-auto">
      {/* Top Header Navigation & Action Bar */}
      <div className="bg-white border-b border-[#E8E2D5] px-6 sm:px-12 py-4 shadow-2xs sticky top-0 z-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="flex items-center gap-2 px-3.5 py-2 bg-[#FAF7F2] hover:bg-[#F2ECE0] text-[#265a7d] font-semibold text-xs rounded-md border border-[#DED7C8] transition-colors shadow-2xs group cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
              <span>Back to Results</span>
            </button>

            <div className="h-5 w-px bg-slate-200 hidden sm:block"></div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0">
                {candidate.avatar ? (
                  <img
                    src={candidate.avatar}
                    alt={candidate.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-sm font-bold text-[#265a7d]">
                    {candidate.name.split(' ').map((n) => n[0]).join('')}
                  </span>
                )}
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-base font-bold text-slate-900 leading-tight">{candidate.name}</h1>
                  <span className="text-xs bg-slate-100 text-slate-600 font-mono px-1.5 py-0.5 rounded">
                    #{candidate.id.toUpperCase()}
                  </span>
                  {candidate.matchScore && (
                    <span className="inline-flex items-center gap-1 bg-[#EAF2F7] border border-[#C5DCEB] text-[#1E4D6E] px-2 py-0.5 rounded font-mono text-xs font-bold">
                      <Sparkles className="w-3 h-3 text-amber-500" />
                      {candidate.matchScore}% Match
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-600">
                  {candidate.designation} at <span className="font-semibold text-slate-900">{candidate.currentCompany}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Quick Header Action Buttons */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => onToggleShortlist(candidate.id)}
              className={`px-3.5 py-2 rounded text-xs font-semibold flex items-center gap-1.5 border transition-colors shadow-2xs ${
                candidate.isShortlisted
                  ? 'bg-amber-50 text-amber-900 border-amber-300'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${candidate.isShortlisted ? 'fill-amber-500 text-amber-500' : ''}`} />
              <span>{candidate.isShortlisted ? 'Shortlisted' : 'Shortlist'}</span>
            </button>

            <button
              onClick={() => setScheduleModalOpen(true)}
              className="px-3.5 py-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-medium text-xs rounded flex items-center gap-1.5 transition-colors shadow-2xs"
            >
              <Calendar className="w-3.5 h-3.5 text-[#265a7d]" />
              <span>Schedule Interview</span>
            </button>

            <button
              onClick={handleDownloadResume}
              className="px-3.5 py-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-medium text-xs rounded flex items-center gap-1.5 transition-colors shadow-2xs"
            >
              <Download className="w-3.5 h-3.5 text-slate-500" />
              <span>Download Resume</span>
            </button>

            {onUpdateStatus && (
              <select
                value={candidate.status || 'New'}
                onChange={(e) => onUpdateStatus(candidate.id, e.target.value as Candidate['status'])}
                aria-label="Candidate Status"
                className="px-3.5 py-2 bg-slate-50 border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs font-semibold rounded focus:outline-none focus:ring-1 focus:ring-[#265a7d] cursor-pointer"
              >
                <option value="New">Status: New</option>
                <option value="Reviewing">Status: Reviewing</option>
                <option value="Shortlisted">Status: Shortlisted</option>
                <option value="Interviewing">Status: Interviewing</option>
                <option value="Offered">Status: Offered</option>
                <option value="Rejected">Status: Rejected</option>
                <option value="Hired">Status: Hired</option>
              </select>
            )}
          </div>
        </div>

        {/* Toast Export Notice */}
        {exportNotice && (
          <div className="max-w-7xl mx-auto mt-2 bg-emerald-600 text-white text-xs py-1.5 px-4 rounded text-center font-medium animate-in fade-in">
            {exportNotice}
          </div>
        )}

        {/* Sub-bar: Key Metrics Strip */}
        <div className="max-w-7xl mx-auto mt-4 pt-3 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-[#FAF7F2] rounded border border-[#E8E2D5] text-[#265a7d]">
              <Briefcase className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[11px] text-slate-400 block">Experience</span>
              <span className="font-bold text-slate-900">{candidate.totalExperienceYears} Years Professional</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="p-2 bg-[#FAF7F2] rounded border border-[#E8E2D5] text-[#265a7d]">
              <IndianRupee className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[11px] text-slate-400 block">Annual CTC</span>
              <span className="font-bold text-slate-900">₹{candidate.currentCtcLpa} LPA <span className="text-slate-400 font-normal">({candidate.expectedCtcLpa} Exp)</span></span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="p-2 bg-[#FAF7F2] rounded border border-[#E8E2D5] text-emerald-700">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[11px] text-slate-400 block">Notice Period</span>
              <span className="font-bold text-emerald-800">{candidate.noticeStatusText}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="p-2 bg-[#FAF7F2] rounded border border-[#E8E2D5] text-amber-700">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[11px] text-slate-400 block">Current Location</span>
              <span className="font-bold text-slate-900">{candidate.currentLocation} {candidate.openToRelocate && '· Open to Relocate'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Full-Screen Content Area */}
      <div className="flex-1 max-w-7xl mx-auto w-full px-6 sm:px-12 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Contact Card, Pipeline Stage & Quick Stats (4 Cols) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Contact Details Card */}
          <div className="bg-white rounded-lg border border-[#E8E2D5] p-5 shadow-2xs space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 pb-2 border-b border-slate-100 flex items-center justify-between">
              <span>Contact Information</span>
              <span className="text-[10px] bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded font-semibold">Verified</span>
            </h3>

            <div className="space-y-3 text-xs">
              <div className="flex items-center gap-3 p-2.5 bg-emerald-50 rounded border border-emerald-200 text-emerald-900">
                <Phone className="w-4 h-4 text-emerald-600 shrink-0" />
                <div>
                  <span className="text-[10px] text-emerald-600 font-semibold block">Phone Number</span>
                  <span className="font-mono font-bold text-sm">{candidate.phone}</span>
                </div>
              </div>

              <div className="flex items-center gap-3 p-2.5 bg-emerald-50 rounded border border-emerald-200 text-emerald-900">
                <Mail className="w-4 h-4 text-emerald-600 shrink-0" />
                <div>
                  <span className="text-[10px] text-emerald-600 font-semibold block">Email Address</span>
                  <span className="font-mono font-bold text-xs">{candidate.email}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Pipeline Stage Manager */}
          <div className="bg-white rounded-lg border border-[#E8E2D5] p-5 shadow-2xs space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 pb-2 border-b border-slate-100">
              Recruitment Pipeline Stage
            </h3>

            <div className="grid grid-cols-2 gap-2 text-xs">
              {['Screening', 'Shortlisted', 'Interviewing', 'Offered', 'Hired', 'Archived'].map((stage) => (
                <button
                  key={stage}
                  type="button"
                  onClick={() => setPipelineStage(stage)}
                  className={`p-2 rounded text-left font-medium transition-all ${
                    pipelineStage === stage
                      ? 'bg-[#265a7d] text-white font-bold shadow-2xs'
                      : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  {stage}
                </button>
              ))}
            </div>
            <p className="text-[11px] text-slate-400 pt-1">
              Current status: <span className="font-semibold text-slate-700">{pipelineStage}</span> for active job requisition.
            </p>
          </div>

          {/* Education & Pedigree Snapshot */}
          <div className="bg-white rounded-lg border border-[#E8E2D5] p-5 shadow-2xs space-y-3 text-xs">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 pb-2 border-b border-slate-100">
              Education & Pedigree
            </h3>

            <div className="space-y-2 text-slate-700">
              <div className="flex items-start gap-2">
                <GraduationCap className="w-4 h-4 text-[#265a7d] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-slate-900 block">{candidate.degree} ({candidate.specialization})</span>
                  <span>{candidate.college}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2 border-t border-slate-100 text-slate-600">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                <span>Passing Year: <strong className="text-slate-800">{candidate.yearOfPassing}</strong></span>
              </div>

              <div className="flex items-center gap-2 text-slate-600">
                <Building className="w-3.5 h-3.5 text-slate-400" />
                <span>Industry: <strong className="text-slate-800">{candidate.industry}</strong></span>
              </div>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Detailed Profile Tabs & Comprehensive Sections (8 Cols) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Tabs Navigation */}
          <div className="flex items-center gap-6 bg-white border border-[#E8E2D5] px-6 rounded-lg shadow-2xs text-xs font-semibold">
            {[
              { id: 'overview', label: 'Overview & Summary' },
              { id: 'experience', label: `Experience History (${candidate.experienceHistory.length})` },
              { id: 'projects', label: `Projects & Technical Stack (${candidate.projects.length})` },
              { id: 'notes', label: `Recruiter Notes (${recruiterNotes.length})` }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-4 border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-[#265a7d] text-[#265a7d] font-bold'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* TAB 1: OVERVIEW & SUMMARY */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Resume Headline Card */}
              <div className="bg-white rounded-lg border border-[#E8E2D5] p-6 shadow-2xs space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Professional Headline
                </h3>
                <p className="text-sm font-semibold text-slate-900 leading-relaxed bg-[#FAF7F2] p-4 rounded-md border border-[#EBE5D8]">
                  "{candidate.resumeHeadline}"
                </p>
              </div>

              {/* Detailed Summary */}
              <div className="bg-white rounded-lg border border-[#E8E2D5] p-6 shadow-2xs space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Candidate Summary & Expertise
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {candidate.summary}
                </p>
              </div>

              {/* Skills Matrix */}
              <div className="bg-white rounded-lg border border-[#E8E2D5] p-6 shadow-2xs space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Skills & Technical Stack
                </h3>
                
                <div className="space-y-3">
                  <div>
                    <span className="text-[11px] font-semibold text-slate-500 block mb-1.5">Primary Core Skills</span>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {candidate.primarySkills.map((sk) => (
                        <span
                          key={sk}
                          className="text-xs bg-[#EAF2F7] text-[#1E4D6E] font-medium px-2.5 py-1 rounded border border-[#C5DCEB]"
                        >
                          {sk}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="text-[11px] font-semibold text-slate-500 block mb-1.5">Secondary & Tools</span>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {candidate.secondarySkills.map((sk) => (
                        <span
                          key={sk}
                          className="text-xs bg-slate-100 text-slate-700 font-medium px-2.5 py-1 rounded border border-slate-200"
                        >
                          {sk}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Certifications */}
              {candidate.certifications && candidate.certifications.length > 0 && (
                <div className="bg-white rounded-lg border border-[#E8E2D5] p-6 shadow-2xs space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-amber-500" />
                    Verified Certifications & Credentials
                  </h3>
                  <div className="space-y-2">
                    {candidate.certifications.map((cert) => (
                      <div key={cert} className="flex items-center gap-2 text-xs text-slate-800 bg-amber-50/50 p-2.5 rounded border border-amber-200">
                        <Check className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                        <span className="font-semibold">{cert}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: EXPERIENCE HISTORY */}
          {activeTab === 'experience' && (
            <div className="bg-white rounded-lg border border-[#E8E2D5] p-6 shadow-2xs space-y-6">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 pb-2 border-b border-slate-100">
                Professional Experience Timeline
              </h3>

              <div className="space-y-6">
                {candidate.experienceHistory.map((exp, idx) => (
                  <div key={idx} className="relative pl-6 border-l-2 border-[#265a7d]/30 space-y-2">
                    <div className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-[#265a7d]"></div>
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <h4 className="text-sm font-bold text-slate-900">{exp.role}</h4>
                      <span className="text-xs font-mono bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-medium">
                        {exp.duration}
                      </span>
                    </div>
                    <div className="text-xs font-semibold text-[#265a7d]">
                      {exp.company}
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed pt-1">
                      {exp.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: PROJECTS & TECHNICAL STACK */}
          {activeTab === 'projects' && (
            <div className="bg-white rounded-lg border border-[#E8E2D5] p-6 shadow-2xs space-y-6">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 pb-2 border-b border-slate-100">
                Key Engineering Projects
              </h3>

              <div className="space-y-4">
                {candidate.projects.map((proj, idx) => (
                  <div key={idx} className="bg-[#FAF7F2] p-4 rounded-lg border border-[#E8E2D5] space-y-2.5">
                    <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                      <FileText className="w-4 h-4 text-[#265a7d]" />
                      {proj.title}
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {proj.description}
                    </p>
                    <div className="flex items-center gap-1.5 flex-wrap pt-2">
                      <span className="text-[11px] text-slate-400 font-semibold mr-1">Technologies:</span>
                      {proj.technologies.map((tech) => (
                        <span key={tech} className="text-[11px] bg-white text-slate-700 font-medium px-2 py-0.5 rounded border border-slate-200">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: RECRUITER NOTES */}
          {activeTab === 'notes' && (
            <div className="bg-white rounded-lg border border-[#E8E2D5] p-6 shadow-2xs space-y-6">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 pb-2 border-b border-slate-100">
                Internal Recruiter Notes & Team Feedback
              </h3>

              {/* Add Note Form */}
              <form onSubmit={handleAddNote} className="space-y-3 bg-[#FAF7F2] p-4 rounded-lg border border-[#E8E2D5]">
                <label className="block text-xs font-semibold text-slate-800">
                  Add New Assessment Note
                </label>
                <textarea
                  value={newNoteText}
                  onChange={(e) => setNewNoteText(e.target.value)}
                  placeholder="Record interview impressions, salary expectations, or team feedback..."
                  rows={3}
                  className="w-full border border-slate-300 rounded p-2.5 text-xs text-slate-800 bg-white outline-none focus:border-[#265a7d]"
                />
                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={!newNoteText.trim()}
                    className="px-4 py-2 bg-[#265a7d] text-white text-xs font-semibold rounded hover:bg-[#1f4864] disabled:opacity-50 flex items-center gap-1.5 shadow-2xs"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Save Note</span>
                  </button>
                </div>
              </form>

              {/* Notes List */}
              <div className="space-y-3">
                {recruiterNotes.map((note) => (
                  <div key={note.id} className="p-4 bg-white rounded-lg border border-slate-200 shadow-2xs space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] text-slate-400">
                      <span className="font-bold text-slate-800">{note.author}</span>
                      <span>{note.date}</span>
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      {note.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>

      {/* Schedule Interview Modal */}
      {scheduleModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <h3 className="text-base font-bold text-slate-900">Schedule Interview with {candidate.name}</h3>
            <p className="text-xs text-slate-500">
              Select date and time for the technical screening or recruiter round. Calendar invite will be dispatched.
            </p>

            {scheduledSuccess ? (
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded text-center text-emerald-800 text-xs font-semibold">
                ✓ Interview successfully scheduled for {interviewDate} at {interviewTime}! Calendar invite sent.
              </div>
            ) : (
              <form onSubmit={handleScheduleInterview} className="space-y-4 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Interview Date</label>
                  <input
                    type="date"
                    value={interviewDate}
                    onChange={(e) => setInterviewDate(e.target.value)}
                    className="w-full border border-slate-300 rounded p-2 text-xs bg-white outline-none focus:border-[#265a7d]"
                    required
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Time Slot (IST)</label>
                  <input
                    type="time"
                    value={interviewTime}
                    onChange={(e) => setInterviewTime(e.target.value)}
                    className="w-full border border-slate-300 rounded p-2 text-xs bg-white outline-none focus:border-[#265a7d]"
                    required
                  />
                </div>

                <div className="pt-2 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setScheduleModalOpen(false)}
                    className="px-4 py-2 border border-slate-300 rounded text-slate-600 font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-[#265a7d] text-white rounded font-semibold hover:bg-[#1f4864]"
                  >
                    Confirm & Send Invite
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
