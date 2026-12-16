import React from 'react';
import {
  Home,
  Search,
  CheckSquare,
  UploadCloud,
  Database,
  GraduationCap,
  BarChart2,
  LogOut
} from 'lucide-react';

interface SidebarProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
  onLogout?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  onSelectTab,
  onLogout
}) => {
  const navItems = [
    { id: 'home', label: 'Dashboard', icon: Home },
    { id: 'search', label: 'Candidate Search', icon: Search },
    { id: 'pipeline', label: 'Pipeline & Shortlists', icon: CheckSquare },
    { id: 'batch_upload', label: 'Batch Upload', icon: UploadCloud },
    { id: 'database', label: 'Talent Pool', icon: Database },
    { id: 'campus', label: 'Campus Drives', icon: GraduationCap },
    { id: 'analytics', label: 'Reports & Analytics', icon: BarChart2 }
  ];

  return (
    <aside className="w-14 sm:w-16 bg-[#FAF7F2] border-r border-[#E8E2D5] flex flex-col items-center justify-between py-4 select-none shrink-0 z-20">
      <div className="flex flex-col items-center gap-3 w-full">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id || (item.id === 'search' && (currentTab === 'search' || currentTab === 'results'));
          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              title={item.label}
              className={`relative w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                isActive
                  ? 'bg-transparent text-[#265a7d] ring-2 ring-[#265a7d]/20 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-black/5'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : 'stroke-[1.75]'}`} />
              {isActive && (
                <span className="absolute -left-2 sm:-left-3 top-1/2 -translate-y-1/2 w-1.5 h-6 bg-[#265a7d] rounded-r-md"></span>
              )}
            </button>
          );
        })}
      </div>

      {/* Logout button at bottom with reddish accent as in screenshot */}
      <button
        onClick={onLogout}
        title="Logout / Switch Account"
        className="w-10 h-10 rounded-full flex items-center justify-center text-red-500 hover:text-red-700 hover:bg-red-50 transition-colors"
      >
        <LogOut className="w-5 h-5 stroke-[2]" />
      </button>
    </aside>
  );
};
