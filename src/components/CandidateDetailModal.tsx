import React, { useState } from 'react';
import {
  X,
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
  UserCheck
} from 'lucide-react';
import { Candidate } from '../types/candidate';

interface CandidateDetailModalProps {
  candidate: (Candidate & { matchScore?: number; matchReasons?: string[] }) | null;
  onClose: () => void;
  onToggleShortlist: (id: string) => void;
  onUnlockContact: (id: string) => void;
}

export const CandidateDetailModal: React.FC<CandidateDetailModalProps> = ({
  candidate,
  onClose,
  onToggleShortlist,
  onUnlockContact
}) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'resume' | 'notes'>('profile');
  const [pipelineStage, setPipelineStage] = useState('Screening');
  const [recruiterNotes, setRecruiterNotes] = useState('');
  const [savedNote, setSavedNote] = useState('Spoke with candidate. Immediate joiner, willing to relocate to Bengaluru for senior engineering track.');

  if (!candidate) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-2 sm:p-4 animate-in fade-in duration-150">
      <div className="bg-white w-full max-w-4xl max-h-[92vh] rounded-lg shadow-2xl flex flex-col overflow-hidden border border-slate-200">
        {/* Modal Top Header */}
        <div className="bg-[#265a7d] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full overflow-hidden bg-white/20 border-2 border-white/40 flex items-center justify-center shrink-0">
              {candidate.avatar ? (
                <img
                  src={candidate.avatar}
                  alt={candidate.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-sm font-bold text-white">
                  {candidate.name.split(' ').map((n) => n[0]).join('')}
                </span>
              )}
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-white leading-tight">{candidate.name}</h2>
                {candidate.matchScore && (
                  <span className="text-xs bg-emerald-500 text-white font-mono px-2 py-0.5 rounded font-bold">
                    {candidate.matchScore}% Match
                  </span>
                )}
                <span className="text-[11px] bg-white/20 text-teal-100 px-2 py-0.5 rounded font-medium">
                  ID: #{candidate.id.toUpperCase()}
                </span>
              </div>
              <p className="text-xs text-teal-100 mt-0.5">
                {candidate.designation} at <span className="font-semibold text-white">{candidate.currentCompany}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onToggleShortlist(candidate.id)}
              className={`p-2 rounded hover:bg-white/10 transition-colors text-white ${
                candidate.isShortlisted ? 'text-amber-300' : ''
              }`}
              title={candidate.isShortlisted ? 'Shortlisted' : 'Shortlist Candidate'}
            >
              <Bookmark className={`w-5 h-5 ${candidate.isShortlisted ? 'fill-amber-300 text-amber-300' : ''}`} />
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-white/20 text-white/80 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Action & Metric Banner */}
        <div className="bg-[#FAF7F2] border-b border-[#E8E2D5] px-6 py-3 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1.5 text-slate-700">
              <Briefcase className="w-4 h-4 text-[#265a7d]" />
              <span><strong>{candidate.totalExperienceYears}</strong> Yrs Exp</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-700">
              <IndianRupee className="w-4 h-4 text-[#265a7d]" />
              <span>₹{candidate.currentCtcLpa} LPA (Exp: ₹{candidate.expectedCtcLpa} LPA)</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-700">
              <Clock className="w-4 h-4 text-[#265a7d]" />
              <span className="font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                {candidate.noticeStatusText}
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-700">
              <MapPin className="w-4 h-4 text-[#265a7d]" />
              <span>{candidate.currentLocation} {candidate.openToRelocate && '· Open to Relocate'}</span>
            </div>
          </div>

          {/* Contact Unlock CTA */}
          <div className="flex items-center gap-2">
            {candidate.isUnlocked ? (
              <div className="flex items-center gap-3 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded text-emerald-800 font-mono text-[11px]">
                <span className="flex items-center gap-1">
                  <Phone className="w-3 h-3 text-emerald-600" /> {candidate.phone}
                </span>
                <span className="flex items-center gap-1">
                  <Mail className="w-3 h-3 text-emerald-600" /> {candidate.email}
                </span>
              </div>
            ) : (
              <button
                onClick={() => onUnlockContact(candidate.id)}
                className="bg-[#265a7d] hover:bg-[#1f4864] text-white px-3 py-1.5 rounded font-semibold text-xs transition-colors flex items-center gap-1.5 shadow-2xs"
              >
                <UserCheck className="w-3.5 h-3.5" />
                <span>Unlock Contact Details (1 Credit)</span>
              </button>
            )}
          </div>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="flex items-center gap-6 px-6 border-b border-slate-200 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('profile')}
            className={`py-3 border-b-2 transition-colors ${
              activeTab === 'profile'
                ? 'border-[#265a7d] text-[#265a7d]'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Candidate Profile & Timeline
          </button>
          <button
            onClick={() => setActiveTab('resume')}
            className={`py-3 border-b-2 transition-colors flex items-center gap-1 ${
              activeTab === 'resume'
                ? 'border-[#265a7d] text-[#265a7d]'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            Resume Document Preview
          </button>
          <button
            onClick={() => setActiveTab('notes')}
            className={`py-3 border-b-2 transition-colors flex items-center gap-1 ${
              activeTab === 'notes'
                ? 'border-[#265a7d] text-[#265a7d]'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Recruiter Notes & Pipeline
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {activeTab === 'profile' && (
            <>
              {/* Headline / Summary */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Executive Summary
                </h4>
                <p className="text-sm text-slate-800 bg-slate-50 p-3.5 rounded border border-slate-200/80 leading-relaxed">
                  {candidate.resumeHeadline}
                </p>
              </div>

              {/* Verified Primary & Secondary Skills */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Technical Competencies & Skills
                </h4>
                <div className="space-y-2">
                  <div>
                    <span className="text-xs text-slate-500 font-medium mr-2">Core / Primary:</span>
                    <div className="inline-flex flex-wrap gap-1.5">
                      {candidate.primarySkills.map((sk) => (
                        <span
                          key={sk}
                          className="bg-[#EAF2F7] text-[#1E4D6E] font-semibold text-xs px-2.5 py-1 rounded border border-[#C5DCEB]"
                        >
                          {sk}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="text-xs text-slate-500 font-medium mr-2">Secondary / Tools:</span>
                    <div className="inline-flex flex-wrap gap-1.5">
                      {candidate.secondarySkills.map((sk) => (
                        <span
                          key={sk}
                          className="bg-slate-100 text-slate-700 text-xs px-2 py-0.5 rounded border border-slate-200"
                        >
                          {sk}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Work Experience Timeline */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                  Work Experience History
                </h4>
                <div className="space-y-4">
                  {candidate.experienceHistory.map((exp, idx) => (
                    <div key={idx} className="relative pl-5 border-l-2 border-[#265a7d]/30 pb-2">
                      <div className="absolute -left-1.5 top-0.5 w-2.5 h-2.5 rounded-full bg-[#265a7d]"></div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-bold text-slate-900">{exp.role}</span>
                        <span className="text-xs text-slate-500 font-mono">{exp.duration}</span>
                      </div>
                      <div className="text-xs font-semibold text-[#265a7d] mb-1.5">
                        {exp.company}
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {exp.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Projects */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                  Highlighted Projects
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {candidate.projects.map((proj, idx) => (
                    <div key={idx} className="p-3 bg-slate-50 rounded border border-slate-200">
                      <div className="text-xs font-bold text-slate-800 mb-1">{proj.title}</div>
                      <p className="text-xs text-slate-600 mb-2 leading-relaxed">{proj.description}</p>
                      <div className="flex flex-wrap gap-1">
                        {proj.technologies.map((t) => (
                          <span key={t} className="text-[10px] bg-white border border-slate-200 px-1.5 py-0.5 rounded text-slate-600">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education & Pedigree */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Education & Qualifications
                </h4>
                <div className="p-3 bg-slate-50 rounded border border-slate-200 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-slate-900">
                      {candidate.degree} in {candidate.specialization}
                    </div>
                    <div className="text-slate-600">{candidate.college}</div>
                  </div>
                  <div className="text-right">
                    <span className="font-mono font-semibold text-slate-800">Passout: {candidate.yearOfPassing}</span>
                    {candidate.isTier1College && (
                      <div className="text-[10px] text-emerald-700 font-bold uppercase">Tier-1 Institute</div>
                    )}
                  </div>
                </div>
              </div>

              {/* Certifications */}
              {candidate.certifications.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    Certifications & Badges
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {candidate.certifications.map((c) => (
                      <span key={c} className="text-xs bg-amber-50 text-amber-900 border border-amber-200 px-2.5 py-1 rounded flex items-center gap-1.5 font-medium">
                        <Award className="w-3.5 h-3.5 text-amber-600" />
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          {activeTab === 'resume' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between bg-slate-100 p-3 rounded text-xs">
                <span className="font-semibold text-slate-800">Original Resume File: {candidate.name.replace(' ', '_')}_Resume_2026.pdf</span>
                <button
                  onClick={() => alert(`Simulating PDF download for ${candidate.name}`)}
                  className="bg-[#265a7d] text-white px-3 py-1.5 rounded flex items-center gap-1.5 font-medium hover:bg-[#1f4864]"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download Verified PDF
                </button>
              </div>

              {/* Rendered Document View */}
              <div className="p-6 bg-white border border-slate-300 rounded shadow-xs font-sans text-xs space-y-4 text-slate-800">
                <div className="border-b pb-4">
                  <h1 className="text-xl font-bold text-slate-900">{candidate.name}</h1>
                  <p className="text-slate-600">{candidate.designation} · {candidate.currentLocation}</p>
                  <p className="text-slate-500 mt-1 font-mono">{candidate.phone} | {candidate.email}</p>
                </div>

                <div>
                  <h2 className="font-bold text-slate-900 uppercase border-b pb-1 mb-2">Career Overview</h2>
                  <p className="text-slate-700 leading-relaxed">{candidate.summary}</p>
                </div>

                <div>
                  <h2 className="font-bold text-slate-900 uppercase border-b pb-1 mb-2">Experience History</h2>
                  {candidate.experienceHistory.map((e, i) => (
                    <div key={i} className="mb-3">
                      <div className="font-bold">{e.role} — {e.company} ({e.duration})</div>
                      <p className="text-slate-600 mt-1">{e.description}</p>
                    </div>
                  ))}
                </div>

                <div>
                  <h2 className="font-bold text-slate-900 uppercase border-b pb-1 mb-2">Education</h2>
                  <p>{candidate.degree} ({candidate.specialization}) — {candidate.college}, Class of {candidate.yearOfPassing}</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'notes' && (
            <div className="space-y-4">
              {/* Pipeline Stage Tracker */}
              <div className="bg-slate-50 p-4 rounded border border-slate-200">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block mb-2">
                  Recruitment Pipeline Stage
                </label>
                <div className="flex flex-wrap gap-2 text-xs">
                  {['Sourced', 'Screening', 'Technical Round', 'Managerial Interview', 'HR Offer', 'Hired'].map((stage) => (
                    <button
                      key={stage}
                      onClick={() => setPipelineStage(stage)}
                      className={`px-3 py-1.5 rounded font-medium border transition-colors ${
                        pipelineStage === stage
                          ? 'bg-[#265a7d] text-white border-[#265a7d]'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {stage}
                    </button>
                  ))}
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block mb-2">
                  Internal Recruiter Notes
                </label>
                <textarea
                  rows={4}
                  value={recruiterNotes || savedNote}
                  onChange={(e) => setRecruiterNotes(e.target.value)}
                  placeholder="Add evaluation comments, salary negotiation notes, or feedback from technical rounds..."
                  className="w-full border border-slate-300 rounded p-3 text-xs outline-none focus:border-[#265a7d] text-slate-800"
                />
                <button
                  onClick={() => {
                    setSavedNote(recruiterNotes);
                    alert('Notes updated successfully');
                  }}
                  className="mt-2 bg-[#265a7d] text-white px-4 py-1.5 rounded text-xs font-semibold hover:bg-[#1f4864]"
                >
                  Save Internal Note
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="bg-slate-50 border-t border-slate-200 px-6 py-3 flex items-center justify-between text-xs">
          <span className="text-slate-500">
            Last profile verification: 2 days ago by Jobcheck Screening Engine
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 border border-slate-300 rounded text-slate-700 font-medium hover:bg-slate-100"
            >
              Close
            </button>
            <button
              onClick={() => {
                onToggleShortlist(candidate.id);
                alert(`${candidate.name} shortlisted for active job requisition!`);
              }}
              className="px-4 py-2 bg-[#265a7d] text-white rounded font-semibold hover:bg-[#1f4864]"
            >
              Shortlist & Add to Job Requisition
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
