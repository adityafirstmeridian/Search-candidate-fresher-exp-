import React, { useState, useRef } from 'react';
import { Search, Tag, UploadCloud, Users, ArrowRight, CheckCircle2, Bookmark, Download, FileSpreadsheet } from 'lucide-react';
import { Candidate, SearchFilters } from '../types/candidate';

interface BatchTagSearchProps {
  onSearchWithFilters: (filters: Partial<SearchFilters>) => void;
  onOpenBatchResults: () => void;
  onImportCandidates: (candidates: Candidate[]) => void;
}

export const BatchTagSearch: React.FC<BatchTagSearchProps> = ({
  onSearchWithFilters,
  onOpenBatchResults,
  onImportCandidates
}) => {
  const [selectedTag, setSelectedTag] = useState<string>('');
  const [selectedBatch, setSelectedBatch] = useState<string>('');
  const [importSuccessMsg, setImportSuccessMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const sampleBatches = [
    { id: 'batch-1', name: 'Campus 2024 - South Tech Institutes (NIT/IIIT)', candidateCount: 340, createdDate: 'Oct 2026' },
    { id: 'batch-2', name: 'Hackathon Top 50 Finalists - Cloud & Backend', candidateCount: 50, createdDate: 'Sep 2026' },
    { id: 'batch-3', name: 'Immediate Notice Period Pool (0 - 15 Days)', candidateCount: 180, createdDate: 'Oct 2026' },
    { id: 'batch-4', name: 'Ex-Flipkart / Swiggy / Unicorn Alumni Pool', candidateCount: 95, createdDate: 'Aug 2026' }
  ];

  const popularTags = [
    '#ImmediateJoiner', '#Tier1Engineering', '#FullStackReact',
    '#JavaMicroservices', '#FinTechExperienced', '#DevOpsKubernetes',
    '#DiversityHiring', '#2024Graduates'
  ];

  const handleSelectBatch = (batch: (typeof sampleBatches)[0]) => {
    setSelectedBatch(batch.id);
    if (batch.id === 'batch-3') {
      onSearchWithFilters({ noticePeriods: [0, 15] });
    } else if (batch.id === 'batch-1') {
      onSearchWithFilters({ candidateType: 'freshers', includeFreshers: true, minYearOfPassing: 2024, maxYearOfPassing: 2024, tier1Only: true });
    } else if (batch.id === 'batch-2') {
      onSearchWithFilters({ skills: ['Java', 'Python', 'AWS'] });
    }
    onOpenBatchResults();
  };

  const handleSelectTag = (tag: string) => {
    setSelectedTag(tag);
    if (tag === '#ImmediateJoiner') {
      onSearchWithFilters({ noticePeriods: [0, 15] });
    } else if (tag === '#Tier1Engineering') {
      onSearchWithFilters({ tier1Only: true });
    } else if (tag === '#JavaMicroservices') {
      onSearchWithFilters({ skills: ['Java', 'Spring Boot', 'Microservices'] });
    } else if (tag === '#FullStackReact') {
      onSearchWithFilters({ skills: ['React', 'Node.js'] });
    }
    onOpenBatchResults();
  };

  // Download official CSV template
  const handleDownloadTemplate = () => {
    const csvContent = "data:text/csv;charset=utf-8," + 
      "Name,Designation,CurrentCompany,TotalExperienceYears,CurrentCtcLpa,ExpectedCtcLpa,NoticePeriodDays,CurrentLocation,PrimarySkills,Degree,College,YearOfPassing,Email,Phone,ResumeHeadline,Summary\n" +
      "Aarav Mehta,Senior Java Engineer,Tech Mahindra,4.5,15.0,20.0,15,Pune,Java; Spring Boot; Microservices,B.Tech,COEP Pune,2021,aarav.mehta@example.com,+91 98123 44556,Senior backend engineer with 4.5 yrs building scalable microservices.,Experienced Java backend engineer with strong system design skills.\n" +
      "Neha Gupta,Frontend React Developer,Infosys,2.5,8.0,11.0,30,Bengaluru,React; TypeScript; Tailwind,BCA,Christ University Bengaluru,2023,neha.gupta@example.com,+91 99222 33445,Frontend React Developer with 2.5 yrs expertise in responsive web apps.,Specialized in React UI component architectures.";
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "Jobcheck_Candidate_Import_Template.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Handle file upload and parsing
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      if (!text) return;

      const lines = text.split('\n').filter((l) => l.trim().length > 0);
      const imported: Candidate[] = [];

      // Skip header line (index 0)
      for (let i = 1; i < lines.length; i++) {
        const cols = lines[i].split(',').map((c) => c.trim().replace(/^"(.*)"$/, '$1'));
        if (cols.length >= 2 && cols[0]) {
          const name = cols[0];
          const designation = cols[1] || 'Software Engineer';
          const company = cols[2] || 'Tech Corp';
          const exp = Number(cols[3]) || 2.0;
          const currentCtc = Number(cols[4]) || 8.0;
          const expectedCtc = Number(cols[5]) || 12.0;
          const noticeDays = Number(cols[6]) || 30;
          const location = cols[7] || 'Bengaluru';
          const skillsArr = cols[8] ? cols[8].split(';').map((s) => s.trim()).filter(Boolean) : ['Java', 'React'];
          const degree = cols[9] || 'B.Tech';
          const college = cols[10] || 'Engineering College';
          const passYear = Number(cols[11]) || 2022;
          const email = cols[12] || `${name.toLowerCase().replace(/\s+/g, '.')}@example.com`;
          const phone = cols[13] || '+91 98765 11223';
          const headline = cols[14] || `${designation} with professional experience.`;
          const summary = cols[15] || 'Dedicated professional ready for new opportunities.';

          const newCand: Candidate = {
            id: `template-import-${Date.now()}-${i}`,
            name,
            avatar: '',
            designation,
            currentCompany: company,
            totalExperienceYears: exp,
            currentCtcLpa: currentCtc,
            expectedCtcLpa: expectedCtc,
            noticePeriodDays: noticeDays,
            noticeStatusText: noticeDays === 0 ? 'Immediate Joiner' : `${noticeDays} Days Notice`,
            currentLocation: location,
            preferredLocations: [location, 'Remote'],
            openToRelocate: true,
            workMode: 'Hybrid',
            primarySkills: skillsArr,
            secondarySkills: ['Git', 'Agile', 'Communication'],
            degree,
            specialization: 'Computer Science',
            college,
            isTier1College: college.toLowerCase().includes('iit') || college.toLowerCase().includes('nit') || college.toLowerCase().includes('iiit'),
            yearOfPassing: passYear,
            age: 25,
            minEducationLevel: 'Graduate',
            lastActiveDaysAgo: 1,
            industry: 'Technology & IT',
            email,
            phone,
            resumeHeadline: headline,
            summary,
            experienceHistory: [
              {
                role: designation,
                company,
                duration: '2022 - Present',
                description: 'Delivered high-performance features and maintained production pipelines.'
              }
            ],
            projects: [
              {
                title: 'Core System Optimization',
                technologies: skillsArr.slice(0, 3),
                description: 'Refactored backend data flows improving reliability.'
              }
            ],
            certifications: ['Professional Certification']
          };
          imported.push(newCand);
        }
      }

      if (imported.length > 0) {
        onImportCandidates(imported);
        setImportSuccessMsg(`Successfully imported ${imported.length} candidates from template! They are now searchable.`);
        setTimeout(() => setImportSuccessMsg(null), 5000);
      } else {
        alert('Could not parse candidates. Please ensure you are using the official Jobcheck CSV template.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="flex-1 bg-[#FAF7F2] p-6 sm:p-10 overflow-y-auto">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Intro Banner */}
        <div className="bg-white rounded-lg border border-[#E8E2D5] p-6 shadow-xs">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2.5 bg-[#265a7d]/10 text-[#265a7d] rounded-lg">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Search by Pre-Curated Batch or Sourcing Tag
              </h2>
              <p className="text-xs text-slate-500">
                Rapidly identify talent grouped by campus drive cohorts, talent community tags, or upload custom candidate spreadsheets.
              </p>
            </div>
          </div>
        </div>

        {/* Success Notice */}
        {importSuccessMsg && (
          <div className="p-4 bg-emerald-600 text-white rounded-lg text-xs font-semibold shadow-sm text-center">
            {importSuccessMsg}
          </div>
        )}

        {/* Excel Template & Bulk Upload Section */}
        <div className="bg-white rounded-lg border border-[#E8E2D5] p-6 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
                Add Candidates via Excel / CSV Template
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Download our official template, fill in candidate details, and upload to index them instantly for search.
              </p>
            </div>

            <button
              onClick={handleDownloadTemplate}
              className="px-4 py-2 bg-white hover:bg-slate-50 text-[#265a7d] border border-[#265a7d] rounded text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-2xs self-start"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Excel/CSV Template</span>
            </button>
          </div>

          <div
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-[#DED7C8] hover:border-[#265a7d] rounded-lg p-8 text-center bg-slate-50 hover:bg-emerald-50/20 transition-all cursor-pointer group"
          >
            <UploadCloud className="w-8 h-8 text-slate-400 group-hover:text-[#265a7d] mx-auto mb-2 transition-colors" />
            <h4 className="text-sm font-bold text-slate-800 mb-1">
              Click to upload filled template (.csv, .xlsx)
            </h4>
            <p className="text-xs text-slate-500 mb-3">
              All uploaded candidates will immediately appear in search filters and matching scores.
            </p>
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv, .xlsx, .xls"
              onChange={handleFileUpload}
              className="hidden"
            />
            <button
              type="button"
              className="px-4 py-2 bg-[#265a7d] text-white rounded text-xs font-semibold shadow-2xs"
            >
              Select Spreadsheet File
            </button>
          </div>
        </div>

        {/* Batches Grid */}
        <div className="bg-white rounded-lg border border-[#E8E2D5] p-6 shadow-xs">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-4 flex items-center gap-2">
            <Users className="w-4 h-4 text-[#265a7d]" />
            Active Talent Batches & Cohorts
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {sampleBatches.map((b) => (
              <div
                key={b.id}
                onClick={() => handleSelectBatch(b)}
                className="p-4 rounded-lg border border-slate-200 hover:border-[#265a7d] hover:bg-slate-50 cursor-pointer transition-all shadow-2xs group"
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h4 className="text-sm font-bold text-slate-900 group-hover:text-[#265a7d] transition-colors">
                    {b.name}
                  </h4>
                  <span className="text-xs font-mono font-semibold bg-[#EAF2F7] text-[#1E4D6E] px-2 py-0.5 rounded shrink-0">
                    {b.candidateCount} Profiles
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs text-slate-500 mt-3 pt-2 border-t border-slate-100">
                  <span>Batch created: {b.createdDate}</span>
                  <span className="font-semibold text-[#265a7d] flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                    Explore Batch <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tags Selection */}
        <div className="bg-white rounded-lg border border-[#E8E2D5] p-6 shadow-xs">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3 flex items-center gap-2">
            <Tag className="w-4 h-4 text-[#265a7d]" />
            Search by Recruiter Sourcing Tag
          </h3>
          <p className="text-xs text-slate-500 mb-4">
            Click any talent tag to immediately view matching vetted candidates:
          </p>

          <div className="flex flex-wrap gap-2.5">
            {popularTags.map((t) => (
              <button
                key={t}
                onClick={() => handleSelectTag(t)}
                className="px-3.5 py-2 rounded-md border border-slate-200 bg-slate-50 hover:bg-[#265a7d] hover:text-white hover:border-[#265a7d] text-xs font-semibold text-slate-700 transition-all flex items-center gap-1.5 shadow-2xs"
              >
                <span>{t}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
