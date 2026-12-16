import React from 'react';
import { Bell, ChevronDown, Check, Sparkles } from 'lucide-react';

interface HeaderProps {
  currentCompany?: string;
  onSelectCompany?: (company: string) => void;
  activeView?: string;
}

export const Header: React.FC<HeaderProps> = ({
  currentCompany = 'DIGIONE',
  onSelectCompany,
  activeView
}) => {
  const [dropdownOpen, setDropdownOpen] = React.useState(false);
  const companies = ['DIGIONE', 'TALENT_PLUS', 'ENTERPRISE_CORP', 'FIRST_MERIDIAN'];

  return (
    <header className="h-14 bg-[#265a7d] text-white flex items-center justify-between px-4 sm:px-6 shadow-sm select-none z-30">
      {/* Brand logo & tagline */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.location.reload()}>
          {/* Authentic Jobcheck Logo mark */}
          <div className="relative w-7 h-7 flex items-center justify-center bg-white/10 rounded-md">
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-white" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 12l5 5L20 6" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2.5 2.5L18 8" opacity="0.6" />
            </svg>
          </div>
          <span className="text-xl font-bold tracking-tight text-white flex items-center gap-1">
            Jobcheck
            <span className="text-[10px] font-medium uppercase tracking-wider bg-white/20 px-1.5 py-0.5 rounded text-teal-100">
              Talent
            </span>
          </span>
        </div>

        {/* View Breadcrumb */}
        {activeView && (
          <div className="hidden md:flex items-center text-xs text-white/70 ml-4 pl-4 border-l border-white/20 gap-1.5">
            <span>Recruitment</span>
            <span>/</span>
            <span className="text-white font-medium">{activeView}</span>
          </div>
        )}
      </div>

      {/* Right controls: Company switcher, notifications, profile */}
      <div className="flex items-center gap-4">
        {/* Company Dropdown */}
        <div className="relative">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-2 bg-[#1c4764] hover:bg-[#183e57] text-white text-xs font-semibold px-3 py-1.5 rounded transition-colors border border-white/15"
          >
            <span>{currentCompany}</span>
            <ChevronDown className="w-3.5 h-3.5 opacity-80" />
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 mt-1.5 w-44 bg-white text-slate-800 rounded-md shadow-lg border border-slate-200 py-1 z-50 text-xs">
              <div className="px-3 py-1.5 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Select Client Workspace
              </div>
              {companies.map((company) => (
                <button
                  key={company}
                  onClick={() => {
                    onSelectCompany?.(company);
                    setDropdownOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 flex items-center justify-between hover:bg-slate-50 transition-colors ${
                    company === currentCompany ? 'font-semibold text-[#265a7d] bg-sky-50/50' : 'text-slate-700'
                  }`}
                >
                  <span>{company}</span>
                  {company === currentCompany && <Check className="w-3.5 h-3.5 text-[#265a7d]" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Live talent pool badge */}
        <div className="hidden lg:flex items-center gap-1.5 text-[11px] text-teal-100 bg-white/10 px-2.5 py-1 rounded">
          <Sparkles className="w-3 h-3 text-amber-300" />
          <span>5,42,000+ Verified Profiles</span>
        </div>

        {/* Notifications */}
        <button 
          aria-label="Notifications"
          className="relative text-white/80 hover:text-white p-1 rounded hover:bg-white/10 transition-colors"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-amber-400 rounded-full"></span>
        </button>

        {/* User Profile Avatar with green presence indicator */}
        <div className="flex items-center gap-2 cursor-pointer group">
          <div className="relative">
            <div className="w-8 h-8 rounded-full bg-teal-800 border-2 border-white/30 flex items-center justify-center text-xs font-bold text-white shadow-sm">
              AD
            </div>
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 border-2 border-[#265a7d] rounded-full"></span>
          </div>
          <div className="hidden sm:block text-left">
            <p className="text-xs font-medium leading-none text-white">Aditya</p>
            <p className="text-[10px] text-teal-100/70 leading-tight">Lead Recruiter</p>
          </div>
        </div>
      </div>
    </header>
  );
};
