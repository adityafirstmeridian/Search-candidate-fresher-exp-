import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  RotateCcw,
  Bookmark,
  ChevronDown,
  X,
  History,
  Star,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Briefcase,
  Users,
  MapPin,
  Sparkles,
  ArrowRight,
  Check,
  Plus,
  SlidersHorizontal,
  Lock
} from 'lucide-react';
import { SearchFilters, SearchFieldConfig } from '../types/candidate';
import {
  DEFAULT_FILTERS,
  POPULAR_SKILLS,
  POPULAR_LOCATIONS,
  POPULAR_DESIGNATIONS,
  POPULAR_COLLEGES,
  MIN_EDUCATION_OPTIONS,
  hasActiveSearchFilters
} from '../data/mockCandidates';
import { FieldSettingsModal } from './FieldSettingsModal';
import { FresherFields } from './FresherFields';

interface SearchPageProps {
  filters: SearchFilters;
  onChangeFilters: (filters: SearchFilters) => void;
  onExecuteSearch: () => void;
  matchingCount: number;
  savedSearches: { id: string; name: string; filters: SearchFilters; count: number; date: string }[];
  onApplySavedSearch: (saved: { id: string; name: string; filters: SearchFilters; count: number; date: string }) => void;
  onSaveCurrentSearch: (name: string) => void;
  activeSubTab: 'profile' | 'batch';
  onChangeSubTab: (tab: 'profile' | 'batch') => void;
}

const INITIAL_FIELD_CONFIGS: SearchFieldConfig[] = [
  {
    id: 'candidateType',
    label: 'Candidate Type',
    isMandatory: true, // CANNOT BE REMOVED BY RECRUITER
    isEnabled: true,
    type: 'segmented',
    description: 'Freshers, Experienced, or Both classification'
  },
  {
    id: 'skills',
    label: 'Skills',
    isMandatory: true, // CANNOT BE REMOVED BY RECRUITER
    isEnabled: true,
    type: 'tags',
    description: 'Core skill matching engine with autocomplete suggestions'
  },
  {
    id: 'minEducation',
    label: 'Minimum Education',
    isMandatory: false,
    isEnabled: true,
    type: 'segmented',
    description: 'Filter candidates by minimum qualification (10th, 12th, ITI, Diploma, Graduate, PG)'
  },
  {
    id: 'colleges',
    label: 'College / Institute',
    isMandatory: false,
    isEnabled: true,
    type: 'tags',
    description: 'Search candidates by university or college campus'
  },
  {
    id: 'age',
    label: 'Age Range',
    isMandatory: false,
    isEnabled: true,
    type: 'range',
    description: 'Filter candidates by age bracket (e.g. 18-30, 25-35)'
  },
  {
    id: 'keywords',
    label: 'Keywords',
    isMandatory: false,
    isEnabled: true,
    type: 'text',
    description: 'Search across candidate bios, headlines, and projects'
  },
  {
    id: 'designation',
    label: 'Designation',
    isMandatory: false,
    isEnabled: true,
    type: 'text',
    description: 'Current or target job title'
  },
  {
    id: 'experience',
    label: 'Experience',
    isMandatory: false,
    isEnabled: true,
    type: 'range',
    description: 'Minimum and maximum years of professional experience'
  },
  {
    id: 'preferredLocations',
    label: 'Preferred Location (Max 4)',
    isMandatory: false,
    isEnabled: true,
    type: 'tags',
    description: 'City hubs and preferred work locations'
  },
  {
    id: 'annualCtc',
    label: 'Annual CTC',
    isMandatory: false,
    isEnabled: true,
    type: 'range',
    description: 'Compensation range in Lakhs (₹ LPA)'
  },
  {
    id: 'noticePeriod',
    label: 'Notice Period',
    isMandatory: false,
    isEnabled: true,
    type: 'select',
    description: 'Immediate joiners, 15 days, 30 days, or 60 days'
  },
  {
    id: 'yearOfPassing',
    label: 'Year of Passing',
    isMandatory: false,
    isEnabled: true,
    type: 'select',
    description: 'Passout graduation year for campus cohorts'
  },
  {
    id: 'workMode',
    label: 'Work Mode (Remote / Hybrid / On-site)',
    isMandatory: false,
    isEnabled: false,
    type: 'select',
    description: 'Preferred work setting (Remote, Hybrid, On-site)'
  },
  {
    id: 'tier1Only',
    label: 'Tier-1 Institutes Only (IIT/NIT/BITS)',
    isMandatory: false,
    isEnabled: false,
    type: 'select',
    description: 'Filter candidates from premier engineering colleges'
  }
];

export const SearchPage: React.FC<SearchPageProps> = ({
  filters,
  onChangeFilters,
  onExecuteSearch,
  matchingCount,
  savedSearches,
  onApplySavedSearch,
  onSaveCurrentSearch,
  activeSubTab,
  onChangeSubTab
}) => {
  // Field settings configuration state (loaded from localStorage or defaults)
  const [fieldConfigs, setFieldConfigs] = useState<SearchFieldConfig[]>(() => {
    try {
      const saved = localStorage.getItem('jobcheck_field_configs');
      if (saved) {
        const parsed = JSON.parse(saved);
        // Ensure mandatory flags are strictly preserved
        return parsed.map((item: SearchFieldConfig) => {
          if (item.id === 'skills' || item.id === 'candidateType') {
            return { ...item, isMandatory: true, isEnabled: true };
          }
          return item;
        });
      }
    } catch (e) {
      // fallback
    }
    return INITIAL_FIELD_CONFIGS;
  });

  const [fieldSettingsOpen, setFieldSettingsOpen] = useState(false);

  // Sync field configs to local storage
  const updateFieldConfigs = (newConfigs: SearchFieldConfig[]) => {
    setFieldConfigs(newConfigs);
    try {
      localStorage.setItem('jobcheck_field_configs', JSON.stringify(newConfigs));
    } catch (e) {
      // ignore
    }
  };

  // Helper to check if a specific field is active
  const isFieldEnabled = (id: string) => {
    const f = fieldConfigs.find((c) => c.id === id);
    return f ? f.isEnabled : false;
  };

  // Toggle field visibility: strictly disallows toggling mandatory fields
  const handleToggleField = (fieldId: string) => {
    const field = fieldConfigs.find((f) => f.id === fieldId);
    if (!field || field.isMandatory) {
      // Mandatory fields cannot be disabled or removed!
      return;
    }

    const updated = fieldConfigs.map((f) => {
      if (f.id === fieldId) {
        return { ...f, isEnabled: !f.isEnabled };
      }
      return f;
    });

    updateFieldConfigs(updated);

    // If disabling a field, safely clear that filter property
    if (field.isEnabled) {
      if (fieldId === 'noticePeriod') {
        onChangeFilters({ ...filters, noticePeriods: [] });
      } else if (fieldId === 'keywords') {
        onChangeFilters({ ...filters, keywords: '' });
      } else if (fieldId === 'designation') {
        onChangeFilters({ ...filters, designations: [] });
      } else if (fieldId === 'experience') {
        onChangeFilters({ ...filters, minExperience: '', maxExperience: '' });
      } else if (fieldId === 'preferredLocations') {
        onChangeFilters({ ...filters, preferredLocations: [] });
      } else if (fieldId === 'annualCtc') {
        onChangeFilters({ ...filters, minCtc: '', maxCtc: '' });
      } else if (fieldId === 'minEducation') {
        onChangeFilters({ ...filters, minEducation: '' });
      } else if (fieldId === 'colleges') {
        onChangeFilters({ ...filters, colleges: [] });
      } else if (fieldId === 'age') {
        onChangeFilters({ ...filters, minAge: '', maxAge: '' });
      } else if (fieldId === 'yearOfPassing') {
        onChangeFilters({ ...filters, minYearOfPassing: '', maxYearOfPassing: '' });
      } else if (fieldId === 'workMode') {
        onChangeFilters({ ...filters, workModes: [] });
      } else if (fieldId === 'tier1Only') {
        onChangeFilters({ ...filters, tier1Only: false });
      } else if (field.isCustom) {
        const remainingCustom = { ...(filters.customFields || {}) };
        delete remainingCustom[field.label];
        onChangeFilters({ ...filters, customFields: remainingCustom });
      }
    }
  };

  // Recruiter adds a new custom field
  const handleAddCustomField = (newField: SearchFieldConfig) => {
    const updated = [...fieldConfigs, newField];
    updateFieldConfigs(updated);
  };

  // Recruiter deletes a custom field
  const handleDeleteCustomField = (fieldId: string) => {
    const fieldToDelete = fieldConfigs.find((f) => f.id === fieldId);
    const updated = fieldConfigs.filter((f) => f.id !== fieldId);
    updateFieldConfigs(updated);

    if (fieldToDelete && fieldToDelete.label && filters.customFields) {
      const remainingCustom = { ...filters.customFields };
      delete remainingCustom[fieldToDelete.label];
      onChangeFilters({ ...filters, customFields: remainingCustom });
    }
  };

  // Reset to default layout
  const handleResetDefaults = () => {
    updateFieldConfigs(INITIAL_FIELD_CONFIGS);
  };

  // Input helpers for tags
  const [skillInput, setSkillInput] = useState('');
  const [locationInput, setLocationInput] = useState('');
  const [designationInput, setDesignationInput] = useState('');
  const [collegeInput, setCollegeInput] = useState('');

  // Dropdown suggestions state
  const [showSkillDropdown, setShowSkillDropdown] = useState(false);
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);
  const [showDesignationDropdown, setShowDesignationDropdown] = useState(false);
  const [showCollegeDropdown, setShowCollegeDropdown] = useState(false);
  const [showYearDropdown, setShowYearDropdown] = useState(false);
  const [showFresherMoreFilters, setShowFresherMoreFilters] = useState(false);

  // Tabs on right panel
  const [rightTab, setRightTab] = useState<'recent' | 'saved'>('recent');
  const [currentPageNum, setCurrentPageNum] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState('10');

  // Save modal
  const [saveModalOpen, setSaveModalOpen] = useState(false);
  const [saveQueryName, setSaveQueryName] = useState('');

  const skillRef = useRef<HTMLDivElement>(null);
  const locationRef = useRef<HTMLDivElement>(null);
  const designationRef = useRef<HTMLDivElement>(null);
  const collegeRef = useRef<HTMLDivElement>(null);
  const yearRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (skillRef.current && !skillRef.current.contains(event.target as Node)) {
        setShowSkillDropdown(false);
      }
      if (locationRef.current && !locationRef.current.contains(event.target as Node)) {
        setShowLocationDropdown(false);
      }
      if (designationRef.current && !designationRef.current.contains(event.target as Node)) {
        setShowDesignationDropdown(false);
      }
      if (collegeRef.current && !collegeRef.current.contains(event.target as Node)) {
        setShowCollegeDropdown(false);
      }
      if (yearRef.current && !yearRef.current.contains(event.target as Node)) {
        setShowYearDropdown(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Sample recent search queries for Experience mode
  const [recentSearches] = useState([
    {
      id: 'rec-1',
      skills: 'Java, Spring Boot',
      location: 'Bengaluru, Pune',
      experience: '3 - 6 yrs',
      annualCtc: '12 - 24 LPA',
      candidateType: 'experience' as const,
      notice: '≤ 30 Days',
      filters: {
        ...DEFAULT_FILTERS,
        candidateType: 'experience' as const,
        skills: ['Java', 'Spring Boot'],
        preferredLocations: ['Bengaluru', 'Pune'],
        minExperience: 3,
        maxExperience: 6,
        minCtc: 12,
        maxCtc: 24,
        noticePeriods: [0, 15, 30]
      }
    },
    {
      id: 'rec-2',
      skills: 'JavaScript, React',
      location: 'Bengaluru, Remote',
      experience: '2 - 5 yrs',
      annualCtc: '10 - 20 LPA',
      candidateType: 'both' as const,
      notice: 'Immediate',
      filters: {
        ...DEFAULT_FILTERS,
        candidateType: 'both' as const,
        skills: ['React', 'JavaScript'],
        preferredLocations: ['Bengaluru', 'Remote'],
        minExperience: 2,
        maxExperience: 5,
        minCtc: 10,
        maxCtc: 20,
        noticePeriods: [0]
      }
    },
    {
      id: 'rec-3',
      skills: 'Python, FastAPI, AWS',
      location: 'Hyderabad',
      experience: '4 - 8 yrs',
      annualCtc: '18 - 32 LPA',
      candidateType: 'experience' as const,
      notice: '≤ 15 Days',
      filters: {
        ...DEFAULT_FILTERS,
        candidateType: 'experience' as const,
        skills: ['Python', 'AWS'],
        preferredLocations: ['Hyderabad'],
        minExperience: 4,
        maxExperience: 8,
        minCtc: 18,
        maxCtc: 32,
        noticePeriods: [0, 15]
      }
    },
    {
      id: 'rec-4',
      skills: 'DevOps, Kubernetes, AWS',
      location: 'Pune, Mumbai',
      experience: '5 - 9 yrs',
      annualCtc: '20 - 35 LPA',
      candidateType: 'experience' as const,
      notice: '≤ 30 Days',
      filters: {
        ...DEFAULT_FILTERS,
        candidateType: 'experience' as const,
        skills: ['AWS', 'Kubernetes'],
        preferredLocations: ['Pune', 'Mumbai'],
        minExperience: 5,
        maxExperience: 9,
        minCtc: 20,
        maxCtc: 35,
        noticePeriods: [0, 15, 30]
      }
    }
  ]);

  // Sample recent search queries for Freshers mode
  const [fresherRecentSearches] = useState([
    {
      id: 'frec-1',
      location: 'Bengaluru, Pune',
      qualification: 'UG',
      specialization: 'B.Tech Computer Science',
      yearOfPassing: '2025, 2026',
      college: 'RV College of Engineering, PES University',
      jobPreference: 'Full-time',
      filters: {
        ...DEFAULT_FILTERS,
        candidateType: 'freshers' as const,
        preferredLocations: ['Bengaluru', 'Pune'],
        minEducations: ['UG'],
        specializations: ['B.Tech Computer Science'],
        yearsOfPassing: [2025, 2026],
        colleges: ['RV College of Engineering', 'PES University'],
        employmentTypes: ['Full-time']
      }
    },
    {
      id: 'frec-2',
      location: 'Hyderabad, Chennai',
      qualification: 'PG',
      specialization: 'MCA, M.Sc. Data Science',
      yearOfPassing: '2025, 2027',
      college: 'Manipal Academy of Higher Education',
      jobPreference: 'Full-time',
      filters: {
        ...DEFAULT_FILTERS,
        candidateType: 'freshers' as const,
        preferredLocations: ['Hyderabad', 'Chennai'],
        minEducations: ['PG'],
        specializations: ['MCA', 'M.Sc. Data Science'],
        yearsOfPassing: [2025, 2027],
        colleges: ['Manipal Academy of Higher Education'],
        employmentTypes: ['Full-time']
      }
    },
    {
      id: 'frec-3',
      location: 'Delhi, Gurugram, Noida',
      qualification: 'UG, PG',
      specialization: 'BBA, MBA Marketing, MBA HR',
      yearOfPassing: '2024, 2025',
      college: 'Delhi University, Amity University',
      jobPreference: 'Full-time, Internship',
      filters: {
        ...DEFAULT_FILTERS,
        candidateType: 'freshers' as const,
        preferredLocations: ['Delhi', 'Gurugram', 'Noida'],
        minEducations: ['UG', 'PG'],
        specializations: ['BBA', 'MBA Marketing', 'MBA HR'],
        yearsOfPassing: [2024, 2025],
        colleges: ['Delhi University', 'Amity University'],
        employmentTypes: ['Full-time', 'Internship']
      }
    },
    {
      id: 'frec-4',
      location: 'Bengaluru, Mysuru',
      qualification: 'Diploma, ITI',
      specialization: 'Mechanical Engineering, Electrical Engineering',
      yearOfPassing: '2024, 2026',
      college: 'Government Polytechnic Bengaluru, ITI Bengaluru',
      jobPreference: 'Full-time, Part-time',
      filters: {
        ...DEFAULT_FILTERS,
        candidateType: 'freshers' as const,
        preferredLocations: ['Bengaluru', 'Mysuru'],
        minEducations: ['Diploma', 'ITI'],
        specializations: ['Mechanical Engineering', 'Electrical Engineering'],
        yearsOfPassing: [2024, 2026],
        colleges: ['Government Polytechnic Bengaluru', 'ITI Bengaluru'],
        employmentTypes: ['Full-time', 'Part-time']
      }
    }
  ]);

  // Skill tag add/remove
  const handleAddSkill = (skill: string) => {
    const trimmed = skill.trim();
    if (trimmed && !filters.skills.includes(trimmed)) {
      onChangeFilters({
        ...filters,
        skills: [...filters.skills, trimmed]
      });
      setSkillInput('');
      setShowSkillDropdown(false);
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    onChangeFilters({
      ...filters,
      skills: filters.skills.filter((s) => s !== skillToRemove)
    });
  };

  // Location tag add/remove
  const handleAddLocation = (loc: string) => {
    const trimmed = loc.trim();
    if (trimmed && !filters.preferredLocations.includes(trimmed)) {
      onChangeFilters({
        ...filters,
        preferredLocations: [...filters.preferredLocations, trimmed]
      });
      setLocationInput('');
      setShowLocationDropdown(false);
    }
  };

  const handleRemoveLocation = (locToRemove: string) => {
    onChangeFilters({
      ...filters,
      preferredLocations: filters.preferredLocations.filter((l) => l !== locToRemove)
    });
  };

  // Designation multi-tag add/remove
  const handleSelectDesignation = (desig: string) => {
    const trimmed = desig.trim();
    if (trimmed && !filters.designations.includes(trimmed)) {
      onChangeFilters({
        ...filters,
        designations: [...filters.designations, trimmed]
      });
      setDesignationInput('');
      setShowDesignationDropdown(false);
    }
  };

  const handleRemoveDesignation = (desigToRemove: string) => {
    onChangeFilters({
      ...filters,
      designations: filters.designations.filter((d) => d !== desigToRemove)
    });
  };

  const handleClear = () => {
    onChangeFilters(DEFAULT_FILTERS);
  };

  // Filter suggestion lists based on active user typing
  const filteredSkillSuggestions = POPULAR_SKILLS.filter(
    (s) => !filters.skills.includes(s) && (skillInput === '' || s.toLowerCase().includes(skillInput.toLowerCase()))
  );

  const filteredLocationSuggestions = POPULAR_LOCATIONS.filter(
    (l) => !filters.preferredLocations.includes(l) && (locationInput === '' || l.toLowerCase().includes(locationInput.toLowerCase()))
  );

  const filteredDesignationSuggestions = POPULAR_DESIGNATIONS.filter(
    (d) => !filters.designations.includes(d) && (designationInput === '' || d.toLowerCase().includes(designationInput.toLowerCase()))
  );

  const activeFieldsCount = fieldConfigs.filter((f) => f.isEnabled).length;

  const fresherMoreFiltersCount =
    (filters.skills.length > 0 ? 1 : 0) +
    (filters.keywords.trim() ? 1 : 0) +
    (filters.designations.length > 0 ? 1 : 0) +
    (filters.minCtc !== '' || filters.maxCtc !== '' ? 1 : 0) +
    (filters.candidateName?.trim() ? 1 : 0) +
    (filters.tier1Only ? 1 : 0);

  const preferredLocationSection = (
    <div ref={locationRef} className="relative">
      <div className="flex items-center justify-between mb-1.5">
        <label className="text-sm font-semibold text-slate-700">
          Preferred Location
        </label>
        <span className="text-[11px] text-slate-400">
          {filters.preferredLocations.length} Selected
        </span>
      </div>

      <div
        onClick={() => setShowLocationDropdown(true)}
        className="border border-[#DED7C8] rounded-md bg-white p-2 focus-within:border-[#265a7d] focus-within:ring-1 focus-within:ring-[#265a7d]/20 transition-all cursor-text"
      >
        {filters.preferredLocations.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-1.5">
            {filters.preferredLocations.map((loc) => (
              <span
                key={loc}
                className="inline-flex items-center gap-1 text-xs bg-amber-50 text-amber-900 font-medium px-2 py-0.5 rounded border border-amber-200"
              >
                <MapPin className="w-3 h-3 text-amber-600" />
                {loc}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRemoveLocation(loc);
                  }}
                  className="hover:text-red-600"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        )}
        <div className="flex items-center gap-2">
          <Search className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            type="text"
            value={locationInput}
            onChange={(e) => {
              setLocationInput(e.target.value);
              setShowLocationDropdown(true);
            }}
            onFocus={() => setShowLocationDropdown(true)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleAddLocation(locationInput);
              }
            }}
            placeholder={
              filters.preferredLocations.length === 0
                ? 'Add Preferred Location (e.g. Bengaluru, Pune, Hyderabad)'
                : 'Add another location...'
            }
            className="w-full text-sm outline-none text-slate-800 placeholder:text-slate-400"
          />
          <ChevronDown
            onClick={(e) => {
              e.stopPropagation();
              setShowLocationDropdown(!showLocationDropdown);
            }}
            className={`w-4 h-4 text-slate-400 shrink-0 cursor-pointer transition-transform ${
              showLocationDropdown ? 'rotate-180 text-[#265a7d]' : ''
            }`}
          />
        </div>
      </div>

      {/* Location Suggestions Dropdown */}
      {showLocationDropdown && filteredLocationSuggestions.length > 0 && (
        <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-[#DED7C8] rounded-md shadow-lg z-30 max-h-48 overflow-y-auto py-1">
          <div className="px-3 py-1 text-[11px] font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-100">
            Popular Tech Hubs
          </div>
          {filteredLocationSuggestions.map((loc) => (
            <button
              key={loc}
              type="button"
              onClick={() => handleAddLocation(loc)}
              className="w-full text-left px-3 py-1.5 text-xs text-slate-700 hover:bg-[#FAF7F2] hover:text-[#265a7d] hover:font-medium flex items-center justify-between transition-colors"
            >
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3 h-3 text-slate-400" /> {loc}
              </span>
              <Plus className="w-3 h-3 opacity-60" />
            </button>
          ))}
        </div>
      )}
    </div>
  );

  const secondaryFields = (
    <>
      {/* 2. * Skills with Autocomplete Suggestions */}
      {isFieldEnabled('skills') && (
        <div ref={skillRef} className="relative">
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-sm font-semibold text-slate-700 flex items-center gap-1">
              {filters.candidateType !== 'freshers' && <span className="text-red-500 font-bold">*</span>} Skills
              {filters.candidateType !== 'freshers' && (
                <span title="Mandatory field - cannot be removed">
                  <Lock className="w-3 h-3 text-slate-400" />
                </span>
              )}
            </label>
            <span className="text-[11px] text-slate-400">Type or pick suggestions</span>
          </div>

          <div
            onClick={() => setShowSkillDropdown(true)}
            className="border border-[#DED7C8] rounded-md bg-white p-2 focus-within:border-[#265a7d] focus-within:ring-1 focus-within:ring-[#265a7d]/20 transition-all cursor-text"
          >
            {filters.skills.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mb-1.5">
                {filters.skills.map((s) => (
                  <span
                    key={s}
                    className="inline-flex items-center gap-1 text-xs bg-[#EAF2F7] text-[#1E4D6E] font-medium px-2 py-0.5 rounded border border-[#C5DCEB]"
                  >
                    {s}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRemoveSkill(s);
                      }}
                      className="hover:text-red-600"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}
            <div className="flex items-center gap-2">
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                type="text"
                value={skillInput}
                onChange={(e) => {
                  setSkillInput(e.target.value);
                  setShowSkillDropdown(true);
                }}
                onFocus={() => setShowSkillDropdown(true)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddSkill(skillInput);
                  }
                }}
                placeholder={
                  filters.skills.length === 0
                    ? "Example: Java, JEE, Springboot (press Enter or pick below)"
                    : "Add another skill..."
                }
                className="w-full text-sm outline-none text-slate-800 placeholder:text-slate-400"
              />
              <ChevronDown
                onClick={(e) => {
                  e.stopPropagation();
                  setShowSkillDropdown(!showSkillDropdown);
                }}
                className={`w-4 h-4 text-slate-400 shrink-0 cursor-pointer transition-transform ${
                  showSkillDropdown ? 'rotate-180 text-[#265a7d]' : ''
                }`}
              />
            </div>
          </div>

          {/* Skills Dropdown Popover */}
          {showSkillDropdown && filteredSkillSuggestions.length > 0 && (
            <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-[#DED7C8] rounded-md shadow-lg z-30 max-h-48 overflow-y-auto py-1">
              <div className="px-3 py-1 text-[11px] font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                Suggested Skills
              </div>
              {filteredSkillSuggestions.map((skill) => (
                <button
                  key={skill}
                  type="button"
                  onClick={() => handleAddSkill(skill)}
                  className="w-full text-left px-3 py-1.5 text-xs text-slate-700 hover:bg-[#FAF7F2] hover:text-[#265a7d] hover:font-medium flex items-center justify-between transition-colors"
                >
                  <span>{skill}</span>
                  <Plus className="w-3 h-3 opacity-60" />
                </button>
              ))}
            </div>
          )}

          {/* Quick One-Click Skill Pills */}
          <div className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-500 flex-wrap">
            <span className="text-[11px] text-slate-400">Popular:</span>
            {['Java', 'React', 'Python', 'Spring Boot', 'AWS']
              .filter((s) => !filters.skills.includes(s))
              .slice(0, 4)
              .map((sk) => (
                <button
                  key={sk}
                  type="button"
                  onClick={() => handleAddSkill(sk)}
                  className="text-[11px] px-2 py-0.5 rounded bg-white hover:bg-slate-100 text-slate-600 border border-[#DED7C8] transition-colors"
                >
                  + {sk}
                </button>
              ))}
          </div>
        </div>
      )}

      {/* 3. Keywords (Optional - can be toggled in settings) */}
      {isFieldEnabled('keywords') && (
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">
            Keywords
          </label>
          <div className="flex items-center gap-2 border border-[#DED7C8] rounded-md px-3 py-2 bg-white focus-within:border-[#265a7d] focus-within:ring-1 focus-within:ring-[#265a7d]/20 transition-all">
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              type="text"
              value={filters.keywords}
              onChange={(e) => onChangeFilters({ ...filters, keywords: e.target.value })}
              placeholder="Example: Mobile, Lenovo, ISP, Microservices"
              className="w-full text-sm outline-none text-slate-800 placeholder:text-slate-400"
            />
            {filters.keywords ? (
              <button
                type="button"
                onClick={() => onChangeFilters({ ...filters, keywords: '' })}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            ) : (
              <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
            )}
          </div>
        </div>
      )}

      {/* 4. Designation (Multi-select) */}
      {isFieldEnabled('designation') && (
        <div ref={designationRef} className="relative">
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-sm font-semibold text-slate-700">
              Designation
            </label>
            {filters.designations.length > 0 && (
              <span className="text-[11px] text-slate-400">
                {filters.designations.length} Selected
              </span>
            )}
          </div>
          <div
            onClick={() => setShowDesignationDropdown(true)}
            className="border border-[#DED7C8] rounded-md bg-white p-2 focus-within:border-[#265a7d] focus-within:ring-1 focus-within:ring-[#265a7d]/20 transition-all cursor-text"
          >
            {filters.designations.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mb-1.5">
                {filters.designations.map((d) => (
                  <span
                    key={d}
                    className="inline-flex items-center gap-1 text-xs bg-slate-100 text-slate-800 font-medium px-2 py-0.5 rounded border border-slate-200"
                  >
                    {d}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRemoveDesignation(d);
                      }}
                      className="hover:text-red-600"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}
            <div className="flex items-center gap-2">
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                type="text"
                value={designationInput}
                onChange={(e) => {
                  setDesignationInput(e.target.value);
                  setShowDesignationDropdown(true);
                }}
                onFocus={() => setShowDesignationDropdown(true)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && designationInput.trim()) {
                    e.preventDefault();
                    handleSelectDesignation(designationInput);
                  }
                }}
                placeholder={
                  filters.designations.length === 0
                    ? 'Software Developer, Account Manager, HR Executive'
                    : 'Add another designation...'
                }
                className="w-full text-sm outline-none text-slate-800 placeholder:text-slate-400"
              />
              <ChevronDown
                onClick={(e) => {
                  e.stopPropagation();
                  setShowDesignationDropdown(!showDesignationDropdown);
                }}
                className={`w-4 h-4 text-slate-400 shrink-0 cursor-pointer transition-transform ${
                  showDesignationDropdown ? 'rotate-180 text-[#265a7d]' : ''
                }`}
              />
            </div>
          </div>

          {/* Designation Suggestions Dropdown */}
          {showDesignationDropdown && filteredDesignationSuggestions.length > 0 && (
            <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-[#DED7C8] rounded-md shadow-lg z-30 max-h-48 overflow-y-auto py-1">
              <div className="px-3 py-1 text-[11px] font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                Common Roles
              </div>
              {filteredDesignationSuggestions.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => handleSelectDesignation(d)}
                  className="w-full text-left px-3 py-1.5 text-xs text-slate-700 hover:bg-[#FAF7F2] hover:text-[#265a7d] hover:font-medium flex items-center justify-between transition-colors"
                >
                  <span>{d}</span>
                  <Plus className="w-3 h-3 opacity-60" />
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 5. Experience (Min to Max) (Optional) */}
      {isFieldEnabled('experience') && filters.candidateType !== 'freshers' && (
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-sm font-semibold text-slate-700">
              Experience
            </label>
            <span className="text-[11px] text-slate-400">Years</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative flex-1">
              <input
                type="number"
                min="0"
                max="30"
                value={filters.minExperience}
                onChange={(e) =>
                  onChangeFilters({
                    ...filters,
                    minExperience: e.target.value === '' ? '' : Number(e.target.value)
                  })
                }
                placeholder="Minimum"
                className="w-full border border-[#DED7C8] rounded-md px-3 py-2 text-sm bg-white text-slate-800 placeholder:text-slate-400 outline-none focus:border-[#265a7d] focus:ring-1 focus:ring-[#265a7d]/20 transition-all"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 pointer-events-none">
                Yrs
              </span>
            </div>
            <span className="text-xs text-slate-500 font-medium">to</span>
            <div className="relative flex-1">
              <input
                type="number"
                min="0"
                max="30"
                value={filters.maxExperience}
                onChange={(e) =>
                  onChangeFilters({
                    ...filters,
                    maxExperience: e.target.value === '' ? '' : Number(e.target.value)
                  })
                }
                placeholder="Maximum"
                className="w-full border border-[#DED7C8] rounded-md px-3 py-2 text-sm bg-white text-slate-800 placeholder:text-slate-400 outline-none focus:border-[#265a7d] focus:ring-1 focus:ring-[#265a7d]/20 transition-all"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 pointer-events-none">
                Yrs
              </span>
            </div>
          </div>
        </div>
      )}

      {/* 6. Preferred Location (Max 4) (Shown here for Experience; shown after Job Preferences for Freshers) */}
      {filters.candidateType !== 'freshers' && isFieldEnabled('preferredLocations') && preferredLocationSection}

      {/* 7. Annual CTC (Optional) */}
      {isFieldEnabled('annualCtc') && (
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">
            Annual CTC
          </label>
          <div className="flex items-center gap-3">
            <div className="relative flex-1">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400">
                ₹
              </span>
              <input
                type="number"
                min="0"
                step="0.5"
                value={filters.minCtc}
                onChange={(e) =>
                  onChangeFilters({
                    ...filters,
                    minCtc: e.target.value === '' ? '' : Number(e.target.value)
                  })
                }
                placeholder="Minimum"
                className="w-full pl-7 pr-10 py-2 border border-[#DED7C8] rounded-md text-sm bg-white text-slate-800 placeholder:text-slate-400 outline-none focus:border-[#265a7d] focus:ring-1 focus:ring-[#265a7d]/20 transition-all"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 pointer-events-none">
                LPA
              </span>
            </div>
            <span className="text-xs text-slate-500 font-medium">to</span>
            <div className="relative flex-1">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400">
                ₹
              </span>
              <input
                type="number"
                min="0"
                step="0.5"
                value={filters.maxCtc}
                onChange={(e) =>
                  onChangeFilters({
                    ...filters,
                    maxCtc: e.target.value === '' ? '' : Number(e.target.value)
                  })
                }
                placeholder="Maximum"
                className="w-full pl-7 pr-10 py-2 border border-[#DED7C8] rounded-md text-sm bg-white text-slate-800 placeholder:text-slate-400 outline-none focus:border-[#265a7d] focus:ring-1 focus:ring-[#265a7d]/20 transition-all"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 pointer-events-none">
                LPA
              </span>
            </div>
          </div>
        </div>
      )}

      {/* 8. Notice Period (Multi-select, hidden for Freshers) */}
      {filters.candidateType !== 'freshers' && isFieldEnabled('noticePeriod') && (
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-sm font-semibold text-slate-700">
              Notice Period
            </label>
            <span className="text-[10px] text-slate-400">Select one or more</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { label: 'Immediate Joiner', days: 0 },
              { label: '≤ 15 Days', days: 15 },
              { label: '≤ 30 Days', days: 30 },
              { label: '≤ 60 Days', days: 60 },
              { label: '≤ 90 Days', days: 90 }
            ].map((item) => {
              const active = filters.noticePeriods.includes(item.days);
              return (
                <button
                  key={item.days}
                  type="button"
                  onClick={() => {
                    const next = active
                      ? filters.noticePeriods.filter((d) => d !== item.days)
                      : [...filters.noticePeriods, item.days];
                    onChangeFilters({ ...filters, noticePeriods: next });
                  }}
                  className={`text-xs px-3 py-1.5 rounded border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#265a7d] text-white border-[#265a7d] font-semibold'
                      : 'bg-white text-slate-600 border-[#DED7C8] hover:border-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 9. Year of Passing (Experienced, multi-select) / Search by Name (Freshers) */}
      {filters.candidateType === 'freshers' ? (
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">
            Search by Name
          </label>
          <div className="flex items-center gap-2 border border-[#DED7C8] rounded-md px-3 py-2 bg-white focus-within:border-[#265a7d] focus-within:ring-1 focus-within:ring-[#265a7d]/20 transition-all">
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              type="text"
              value={filters.candidateName || ''}
              onChange={(e) => onChangeFilters({ ...filters, candidateName: e.target.value })}
              placeholder="Enter candidate name(s) separated by commas..."
              className="w-full text-sm outline-none text-slate-800 placeholder:text-slate-400"
            />
            {filters.candidateName && (
              <button
                type="button"
                onClick={() => onChangeFilters({ ...filters, candidateName: '' })}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      ) : (
        isFieldEnabled('yearOfPassing') && (() => {
          const selectedYears: number[] =
            filters.yearsOfPassing && filters.yearsOfPassing.length > 0
              ? filters.yearsOfPassing
              : typeof filters.minYearOfPassing === 'number'
              ? [filters.minYearOfPassing]
              : [];
          const toggleExpYear = (yr: number) => {
            const exists = selectedYears.includes(yr);
            const next = exists ? selectedYears.filter((y) => y !== yr) : [...selectedYears, yr];
            onChangeFilters({
              ...filters,
              yearsOfPassing: next,
              minYearOfPassing: '',
              maxYearOfPassing: ''
            });
          };
          return (
            <div ref={yearRef} className="relative">
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-sm font-semibold text-slate-700">
                  Year of Passing
                </label>
                {selectedYears.length > 0 && (
                  <span className="text-[11px] text-slate-400">{selectedYears.length} Selected</span>
                )}
              </div>
              <div
                onClick={() => setShowYearDropdown((prev) => !prev)}
                className="border border-[#DED7C8] rounded-md bg-white px-3 py-2 min-h-[38px] flex items-center justify-between gap-2 cursor-pointer"
              >
                {selectedYears.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {selectedYears.map((yr) => (
                      <span
                        key={yr}
                        className="inline-flex items-center gap-1 text-xs bg-[#EAF2F7] text-[#1E4D6E] font-medium px-2 py-0.5 rounded border border-[#C5DCEB]"
                      >
                        {yr}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleExpYear(yr);
                          }}
                          className="hover:text-red-600"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                ) : (
                  <span className="text-sm text-slate-400">Select Year(s) of Pass out</span>
                )}
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
                    showYearDropdown ? 'rotate-180 text-[#265a7d]' : ''
                  }`}
                />
              </div>

              {showYearDropdown && (
                <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-[#DED7C8] rounded-md shadow-lg z-30 max-h-48 overflow-y-auto py-1">
                  {[2030, 2029, 2028, 2027, 2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017].map((yr) => {
                    const checked = selectedYears.includes(yr);
                    return (
                      <button
                        key={yr}
                        type="button"
                        onClick={() => toggleExpYear(yr)}
                        className={`w-full text-left px-3 py-1.5 text-xs flex items-center justify-between transition-colors ${
                          checked
                            ? 'bg-[#EAF2F7]/70 text-[#1E4D6E] font-semibold'
                            : 'text-slate-700 hover:bg-[#FAF7F2] hover:text-[#265a7d]'
                        }`}
                      >
                        <span>{yr}</span>
                        {checked && <Check className="w-3.5 h-3.5 text-[#265a7d]" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })()
      )}

      {/* 10. Work Mode (Built-in extra field, hidden for Freshers) */}
      {filters.candidateType !== 'freshers' && isFieldEnabled('workMode') && (
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">
            Work Mode
          </label>
          <div className="flex items-center gap-2">
            {['Remote', 'Hybrid', 'On-site'].map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => {
                  const exists = filters.workModes.includes(mode);
                  const updated = exists
                    ? filters.workModes.filter((m) => m !== mode)
                    : [...filters.workModes, mode];
                  onChangeFilters({ ...filters, workModes: updated });
                }}
                className={`text-xs px-3 py-1.5 rounded border transition-colors ${
                  filters.workModes.includes(mode)
                    ? 'bg-[#265a7d] text-white border-[#265a7d] font-semibold'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 11. Tier 1 Pedigree (Built-in extra field) */}
      {isFieldEnabled('tier1Only') && (
        <div className="p-3 bg-white border border-[#DED7C8] rounded-md flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-800">
            Target Premier Institutes Only (IIT/NIT/BITS)
          </span>
          <input
            type="checkbox"
            checked={filters.tier1Only}
            onChange={(e) => onChangeFilters({ ...filters, tier1Only: e.target.checked })}
            className="rounded text-[#265a7d] focus:ring-[#265a7d] w-4 h-4 cursor-pointer"
          />
        </div>
      )}

      {/* 12. DYNAMIC RECRUITER GENERATED CUSTOM FIELDS */}
      {fieldConfigs
        .filter((f) => f.isCustom && f.isEnabled)
        .map((field) => (
          <div key={field.id} className="p-3 bg-white/70 border border-amber-200 rounded-md space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <Sparkles className="w-3 h-3 text-amber-500" />
                {field.label}
              </label>
              <span className="text-[10px] bg-amber-50 text-amber-800 border border-amber-200 px-1.5 py-0.2 rounded font-mono">
                Custom Field
              </span>
            </div>

            {field.type === 'select' && field.options && field.options.length > 0 ? (
              <select
                value={filters.customFields?.[field.label] || ''}
                onChange={(e) => {
                  const val = e.target.value;
                  onChangeFilters({
                    ...filters,
                    customFields: {
                      ...(filters.customFields || {}),
                      [field.label]: val
                    }
                  });
                }}
                className="w-full border border-[#DED7C8] rounded-md px-3 py-2 text-sm bg-white text-slate-800 outline-none focus:border-[#265a7d]"
              >
                <option value="">{field.placeholder || `Select ${field.label}`}</option>
                {field.options.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            ) : (
              <input
                type="text"
                value={filters.customFields?.[field.label] || ''}
                onChange={(e) => {
                  const val = e.target.value;
                  onChangeFilters({
                    ...filters,
                    customFields: {
                      ...(filters.customFields || {}),
                      [field.label]: val
                    }
                  });
                }}
                placeholder={field.placeholder || `Enter ${field.label}...`}
                className="w-full border border-[#DED7C8] rounded-md px-3 py-2 text-sm bg-white text-slate-800 outline-none focus:border-[#265a7d]"
              />
            )}
          </div>
        ))}
    </>
  );

  return (
    <div className="flex-1 flex flex-col bg-[#FAF7F2] overflow-y-auto">
      {/* Top Header Bar with Tabs */}
      <div className="bg-[#FAF7F2] px-6 sm:px-12 pt-6 pb-2">
        <div className="max-w-7xl mx-auto">
          {/* Authentic Jobcheck Tabs: Profile Search | Search by Batch or Tag */}
          <div className="flex items-center gap-8 text-base border-b border-[#E8E2D5]">
            <button
              onClick={() => onChangeSubTab('profile')}
              className={`pb-3 font-semibold transition-all relative ${
                activeSubTab === 'profile'
                  ? 'text-[#265a7d] border-b-2 border-[#265a7d]'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Profile Search
            </button>

            <button
              onClick={() => onChangeSubTab('batch')}
              className={`pb-3 font-semibold transition-all relative ${
                activeSubTab === 'batch'
                  ? 'text-[#265a7d] border-b-2 border-[#265a7d]'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Search by Batch or Tag
            </button>
          </div>

          {/* Subtitle matching screenshot + Field Settings trigger button */}
          <div className="pt-3 pb-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-sm text-slate-600">
              Search from over <span className="font-bold text-slate-800">5Lakh+</span> profiles to find your perfect candidate
            </p>

            {/* Recruiter Settings Button for Field Generation & Removal */}
            <button
              type="button"
              onClick={() => setFieldSettingsOpen(true)}
              className="self-start sm:self-auto flex items-center gap-1.5 text-xs text-[#265a7d] hover:text-[#183d56] bg-white hover:bg-slate-50 px-3 py-1.5 rounded-md border border-[#DED7C8] transition-colors shadow-2xs font-semibold cursor-pointer group"
              title="Configure active fields or generate custom search criteria"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#265a7d] group-hover:rotate-45 transition-transform" />
              <span>Search Field Settings</span>
              <span className="text-[10px] bg-[#EAF2F7] text-[#1E4D6E] px-1.5 py-0.2 rounded font-mono font-bold">
                {activeFieldsCount} Active
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Two-Column Layout */}
      <div className="flex-1 px-6 sm:px-12 py-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: Candidate Search Filter Form (6 cols) */}
          <div className="lg:col-span-6 space-y-4">
            
            {/* 1. Candidate Type Filter (MANDATORY - CANNOT BE REMOVED) */}
            {isFieldEnabled('candidateType') && (
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider flex items-center gap-1">
                    Candidate Type
                    <span title="Mandatory search field">
                      <Lock className="w-3 h-3 text-slate-400" />
                    </span>
                  </label>
                  <span className="text-[10px] text-slate-400 font-medium">Core Field</span>
                </div>

                <div className="inline-flex p-1 bg-white border border-[#DED7C8] rounded-md shadow-2xs w-full sm:w-auto">


                  <button
                    type="button"
                    onClick={() =>
                      onChangeFilters({
                        ...filters,
                        candidateType: 'experience',
                        minExperience: filters.minExperience === 0 && filters.maxExperience === 0 ? '' : filters.minExperience,
                        maxExperience: filters.minExperience === 0 && filters.maxExperience === 0 ? '' : filters.maxExperience,
                        includeFreshers: false,
                        candidateName: '',
                        educationStatus: '',
                        minEducations: []
                      })
                    }
                    className={`flex-1 sm:flex-none px-4 py-1.5 rounded text-xs font-medium flex items-center justify-center gap-1.5 transition-all ${
                      filters.candidateType === 'experience'
                        ? 'bg-[#265a7d] text-white font-semibold shadow-xs'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    <Briefcase className="w-3.5 h-3.5" />
                    <span>Experience</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onChangeFilters({
                        ...filters,
                        candidateType: 'freshers',
                        educationStatus: '',
                        minExperience: '',
                        maxExperience: '',
                        minYearOfPassing: '',
                        maxYearOfPassing: '',
                        yearsOfPassing: [],
                        minEducations: [],
                        noticePeriods: [],
                        workModes: []
                      })
                    }
                    className={`flex-1 sm:flex-none px-4 py-1.5 rounded text-xs font-medium flex items-center justify-center gap-1.5 transition-all ${
                      filters.candidateType === 'freshers'
                        ? 'bg-[#265a7d] text-white font-semibold shadow-xs'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    <GraduationCap className="w-3.5 h-3.5" />
                    <span>Freshers</span>
                  </button>
                </div>
              </div>
            )}

            {filters.candidateType === 'freshers' ? (
              <>
                {isFieldEnabled('preferredLocations') && (
                  <div className="pt-4 border-t border-[#E8E2D5]">
                    {preferredLocationSection}
                  </div>
                )}
                <FresherFields
                  filters={filters}
                  onChangeFilters={onChangeFilters}
                  showTopBorder={!isFieldEnabled('preferredLocations')}
                />
                <div className="border border-[#E8E2D5] rounded-lg bg-white/70">
                  <button
                    type="button"
                    onClick={() => setShowFresherMoreFilters((prev) => !prev)}
                    className={`w-full px-4 py-3 flex items-center justify-between text-left hover:bg-white transition-colors cursor-pointer ${
                      showFresherMoreFilters ? 'rounded-t-lg' : 'rounded-lg'
                    }`}
                  >
                    <span className="flex items-center gap-2 text-sm font-semibold text-[#265a7d]">
                      <SlidersHorizontal className="w-4 h-4" />
                      <span>More Filters</span>
                      {fresherMoreFiltersCount > 0 && (
                        <span className="text-[11px] bg-[#EAF2F7] text-[#1E4D6E] px-2 py-0.5 rounded font-mono font-bold">
                          {fresherMoreFiltersCount} active
                        </span>
                      )}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-slate-500 font-medium">
                      <span>{showFresherMoreFilters ? 'Hide' : 'Show'}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          showFresherMoreFilters ? 'rotate-180 text-[#265a7d]' : ''
                        }`}
                      />
                    </span>
                  </button>

                  {showFresherMoreFilters && (
                    <div className="px-4 pb-4 pt-3 space-y-4 border-t border-[#E8E2D5] bg-[#FAF7F2]/60 rounded-b-lg">
                      {secondaryFields}
                    </div>
                  )}
                </div>
              </>
            ) : (
              secondaryFields
            )}

            {/* Action Buttons matching screenshot: Save | Clear | Search */}
            <div className="pt-4 flex items-center justify-center gap-3">
              {/* Save Button */}
              <button
                type="button"
                onClick={() => setSaveModalOpen(true)}
                className="w-28 py-2 border border-[#DED7C8] bg-white rounded text-sm text-[#5F6B76] font-medium hover:bg-slate-50 transition-colors shadow-2xs flex items-center justify-center gap-1.5"
              >
                <Bookmark className="w-3.5 h-3.5 opacity-70" />
                <span>Save</span>
              </button>

              {/* Clear Button (Red border as in screenshot) */}
              <button
                type="button"
                onClick={handleClear}
                className="w-28 py-2 border border-[#E85D54] bg-white rounded text-sm text-[#E85D54] font-medium hover:bg-red-50/50 transition-colors shadow-2xs flex items-center justify-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Clear</span>
              </button>

              {/* Search Button (Triggers dedicated results page) */}
              {(() => {
                const isSearchDisabled =
                  filters.candidateType === 'freshers'
                    ? !hasActiveSearchFilters(filters)
                    : filters.skills.length === 0;
                return (
                  <button
                    type="button"
                    disabled={isSearchDisabled}
                    onClick={onExecuteSearch}
                    title={
                      isSearchDisabled
                        ? filters.candidateType === 'freshers'
                          ? 'Fill at least one filter field to search'
                          : 'Add at least one skill to search'
                        : undefined
                    }
                    className={`px-6 py-2 rounded text-sm font-semibold transition-all flex items-center justify-center gap-2 ${
                      isSearchDisabled
                        ? 'bg-slate-300 text-slate-500 cursor-not-allowed shadow-none'
                        : 'bg-[#265a7d] hover:bg-[#1f4864] text-white shadow-sm cursor-pointer'
                    }`}
                  >
                    <Search className="w-4 h-4" />
                    <span>Search Candidates</span>
                    <span
                      className={`text-[11px] px-1.5 py-0.5 rounded font-mono ${
                        isSearchDisabled ? 'bg-slate-200 text-slate-600' : 'bg-white/20'
                      }`}
                    >
                      {hasActiveSearchFilters(filters) ? matchingCount : 0}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                );
              })()}
            </div>
          </div>

          {/* MIDDLE VERTICAL DIVIDER (As shown in screenshot) */}
          <div className="hidden lg:flex flex-col items-center justify-center h-full pt-16">
            <div className="w-1.5 h-72 bg-[#265a7d] rounded-full opacity-90"></div>
          </div>

          {/* RIGHT COLUMN: Recent & Saved Search Cards (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Top Tabs: Recent & Saved + Pagination Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              {/* Tabs matching screenshot */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setRightTab('recent')}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all ${
                    rightTab === 'recent'
                      ? 'bg-[#265a7d] text-white shadow-2xs'
                      : 'bg-white border border-[#DED7C8] text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <History className="w-3.5 h-3.5" />
                  <span>Recent</span>
                </button>

                <button
                  type="button"
                  onClick={() => setRightTab('saved')}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all ${
                    rightTab === 'saved'
                      ? 'bg-[#265a7d] text-white shadow-2xs'
                      : 'bg-white border border-[#DED7C8] text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Star className="w-3.5 h-3.5" />
                  <span>Saved</span>
                </button>
              </div>

              {/* Pagination controls matching screenshot */}
              <div className="flex items-center gap-3 text-xs text-slate-600">
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setCurrentPageNum((p) => Math.max(1, p - 1))}
                    disabled={currentPageNum === 1}
                    className="p-1 rounded hover:bg-slate-200 text-slate-600 disabled:text-slate-300"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <span className="font-mono">
                    Page {currentPageNum} of {rightTab === 'recent' ? '4' : '2'}
                  </span>
                  <button
                    onClick={() => setCurrentPageNum((p) => Math.min(4, p + 1))}
                    disabled={currentPageNum >= (rightTab === 'recent' ? 4 : 2)}
                    className="p-1 rounded hover:bg-slate-200 text-slate-600 disabled:text-slate-300"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex items-center gap-1">
                  <span className="text-[11px] text-slate-400">Items per page</span>
                  <select
                    value={itemsPerPage}
                    onChange={(e) => setItemsPerPage(e.target.value)}
                    className="bg-transparent border border-slate-300 rounded px-1.5 py-0.5 text-xs outline-none"
                  >
                    <option value="10">10</option>
                    <option value="20">20</option>
                  </select>
                </div>
              </div>
            </div>

            {/* List of Query Cards (Experience vs Freshers layout) */}
            <div className="space-y-3.5">
              {rightTab === 'recent' ? (
                filters.candidateType === 'freshers' ? (
                  fresherRecentSearches.map((item) => (
                    <div
                      key={item.id}
                      className="bg-[#FAF7F2] border border-[#EBE5D8] rounded-md p-4 relative hover:border-[#265a7d]/40 transition-all shadow-2xs hover:shadow-xs group"
                    >
                      <div className="space-y-1 text-xs text-slate-800">
                        <div>
                          <span className="text-slate-500 font-normal">PREFERRED LOCATION: </span>
                          <span className="font-bold text-slate-900">{item.location}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 font-normal">QUALIFICATION: </span>
                          <span className="font-semibold text-slate-800">{item.qualification}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 font-normal">SPECIALIZATION: </span>
                          <span className="font-semibold text-slate-800">{item.specialization}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 font-normal">YEAR OF PASSING: </span>
                          <span className="font-semibold text-slate-800">{item.yearOfPassing}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 font-normal">COLLEGE: </span>
                          <span className="font-semibold text-slate-800">{item.college}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 font-normal">JOB PREFERENCE: </span>
                          <span className="font-semibold text-slate-800">{item.jobPreference}</span>
                        </div>
                      </div>

                      {/* Apply Search Button (Deep teal button in bottom-right) */}
                      <div className="flex justify-end mt-2">
                        <button
                          type="button"
                          onClick={() => {
                            onChangeFilters(item.filters);
                            onExecuteSearch();
                          }}
                          className="px-4 py-1.5 bg-[#265a7d] hover:bg-[#1f4864] text-white rounded text-xs font-semibold transition-colors shadow-2xs"
                        >
                          Apply search
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  recentSearches.map((item) => (
                    <div
                      key={item.id}
                      className="bg-[#FAF7F2] border border-[#EBE5D8] rounded-md p-4 relative hover:border-[#265a7d]/40 transition-all shadow-2xs hover:shadow-xs group"
                    >
                      <div className="space-y-1 text-xs text-slate-800">
                        <div>
                          <span className="text-slate-500 font-normal">SKILLS: </span>
                          <span className="font-bold text-slate-900">{item.skills}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 font-normal">LOCATION: </span>
                          <span className="font-semibold text-slate-800">{item.location}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 font-normal">EXPERIENCE: </span>
                          <span className="font-semibold text-slate-800">{item.experience}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 font-normal">ANNUAL CTC: </span>
                          <span className="font-semibold text-slate-800">{item.annualCtc}</span>
                        </div>
                      </div>

                      {/* Apply Search Button (Deep teal button in bottom-right) */}
                      <div className="flex justify-end mt-2">
                        <button
                          type="button"
                          onClick={() => {
                            onChangeFilters(item.filters);
                            onExecuteSearch();
                          }}
                          className="px-4 py-1.5 bg-[#265a7d] hover:bg-[#1f4864] text-white rounded text-xs font-semibold transition-colors shadow-2xs"
                        >
                          Apply search
                        </button>
                      </div>
                    </div>
                  ))
                )
              ) : (
                savedSearches
                  .filter((item) =>
                    filters.candidateType === 'freshers'
                      ? item.filters.candidateType === 'freshers'
                      : item.filters.candidateType !== 'freshers'
                  )
                  .map((item) => (
                    <div
                      key={item.id}
                      className="bg-[#FAF7F2] border border-[#EBE5D8] rounded-md p-4 relative hover:border-[#265a7d]/40 transition-all shadow-2xs hover:shadow-xs"
                    >
                      <div className="text-xs font-bold text-slate-900 mb-2">{item.name}</div>
                      {item.filters.candidateType === 'freshers' ? (
                        <div className="space-y-1 text-xs text-slate-800">
                          <div>
                            <span className="text-slate-500 font-normal">PREFERRED LOCATION: </span>
                            <span className="font-bold text-slate-900">
                              {item.filters.preferredLocations.join(', ') || 'Any'}
                            </span>
                          </div>
                          <div>
                            <span className="text-slate-500 font-normal">QUALIFICATION: </span>
                            <span className="font-semibold text-slate-800">
                              {(item.filters.minEducations && item.filters.minEducations.length > 0
                                ? item.filters.minEducations.join(', ')
                                : item.filters.minEducation) || 'Any'}
                            </span>
                          </div>
                          <div>
                            <span className="text-slate-500 font-normal">YEAR OF PASSING: </span>
                            <span className="font-semibold text-slate-800">
                              {(item.filters.yearsOfPassing && item.filters.yearsOfPassing.length > 0
                                ? item.filters.yearsOfPassing.join(', ')
                                : item.filters.minYearOfPassing) || 'Any'}
                            </span>
                          </div>
                          {item.filters.employmentTypes.length > 0 && (
                            <div>
                              <span className="text-slate-500 font-normal">JOB PREFERENCE: </span>
                              <span className="font-semibold text-slate-800">
                                {item.filters.employmentTypes.join(', ')}
                              </span>
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="space-y-1 text-xs text-slate-800">
                          <div>
                            <span className="text-slate-500 font-normal">SKILLS: </span>
                            <span className="font-bold text-slate-900">
                              {item.filters.skills.join(', ') || 'Any'}
                            </span>
                          </div>
                          <div>
                            <span className="text-slate-500 font-normal">LOCATION: </span>
                            <span className="font-semibold text-slate-800">
                              {item.filters.preferredLocations.join(', ') || 'N/A'}
                            </span>
                          </div>
                          <div>
                            <span className="text-slate-500 font-normal">EXPERIENCE: </span>
                            <span className="font-semibold text-slate-800">
                              {item.filters.minExperience || 0} - {item.filters.maxExperience || 'Max'} yrs
                            </span>
                          </div>
                        </div>
                      )}

                      <div className="flex justify-end mt-2">
                        <button
                          type="button"
                          onClick={() => onApplySavedSearch(item)}
                          className="px-4 py-1.5 bg-[#265a7d] hover:bg-[#1f4864] text-white rounded text-xs font-semibold transition-colors shadow-2xs"
                        >
                          Apply search
                        </button>
                      </div>
                    </div>
                  ))
              )}
            </div>

          </div>

        </div>
      </div>

      {/* Field Customization Settings Modal */}
      <FieldSettingsModal
        isOpen={fieldSettingsOpen}
        onClose={() => setFieldSettingsOpen(false)}
        fields={fieldConfigs}
        onToggleField={handleToggleField}
        onAddCustomField={handleAddCustomField}
        onDeleteCustomField={handleDeleteCustomField}
        onResetDefaults={handleResetDefaults}
      />

      {/* Save Modal */}
      {saveModalOpen && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-sm w-full p-5 shadow-xl border border-slate-200">
            <h3 className="text-sm font-bold text-slate-800 mb-2">Save Search Query</h3>
            <p className="text-xs text-slate-500 mb-4">
              Enter a title to save your current filter settings to the Saved tab.
            </p>
            <input
              type="text"
              value={saveQueryName}
              onChange={(e) => setSaveQueryName(e.target.value)}
              placeholder="e.g. Senior Java Backend Lead"
              className="w-full border border-slate-300 rounded px-3 py-2 text-sm outline-none focus:border-[#265a7d] mb-4"
              autoFocus
            />
            <div className="flex items-center justify-end gap-2 text-xs">
              <button
                type="button"
                onClick={() => setSaveModalOpen(false)}
                className="px-3 py-1.5 text-slate-600 hover:text-slate-800 font-medium"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  if (saveQueryName.trim()) {
                    onSaveCurrentSearch(saveQueryName.trim());
                    setSaveModalOpen(false);
                    setSaveQueryName('');
                  }
                }}
                disabled={!saveQueryName.trim()}
                className="px-4 py-1.5 bg-[#265a7d] text-white rounded font-semibold disabled:opacity-50"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
