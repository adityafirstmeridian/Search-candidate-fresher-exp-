import React, { useState, useRef, useEffect } from 'react';
import {
  Filter,
  Search,
  X,
  ChevronDown,
  Plus,
  MapPin,
  SlidersHorizontal,
  Check
} from 'lucide-react';
import { SearchFilters } from '../types/candidate';
import {
  POPULAR_SKILLS,
  POPULAR_LOCATIONS,
  POPULAR_DESIGNATIONS,
  POPULAR_COLLEGES,
  MIN_EDUCATION_OPTIONS
} from '../data/mockCandidates';
import { FRESHER_ALL_SPECIALIZATIONS } from '../data/fresherStudents';
import { FresherFields } from './FresherFields';

interface ResultsFilterSidebarProps {
  filters: SearchFilters;
  onModifyFilter: (updater: (prev: SearchFilters) => SearchFilters) => void;
}

export const ResultsFilterSidebar: React.FC<ResultsFilterSidebarProps> = ({
  filters,
  onModifyFilter
}) => {
  const [skillInput, setSkillInput] = useState('');
  const [showSkillDropdown, setShowSkillDropdown] = useState(false);
  const [locationInput, setLocationInput] = useState('');
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);
  const [designationInput, setDesignationInput] = useState('');
  const [showDesignationDropdown, setShowDesignationDropdown] = useState(false);
  const [collegeInput, setCollegeInput] = useState('');
  const [showCollegeDropdown, setShowCollegeDropdown] = useState(false);
  const [specInput, setSpecInput] = useState('');
  const [showSpecDropdown, setShowSpecDropdown] = useState(false);
  const [showYearDropdown, setShowYearDropdown] = useState(false);

  const skillRef = useRef<HTMLDivElement>(null);
  const locationRef = useRef<HTMLDivElement>(null);
  const designationRef = useRef<HTMLDivElement>(null);
  const collegeRef = useRef<HTMLDivElement>(null);
  const specRef = useRef<HTMLDivElement>(null);
  const yearRef = useRef<HTMLDivElement>(null);

  const secondaryFilterCount =
    (filters.candidateType === 'freshers'
      ? (filters.skills.length > 0 ? 1 : 0) +
        (filters.keywords.trim() ? 1 : 0) +
        (filters.designations.length > 0 ? 1 : 0) +
        (filters.minCtc !== '' || filters.maxCtc !== '' ? 1 : 0) +
        (filters.candidateName?.trim() ? 1 : 0)
      : (filters.minEducation || (filters.minEducations?.length ?? 0) > 0 ? 1 : 0) +
        (filters.specialization?.trim() || (filters.specializations?.length ?? 0) > 0 ? 1 : 0) +
        (filters.colleges.some((c) => c.trim()) ? 1 : 0) +
        (filters.minYearOfPassing !== '' || filters.maxYearOfPassing !== '' || (filters.yearsOfPassing?.length ?? 0) > 0 ? 1 : 0) +
        (filters.candidateName?.trim() ? 1 : 0) +
        (filters.workModes.length > 0 ? 1 : 0)) +
    (filters.openToRelocateOnly ? 1 : 0) +
    (filters.tier1Only ? 1 : 0);

  const [showMoreFilters, setShowMoreFilters] = useState(secondaryFilterCount > 0);

  useEffect(() => {
    if (secondaryFilterCount > 0) {
      setShowMoreFilters(true);
    }
  }, [secondaryFilterCount]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (skillRef.current && !skillRef.current.contains(e.target as Node)) {
        setShowSkillDropdown(false);
      }
      if (locationRef.current && !locationRef.current.contains(e.target as Node)) {
        setShowLocationDropdown(false);
      }
      if (designationRef.current && !designationRef.current.contains(e.target as Node)) {
        setShowDesignationDropdown(false);
      }
      if (collegeRef.current && !collegeRef.current.contains(e.target as Node)) {
        setShowCollegeDropdown(false);
      }
      if (specRef.current && !specRef.current.contains(e.target as Node)) {
        setShowSpecDropdown(false);
      }
      if (yearRef.current && !yearRef.current.contains(e.target as Node)) {
        setShowYearDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const filteredSkillSuggestions = POPULAR_SKILLS.filter(
    (s) => !filters.skills.includes(s) && (skillInput === '' || s.toLowerCase().includes(skillInput.toLowerCase()))
  );

  const filteredLocationSuggestions = POPULAR_LOCATIONS.filter(
    (l) => !filters.preferredLocations.includes(l) && (locationInput === '' || l.toLowerCase().includes(locationInput.toLowerCase()))
  );

  const filteredDesignationSuggestions = POPULAR_DESIGNATIONS.filter(
    (d) => !filters.designations.includes(d) && (designationInput === '' || d.toLowerCase().includes(designationInput.toLowerCase()))
  );

  const filteredCollegeSuggestions = POPULAR_COLLEGES.filter(
    (c) => collegeInput === '' || c.toLowerCase().includes(collegeInput.toLowerCase())
  );

  const filteredSpecSuggestions = FRESHER_ALL_SPECIALIZATIONS.filter(
    (s) => specInput === '' || s.toLowerCase().includes(specInput.toLowerCase())
  );

  const handleAddSkill = (skill: string) => {
    const trimmed = skill.trim();
    if (trimmed && !filters.skills.includes(trimmed)) {
      onModifyFilter((prev) => ({ ...prev, skills: [...prev.skills, trimmed] }));
      setSkillInput('');
      setShowSkillDropdown(false);
    }
  };

  const handleAddLocation = (loc: string) => {
    const trimmed = loc.trim();
    if (trimmed && !filters.preferredLocations.includes(trimmed)) {
      onModifyFilter((prev) => ({ ...prev, preferredLocations: [...prev.preferredLocations, trimmed] }));
      setLocationInput('');
      setShowLocationDropdown(false);
    }
  };

  const handleSelectDesignation = (desig: string) => {
    const trimmed = desig.trim();
    if (trimmed && !filters.designations.includes(trimmed)) {
      onModifyFilter((prev) => ({ ...prev, designations: [...prev.designations, trimmed] }));
      setDesignationInput('');
      setShowDesignationDropdown(false);
    }
  };

  const skillsField = (
    <div ref={skillRef} className="relative">
      <div className="flex items-center justify-between mb-1.5">
        <label className="text-xs font-semibold text-slate-700">Skills</label>
        <label className="flex items-center gap-1 text-[11px] text-slate-500 cursor-pointer">
          <input
            type="checkbox"
            checked={filters.matchAllSkills}
            onChange={(e) => onModifyFilter((prev) => ({ ...prev, matchAllSkills: e.target.checked }))}
            className="rounded text-[#265a7d]"
          />
          <span>Match all</span>
        </label>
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
                className="inline-flex items-center gap-1 text-[11px] bg-[#EAF2F7] text-[#1E4D6E] font-medium px-2 py-0.5 rounded border border-[#C5DCEB]"
              >
                {s}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onModifyFilter((prev) => ({ ...prev, skills: prev.skills.filter((sk) => sk !== s) }));
                  }}
                  className="hover:text-red-600"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        )}
        <div className="flex items-center gap-1.5">
          <Search className="w-3.5 h-3.5 text-slate-400 shrink-0" />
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
            placeholder="Add skill (e.g. Java, React)"
            className="w-full text-xs outline-none text-slate-800 placeholder:text-slate-400"
          />
          <ChevronDown
            onClick={(e) => {
              e.stopPropagation();
              setShowSkillDropdown((prev) => !prev);
            }}
            className={`w-3.5 h-3.5 text-slate-400 shrink-0 cursor-pointer transition-transform ${
              showSkillDropdown ? 'rotate-180 text-[#265a7d]' : ''
            }`}
          />
        </div>
      </div>

      {showSkillDropdown && filteredSkillSuggestions.length > 0 && (
        <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-[#DED7C8] rounded-md shadow-lg z-30 max-h-44 overflow-y-auto py-1">
          {filteredSkillSuggestions.map((skill) => (
            <button
              key={skill}
              type="button"
              onClick={() => handleAddSkill(skill)}
              className="w-full text-left px-3 py-1.5 text-xs text-slate-700 hover:bg-[#FAF7F2] hover:text-[#265a7d] flex items-center justify-between"
            >
              <span>{skill}</span>
              <Plus className="w-3 h-3 opacity-60" />
            </button>
          ))}
        </div>
      )}
    </div>
  );

  const preferredLocationField = (
    <div ref={locationRef} className="relative">
      <div className="flex items-center justify-between mb-1.5">
        <label className="text-xs font-semibold text-slate-700">Preferred Location</label>
        <span className="text-[11px] text-slate-400">{filters.preferredLocations.length} selected</span>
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
                className="inline-flex items-center gap-1 text-[11px] bg-amber-50 text-amber-900 font-medium px-2 py-0.5 rounded border border-amber-200"
              >
                <MapPin className="w-3 h-3 text-amber-600" />
                {loc}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onModifyFilter((prev) => ({
                      ...prev,
                      preferredLocations: prev.preferredLocations.filter((l) => l !== loc)
                    }));
                  }}
                  className="hover:text-red-600"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        )}
        <div className="flex items-center gap-1.5">
          <Search className="w-3.5 h-3.5 text-slate-400 shrink-0" />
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
                ? 'Add location (e.g. Ahmedabad, Chennai)'
                : 'Add another location...'
            }
            className="w-full text-xs outline-none text-slate-800 placeholder:text-slate-400"
          />
          <ChevronDown
            onClick={(e) => {
              e.stopPropagation();
              setShowLocationDropdown((prev) => !prev);
            }}
            className={`w-3.5 h-3.5 text-slate-400 shrink-0 cursor-pointer transition-transform ${
              showLocationDropdown ? 'rotate-180 text-[#265a7d]' : ''
            }`}
          />
        </div>
      </div>

      {showLocationDropdown && filteredLocationSuggestions.length > 0 && (
        <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-[#DED7C8] rounded-md shadow-lg z-30 max-h-44 overflow-y-auto py-1">
          {filteredLocationSuggestions.map((loc) => (
            <button
              key={loc}
              type="button"
              onClick={() => handleAddLocation(loc)}
              className="w-full text-left px-3 py-1.5 text-xs text-slate-700 hover:bg-[#FAF7F2] hover:text-[#265a7d] flex items-center justify-between"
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

  const keywordsField = (
    <div>
      <label className="block text-xs font-semibold text-slate-700 mb-1.5">Keywords</label>
      <input
        type="text"
        value={filters.keywords}
        onChange={(e) => onModifyFilter((prev) => ({ ...prev, keywords: e.target.value }))}
        placeholder="e.g. Microservices, Cloud, Spring"
        className="w-full border border-[#DED7C8] rounded-md px-3 py-2 text-xs bg-white text-slate-800 placeholder:text-slate-400 outline-none focus:border-[#265a7d]"
      />
    </div>
  );

  const designationField = (
    <div ref={designationRef} className="relative">
      <label className="block text-xs font-semibold text-slate-700 mb-1.5">Designation</label>
      <div
        onClick={() => setShowDesignationDropdown(true)}
        className="border border-[#DED7C8] rounded-md bg-white p-2 focus-within:border-[#265a7d] transition-all cursor-text"
      >
        {filters.designations.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-1.5">
            {filters.designations.map((d) => (
              <span
                key={d}
                className="inline-flex items-center gap-1 text-[11px] bg-slate-100 text-slate-800 font-medium px-2 py-0.5 rounded border border-slate-200"
              >
                {d}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onModifyFilter((prev) => ({
                      ...prev,
                      designations: prev.designations.filter((item) => item !== d)
                    }));
                  }}
                  className="hover:text-red-600"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        )}
        <div className="flex items-center gap-1.5">
          <Search className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <input
            type="text"
            value={designationInput}
            onChange={(e) => {
              setDesignationInput(e.target.value);
              setShowDesignationDropdown(true);
            }}
            onFocus={() => setShowDesignationDropdown(true)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleSelectDesignation(designationInput);
              }
            }}
            placeholder="Select or type designation..."
            className="w-full text-xs outline-none text-slate-800 placeholder:text-slate-400"
          />
          <ChevronDown
            onClick={(e) => {
              e.stopPropagation();
              setShowDesignationDropdown((prev) => !prev);
            }}
            className={`w-3.5 h-3.5 text-slate-400 shrink-0 cursor-pointer transition-transform ${
              showDesignationDropdown ? 'rotate-180 text-[#265a7d]' : ''
            }`}
          />
        </div>
      </div>

      {showDesignationDropdown && filteredDesignationSuggestions.length > 0 && (
        <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-[#DED7C8] rounded-md shadow-lg z-30 max-h-44 overflow-y-auto py-1">
          {filteredDesignationSuggestions.map((desig) => (
            <button
              key={desig}
              type="button"
              onClick={() => handleSelectDesignation(desig)}
              className="w-full text-left px-3 py-1.5 text-xs text-slate-700 hover:bg-[#FAF7F2] hover:text-[#265a7d]"
            >
              {desig}
            </button>
          ))}
        </div>
      )}
    </div>
  );

  const ctcField = (
    <div>
      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
        {filters.candidateType === 'freshers' ? 'Expected CTC (LPA)' : 'Annual CTC (LPA)'}
      </label>
      <div className="flex items-center gap-2">
        <input
          type="number"
          min="0"
          step="0.5"
          value={filters.minCtc}
          onChange={(e) =>
            onModifyFilter((prev) => ({
              ...prev,
              minCtc: e.target.value === '' ? '' : Number(e.target.value)
            }))
          }
          placeholder="Min"
          className="w-full border border-[#DED7C8] rounded-md px-2.5 py-1.5 text-xs bg-white text-slate-800 outline-none focus:border-[#265a7d]"
        />
        <span className="text-[11px] text-slate-400">to</span>
        <input
          type="number"
          min="0"
          step="0.5"
          value={filters.maxCtc}
          onChange={(e) =>
            onModifyFilter((prev) => ({
              ...prev,
              maxCtc: e.target.value === '' ? '' : Number(e.target.value)
            }))
          }
          placeholder="Max"
          className="w-full border border-[#DED7C8] rounded-md px-2.5 py-1.5 text-xs bg-white text-slate-800 outline-none focus:border-[#265a7d]"
        />
      </div>
    </div>
  );

  const noticePeriodField = (
    <div>
      <label className="block text-xs font-semibold text-slate-700 mb-1.5">Notice Period</label>
      <div className="flex flex-wrap gap-1.5">
        {[
          { label: 'Immediate', days: 0 },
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
                const updated = active
                  ? filters.noticePeriods.filter((d) => d !== item.days)
                  : [...filters.noticePeriods, item.days];
                onModifyFilter((prev) => ({ ...prev, noticePeriods: updated }));
              }}
              className={`px-2.5 py-1 rounded text-[11px] border transition-colors cursor-pointer ${
                active
                  ? 'bg-[#265a7d] text-white border-[#265a7d] font-semibold'
                  : 'bg-white text-slate-700 border-[#DED7C8] hover:bg-slate-50'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );

  const candidateNameField = (
    <div>
      <label className="block text-xs font-semibold text-slate-700 mb-1.5">Search by Name</label>
      <div className="relative">
        <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={filters.candidateName || ''}
          onChange={(e) => onModifyFilter((prev) => ({ ...prev, candidateName: e.target.value }))}
          placeholder="Candidate full or partial name..."
          className="w-full border border-[#DED7C8] rounded-md pl-8 pr-7 py-1.5 text-xs bg-white text-slate-800 placeholder:text-slate-400 outline-none focus:border-[#265a7d]"
        />
        {filters.candidateName && (
          <button
            type="button"
            onClick={() => onModifyFilter((prev) => ({ ...prev, candidateName: '' }))}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );

  const workModeAndFlags = (
    <div className="space-y-3 pt-2 border-t border-slate-100">
      {filters.candidateType !== 'freshers' && (
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">Work Mode</label>
          <div className="flex flex-wrap gap-2">
            {['Remote', 'Hybrid', 'On-site'].map((mode) => (
              <label key={mode} className="flex items-center gap-1.5 text-xs text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.workModes.includes(mode)}
                  onChange={(e) => {
                    const updated = e.target.checked
                      ? [...filters.workModes, mode]
                      : filters.workModes.filter((m) => m !== mode);
                    onModifyFilter((prev) => ({ ...prev, workModes: updated }));
                  }}
                  className="rounded text-[#265a7d] focus:ring-[#265a7d]"
                />
                <span>{mode}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
        <input
          type="checkbox"
          checked={filters.openToRelocateOnly}
          onChange={(e) => onModifyFilter((prev) => ({ ...prev, openToRelocateOnly: e.target.checked }))}
          className="rounded text-[#265a7d] focus:ring-[#265a7d]"
        />
        <span>Open to Relocation Only</span>
      </label>

      <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
        <input
          type="checkbox"
          checked={filters.tier1Only}
          onChange={(e) => onModifyFilter((prev) => ({ ...prev, tier1Only: e.target.checked }))}
          className="rounded text-[#265a7d] focus:ring-[#265a7d]"
        />
        <span>Tier-1 Colleges Only</span>
      </label>
    </div>
  );

  return (
    <div className="bg-white rounded-lg border border-[#E8E2D5] p-4 shadow-xs space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
          <Filter className="w-3.5 h-3.5 text-[#265a7d]" />
          Search Filters
        </h3>
      </div>

      {filters.candidateType === 'freshers' ? (
        <>
          <div className="pt-3 border-t border-[#E8E2D5]">
            {preferredLocationField}
          </div>
          <FresherFields
            filters={filters}
            onChangeFilters={(next) => onModifyFilter(() => next)}
            showTopBorder={false}
          />

          {/* Collapsible More Filters for Freshers */}
          <div className="border border-[#E8E2D5] rounded-lg bg-[#FAF7F2]/50">
            <button
              type="button"
              onClick={() => setShowMoreFilters((prev) => !prev)}
              className={`w-full px-3 py-2.5 flex items-center justify-between text-left hover:bg-white transition-colors cursor-pointer ${
                showMoreFilters ? 'rounded-t-lg' : 'rounded-lg'
              }`}
            >
              <span className="flex items-center gap-1.5 text-xs font-semibold text-[#265a7d]">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>More Filters</span>
                {secondaryFilterCount > 0 && (
                  <span className="text-[10px] bg-[#EAF2F7] text-[#1E4D6E] px-1.5 py-0.5 rounded font-mono font-bold">
                    {secondaryFilterCount} active
                  </span>
                )}
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-slate-500 transition-transform ${
                  showMoreFilters ? 'rotate-180 text-[#265a7d]' : ''
                }`}
              />
            </button>

            {showMoreFilters && (
              <div className="px-3 pb-3 pt-2.5 space-y-3 border-t border-[#E8E2D5] bg-white rounded-b-lg">
                {skillsField}
                {keywordsField}
                {designationField}
                {ctcField}
                {candidateNameField}
                {workModeAndFlags}
              </div>
            )}
          </div>
        </>
      ) : (
        <div className="space-y-4 pt-2 border-t border-[#E8E2D5]">
          {skillsField}
          {keywordsField}
          {designationField}

          {/* Experience (Min to Max) */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Experience (Years)</label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min="0"
                max="30"
                value={filters.minExperience}
                onChange={(e) =>
                  onModifyFilter((prev) => ({
                    ...prev,
                    minExperience: e.target.value === '' ? '' : Number(e.target.value)
                  }))
                }
                placeholder="Min"
                className="w-full border border-[#DED7C8] rounded-md px-2.5 py-1.5 text-xs bg-white text-slate-800 outline-none focus:border-[#265a7d]"
              />
              <span className="text-[11px] text-slate-400">to</span>
              <input
                type="number"
                min="0"
                max="30"
                value={filters.maxExperience}
                onChange={(e) =>
                  onModifyFilter((prev) => ({
                    ...prev,
                    maxExperience: e.target.value === '' ? '' : Number(e.target.value)
                  }))
                }
                placeholder="Max"
                className="w-full border border-[#DED7C8] rounded-md px-2.5 py-1.5 text-xs bg-white text-slate-800 outline-none focus:border-[#265a7d]"
              />
            </div>
          </div>

          {preferredLocationField}
          {ctcField}
          {noticePeriodField}

          {/* Collapsible More Filters for Experience */}
          <div className="border border-[#E8E2D5] rounded-lg bg-[#FAF7F2]/50">
            <button
              type="button"
              onClick={() => setShowMoreFilters((prev) => !prev)}
              className={`w-full px-3 py-2.5 flex items-center justify-between text-left hover:bg-white transition-colors cursor-pointer ${
                showMoreFilters ? 'rounded-t-lg' : 'rounded-lg'
              }`}
            >
              <span className="flex items-center gap-1.5 text-xs font-semibold text-[#265a7d]">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>More Filters</span>
                {secondaryFilterCount > 0 && (
                  <span className="text-[10px] bg-[#EAF2F7] text-[#1E4D6E] px-1.5 py-0.5 rounded font-mono font-bold">
                    {secondaryFilterCount} active
                  </span>
                )}
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-slate-500 transition-transform ${
                  showMoreFilters ? 'rotate-180 text-[#265a7d]' : ''
                }`}
              />
            </button>

            {showMoreFilters && (
              <div className="px-3 pb-3 pt-2.5 space-y-3 border-t border-[#E8E2D5] bg-white rounded-b-lg">
                {/* Minimum Qualification (Multi-select) */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Qualification</label>
                  <div className="flex flex-wrap gap-1.5">
                    {MIN_EDUCATION_OPTIONS.map((opt) => {
                      const selectedQuals =
                        filters.minEducations && filters.minEducations.length > 0
                          ? filters.minEducations
                          : filters.minEducation
                          ? [filters.minEducation]
                          : [];
                      const active = selectedQuals.includes(opt);
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => {
                            const next = active
                              ? selectedQuals.filter((q) => q !== opt)
                              : [...selectedQuals, opt];
                            onModifyFilter((prev) => ({ ...prev, minEducations: next, minEducation: '' }));
                          }}
                          className={`px-2 py-1 rounded text-[11px] border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#265a7d] text-white border-[#265a7d] font-semibold'
                              : 'bg-white text-slate-700 border-[#DED7C8] hover:bg-slate-50'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Specialization (Multi-select) */}
                {(() => {
                  const selectedSpecs =
                    filters.specializations && filters.specializations.length > 0
                      ? filters.specializations
                      : filters.specialization?.trim()
                      ? [filters.specialization.trim()]
                      : [];
                  const toggleSpec = (spec: string) => {
                    const trimmed = spec.trim();
                    if (!trimmed) return;
                    const exists = selectedSpecs.includes(trimmed);
                    const next = exists
                      ? selectedSpecs.filter((s) => s !== trimmed)
                      : [...selectedSpecs, trimmed];
                    onModifyFilter((prev) => ({ ...prev, specializations: next, specialization: '' }));
                    setSpecInput('');
                  };
                  return (
                    <div ref={specRef} className="relative">
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">Specialization</label>
                      <div
                        onClick={() => setShowSpecDropdown(true)}
                        className="border border-[#DED7C8] rounded-md bg-white p-2 cursor-text"
                      >
                        {selectedSpecs.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 mb-1.5">
                            {selectedSpecs.map((spec) => (
                              <span
                                key={spec}
                                className="inline-flex items-center gap-1 text-[11px] bg-[#EAF2F7] text-[#1E4D6E] font-medium px-2 py-0.5 rounded border border-[#C5DCEB]"
                              >
                                {spec}
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    toggleSpec(spec);
                                  }}
                                  className="hover:text-red-600"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              </span>
                            ))}
                          </div>
                        )}
                        <input
                          type="text"
                          value={specInput}
                          onChange={(e) => {
                            setSpecInput(e.target.value);
                            setShowSpecDropdown(true);
                          }}
                          onFocus={() => setShowSpecDropdown(true)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' && specInput.trim()) {
                              e.preventDefault();
                              toggleSpec(specInput);
                            }
                          }}
                          placeholder="Add specialization(s)..."
                          className="w-full text-xs outline-none text-slate-800 placeholder:text-slate-400"
                        />
                      </div>
                      {showSpecDropdown && filteredSpecSuggestions.length > 0 && (
                        <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-[#DED7C8] rounded-md shadow-lg z-30 max-h-40 overflow-y-auto py-1">
                          {filteredSpecSuggestions.map((spec) => {
                            const checked = selectedSpecs.includes(spec);
                            return (
                              <button
                                key={spec}
                                type="button"
                                onClick={() => toggleSpec(spec)}
                                className={`w-full text-left px-3 py-1.5 text-xs flex items-center justify-between ${
                                  checked
                                    ? 'bg-[#EAF2F7]/70 text-[#1E4D6E] font-semibold'
                                    : 'text-slate-700 hover:bg-[#FAF7F2] hover:text-[#265a7d]'
                                }`}
                              >
                                <span>{spec}</span>
                                {checked && <Check className="w-3 h-3 text-[#265a7d]" />}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })()}

                {/* Year of Passing (Multi-select) */}
                {(() => {
                  const selectedYears: number[] =
                    filters.yearsOfPassing && filters.yearsOfPassing.length > 0
                      ? filters.yearsOfPassing
                      : typeof filters.minYearOfPassing === 'number'
                      ? [filters.minYearOfPassing]
                      : [];
                  const toggleYear = (yr: number) => {
                    const exists = selectedYears.includes(yr);
                    const next = exists ? selectedYears.filter((y) => y !== yr) : [...selectedYears, yr];
                    onModifyFilter((prev) => ({
                      ...prev,
                      yearsOfPassing: next,
                      minYearOfPassing: '',
                      maxYearOfPassing: ''
                    }));
                  };
                  return (
                    <div ref={yearRef} className="relative">
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">Year of Passing</label>
                      <div
                        onClick={() => setShowYearDropdown((prev) => !prev)}
                        className="border border-[#DED7C8] rounded-md bg-white px-2.5 py-1.5 min-h-[34px] flex items-center justify-between gap-2 cursor-pointer"
                      >
                        {selectedYears.length > 0 ? (
                          <div className="flex flex-wrap gap-1.5">
                            {selectedYears.map((yr) => (
                              <span
                                key={yr}
                                className="inline-flex items-center gap-1 text-[11px] bg-[#EAF2F7] text-[#1E4D6E] font-medium px-2 py-0.5 rounded border border-[#C5DCEB]"
                              >
                                {yr}
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    toggleYear(yr);
                                  }}
                                  className="hover:text-red-600"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              </span>
                            ))}
                          </div>
                        ) : (
                          <span className="text-xs text-slate-400">Select Year(s)...</span>
                        )}
                        <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      </div>
                      {showYearDropdown && (
                        <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-[#DED7C8] rounded-md shadow-lg z-30 max-h-40 overflow-y-auto py-1">
                          {[2030, 2029, 2028, 2027, 2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017].map((yr) => {
                            const checked = selectedYears.includes(yr);
                            return (
                              <button
                                key={yr}
                                type="button"
                                onClick={() => toggleYear(yr)}
                                className={`w-full text-left px-3 py-1.5 text-xs flex items-center justify-between ${
                                  checked
                                    ? 'bg-[#EAF2F7]/70 text-[#1E4D6E] font-semibold'
                                    : 'text-slate-700 hover:bg-[#FAF7F2] hover:text-[#265a7d]'
                                }`}
                              >
                                <span>{yr}</span>
                                {checked && <Check className="w-3 h-3 text-[#265a7d]" />}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })()}

                {/* College / University (Multi-select) */}
                {(() => {
                  const selectedColleges = filters.colleges.map((c) => c.trim()).filter(Boolean);
                  const toggleCollege = (col: string) => {
                    const trimmed = col.trim();
                    if (!trimmed) return;
                    const exists = selectedColleges.includes(trimmed);
                    const next = exists
                      ? selectedColleges.filter((c) => c !== trimmed)
                      : [...selectedColleges, trimmed];
                    onModifyFilter((prev) => ({ ...prev, colleges: next }));
                    setCollegeInput('');
                  };
                  return (
                    <div ref={collegeRef} className="relative">
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">College / Institute</label>
                      <div
                        onClick={() => setShowCollegeDropdown(true)}
                        className="border border-[#DED7C8] rounded-md bg-white p-2 cursor-text"
                      >
                        {selectedColleges.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 mb-1.5">
                            {selectedColleges.map((c) => (
                              <span
                                key={c}
                                className="inline-flex items-center gap-1 text-[11px] bg-[#EAF2F7] text-[#1E4D6E] font-medium px-2 py-0.5 rounded border border-[#C5DCEB]"
                              >
                                {c}
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    toggleCollege(c);
                                  }}
                                  className="hover:text-red-600"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              </span>
                            ))}
                          </div>
                        )}
                        <input
                          type="text"
                          value={collegeInput}
                          onChange={(e) => {
                            setCollegeInput(e.target.value);
                            setShowCollegeDropdown(true);
                          }}
                          onFocus={() => setShowCollegeDropdown(true)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' && collegeInput.trim()) {
                              e.preventDefault();
                              toggleCollege(collegeInput);
                            }
                          }}
                          placeholder="Add college(s)..."
                          className="w-full text-xs outline-none text-slate-800 placeholder:text-slate-400"
                        />
                      </div>
                      {showCollegeDropdown && filteredCollegeSuggestions.length > 0 && (
                        <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-[#DED7C8] rounded-md shadow-lg z-30 max-h-40 overflow-y-auto py-1">
                          {filteredCollegeSuggestions.map((college) => {
                            const checked = selectedColleges.includes(college);
                            return (
                              <button
                                key={college}
                                type="button"
                                onClick={() => toggleCollege(college)}
                                className={`w-full text-left px-3 py-1.5 text-xs flex items-center justify-between ${
                                  checked
                                    ? 'bg-[#EAF2F7]/70 text-[#1E4D6E] font-semibold'
                                    : 'text-slate-700 hover:bg-[#FAF7F2] hover:text-[#265a7d]'
                                }`}
                              >
                                <span>{college}</span>
                                {checked && <Check className="w-3 h-3 text-[#265a7d]" />}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })()}

                {candidateNameField}
                {workModeAndFlags}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
