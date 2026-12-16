import React, { useState, useRef, useEffect } from 'react';
import { SearchFilters } from '../types/candidate';
import { ChevronDown, Search, X, Check, Plus } from 'lucide-react';
import {
  FRESHER_SPECIALIZATIONS_BY_QUAL,
  FRESHER_ALL_SPECIALIZATIONS
} from '../data/fresherStudents';
import { POPULAR_COLLEGES } from '../data/mockCandidates';

interface FresherFieldsProps {
  filters: SearchFilters;
  onChangeFilters: (filters: SearchFilters) => void;
  showTopBorder?: boolean;
}

const PASSING_YEARS = [2030, 2029, 2028, 2027, 2026, 2025, 2024, 2023, 2022, 2021];
const QUALIFICATIONS = ['10th', '12th', 'Diploma', 'ITI', 'UG', 'PG'];

export const FresherFields: React.FC<FresherFieldsProps> = ({
  filters,
  onChangeFilters,
  showTopBorder = true
}) => {
  const selectedYears: number[] =
    filters.yearsOfPassing && filters.yearsOfPassing.length > 0
      ? filters.yearsOfPassing
      : typeof filters.minYearOfPassing === 'number'
      ? [filters.minYearOfPassing]
      : [];

  const selectedQuals: string[] =
    filters.minEducations && filters.minEducations.length > 0
      ? filters.minEducations
      : filters.minEducation
      ? [filters.minEducation]
      : [];

  const selectedSpecs: string[] =
    filters.specializations && filters.specializations.length > 0
      ? filters.specializations
      : filters.specialization?.trim()
      ? [filters.specialization.trim()]
      : [];

  const selectedColleges: string[] = (filters.colleges || []).map((c) => c.trim()).filter(Boolean);

  const isOnly10Or12 =
    selectedQuals.length > 0 && selectedQuals.every((q) => q === '10th' || q === '12th');

  const specializationOptions: string[] =
    selectedQuals.length > 0
      ? Array.from(
          new Set(selectedQuals.flatMap((q) => FRESHER_SPECIALIZATIONS_BY_QUAL[q] || []))
        ).sort()
      : FRESHER_ALL_SPECIALIZATIONS;

  const [showYearDropdown, setShowYearDropdown] = useState(false);
  const [specQuery, setSpecQuery] = useState('');
  const [showSpecDropdown, setShowSpecDropdown] = useState(false);
  const [collegeQuery, setCollegeQuery] = useState('');
  const [showCollegeDropdown, setShowCollegeDropdown] = useState(false);

  const yearContainerRef = useRef<HTMLDivElement>(null);
  const specContainerRef = useRef<HTMLDivElement>(null);
  const collegeContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (yearContainerRef.current && !yearContainerRef.current.contains(e.target as Node)) {
        setShowYearDropdown(false);
      }
      if (specContainerRef.current && !specContainerRef.current.contains(e.target as Node)) {
        setShowSpecDropdown(false);
      }
      if (collegeContainerRef.current && !collegeContainerRef.current.contains(e.target as Node)) {
        setShowCollegeDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const toggleYear = (yr: number) => {
    const exists = selectedYears.includes(yr);
    const next = exists ? selectedYears.filter((y) => y !== yr) : [...selectedYears, yr];
    onChangeFilters({
      ...filters,
      educationStatus: '',
      yearsOfPassing: next,
      minYearOfPassing: '',
      maxYearOfPassing: ''
    });
  };

  const toggleQual = (qual: string) => {
    const exists = selectedQuals.includes(qual);
    const nextQuals = exists ? selectedQuals.filter((q) => q !== qual) : [...selectedQuals, qual];
    const nextOnly10Or12 =
      nextQuals.length > 0 && nextQuals.every((q) => q === '10th' || q === '12th');
    const nextValidSpecs =
      nextQuals.length > 0
        ? Array.from(new Set(nextQuals.flatMap((q) => FRESHER_SPECIALIZATIONS_BY_QUAL[q] || [])))
        : FRESHER_ALL_SPECIALIZATIONS;
    const filteredSpecs = nextOnly10Or12
      ? []
      : selectedSpecs.filter((sp) => nextValidSpecs.includes(sp));

    onChangeFilters({
      ...filters,
      minEducations: nextQuals,
      minEducation: '',
      specializations: filteredSpecs,
      specialization: ''
    });
  };

  const toggleSpec = (spec: string) => {
    const trimmed = spec.trim();
    if (!trimmed) return;
    const exists = selectedSpecs.includes(trimmed);
    const next = exists
      ? selectedSpecs.filter((s) => s !== trimmed)
      : [...selectedSpecs, trimmed];
    onChangeFilters({
      ...filters,
      specializations: next,
      specialization: ''
    });
    setSpecQuery('');
  };

  const toggleCollege = (college: string) => {
    const trimmed = college.trim();
    if (!trimmed) return;
    const exists = selectedColleges.includes(trimmed);
    const next = exists
      ? selectedColleges.filter((c) => c !== trimmed)
      : [...selectedColleges, trimmed];
    onChangeFilters({
      ...filters,
      colleges: next
    });
    setCollegeQuery('');
  };

  const filteredSpecs = specializationOptions.filter(
    (s) => specQuery === '' || s.toLowerCase().includes(specQuery.toLowerCase())
  );

  const filteredColleges = POPULAR_COLLEGES.filter(
    (c) => collegeQuery === '' || c.toLowerCase().includes(collegeQuery.toLowerCase())
  );

  return (
    <div className={`space-y-4 ${showTopBorder ? 'pt-4 border-t border-[#E8E2D5]' : ''}`}>
      {/* 1. Highest Qualification (Multi-select) */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label className="block text-xs font-semibold text-slate-600">Highest Qualification</label>
          {selectedQuals.length > 0 && (
            <span className="text-[11px] text-slate-400">{selectedQuals.length} selected</span>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {QUALIFICATIONS.map((qual) => {
            const isChecked = selectedQuals.includes(qual);
            return (
              <label
                key={qual}
                className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded border cursor-pointer transition-colors ${
                  isChecked
                    ? 'bg-[#EAF2F7] text-[#1E4D6E] border-[#265a7d] font-semibold'
                    : 'bg-white text-slate-700 border-[#DED7C8] hover:bg-slate-50'
                }`}
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggleQual(qual)}
                  className="rounded text-[#265a7d]"
                />
                <span>{qual}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* 2. Specialization (Multi-select searchable dropdown; hidden when only 10th/12th selected) */}
      {!isOnly10Or12 && (
        <div ref={specContainerRef} className="relative">
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-xs font-semibold text-slate-600">Specialization</label>
            {selectedSpecs.length > 0 && (
              <span className="text-[11px] text-slate-400">{selectedSpecs.length} selected</span>
            )}
          </div>
          <div
            onClick={() => setShowSpecDropdown(true)}
            className="border border-[#DED7C8] rounded-md bg-white p-2 focus-within:border-[#265a7d] focus-within:ring-1 focus-within:ring-[#265a7d]/20 transition-all cursor-text"
          >
            {selectedSpecs.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mb-1.5">
                {selectedSpecs.map((spec) => (
                  <span
                    key={spec}
                    className="inline-flex items-center gap-1 text-xs bg-[#EAF2F7] text-[#1E4D6E] font-medium px-2 py-0.5 rounded border border-[#C5DCEB]"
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
            <div className="flex items-center gap-2">
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                type="text"
                value={specQuery}
                onChange={(e) => {
                  setSpecQuery(e.target.value);
                  setShowSpecDropdown(true);
                }}
                onFocus={() => setShowSpecDropdown(true)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && specQuery.trim()) {
                    e.preventDefault();
                    toggleSpec(specQuery);
                  }
                }}
                placeholder={
                  selectedSpecs.length === 0
                    ? 'Select or search specialization(s)...'
                    : 'Add another specialization...'
                }
                className="w-full text-sm outline-none text-slate-800 placeholder:text-slate-400 bg-transparent"
              />
              <ChevronDown
                onClick={(e) => {
                  e.stopPropagation();
                  setShowSpecDropdown((prev) => !prev);
                }}
                className={`w-4 h-4 text-slate-400 shrink-0 cursor-pointer transition-transform ${
                  showSpecDropdown ? 'rotate-180 text-[#265a7d]' : ''
                }`}
              />
            </div>
          </div>

          {showSpecDropdown && filteredSpecs.length > 0 && (
            <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-[#DED7C8] rounded-md shadow-lg z-30 max-h-48 overflow-y-auto py-1">
              <div className="px-3 py-1 text-[11px] font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                Specializations
              </div>
              {filteredSpecs.map((spec) => {
                const checked = selectedSpecs.includes(spec);
                return (
                  <button
                    key={spec}
                    type="button"
                    onClick={() => toggleSpec(spec)}
                    className={`w-full text-left px-3 py-1.5 text-xs flex items-center justify-between transition-colors ${
                      checked
                        ? 'bg-[#EAF2F7]/70 text-[#1E4D6E] font-semibold'
                        : 'text-slate-700 hover:bg-[#FAF7F2] hover:text-[#265a7d]'
                    }`}
                  >
                    <span>{spec}</span>
                    {checked ? (
                      <Check className="w-3.5 h-3.5 text-[#265a7d]" />
                    ) : (
                      <Plus className="w-3 h-3 opacity-60" />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {isOnly10Or12 && (
        <div className="text-[11px] text-slate-500 italic">
          Specialization is not applicable for 10th and 12th qualifications.
        </div>
      )}

      {/* 3. Year of Passing (Multi-select, includes passed out & expected years up to 2030) */}
      <div ref={yearContainerRef} className="relative">
        <div className="flex items-center justify-between mb-1.5">
          <label className="block text-xs font-semibold text-slate-600">Year of Passing</label>
          {selectedYears.length > 0 && (
            <span className="text-[11px] text-slate-400">{selectedYears.length} selected</span>
          )}
        </div>
        <div
          onClick={() => setShowYearDropdown((prev) => !prev)}
          className="border border-[#DED7C8] rounded-md bg-white px-3 py-2 min-h-[38px] flex items-center justify-between gap-2 cursor-pointer focus-within:border-[#265a7d]"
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
            <span className="text-sm text-slate-400">Select Year(s) of Passing (e.g. 2025, 2030)</span>
          )}
          <ChevronDown
            className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
              showYearDropdown ? 'rotate-180 text-[#265a7d]' : ''
            }`}
          />
        </div>

        {showYearDropdown && (
          <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-[#DED7C8] rounded-md shadow-lg z-30 max-h-52 overflow-y-auto py-1">
            {PASSING_YEARS.map((yr) => {
              const checked = selectedYears.includes(yr);
              return (
                <button
                  key={yr}
                  type="button"
                  onClick={() => toggleYear(yr)}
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

      {/* 4. College / Institute (Multi-select searchable dropdown) */}
      <div ref={collegeContainerRef} className="relative">
        <div className="flex items-center justify-between mb-1.5">
          <label className="block text-xs font-semibold text-slate-600">College / Institute</label>
          {selectedColleges.length > 0 && (
            <span className="text-[11px] text-slate-400">{selectedColleges.length} selected</span>
          )}
        </div>
        <div
          onClick={() => setShowCollegeDropdown(true)}
          className="border border-[#DED7C8] rounded-md bg-white p-2 focus-within:border-[#265a7d] focus-within:ring-1 focus-within:ring-[#265a7d]/20 transition-all cursor-text"
        >
          {selectedColleges.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-1.5">
              {selectedColleges.map((college) => (
                <span
                  key={college}
                  className="inline-flex items-center gap-1 text-xs bg-[#EAF2F7] text-[#1E4D6E] font-medium px-2 py-0.5 rounded border border-[#C5DCEB]"
                >
                  {college}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleCollege(college);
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
              value={collegeQuery}
              onChange={(e) => {
                setCollegeQuery(e.target.value);
                setShowCollegeDropdown(true);
              }}
              onFocus={() => setShowCollegeDropdown(true)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && collegeQuery.trim()) {
                  e.preventDefault();
                  toggleCollege(collegeQuery);
                }
              }}
              placeholder={
                selectedColleges.length === 0
                  ? 'Select or search college name(s)...'
                  : 'Add another college...'
              }
              className="w-full text-sm outline-none text-slate-800 placeholder:text-slate-400 bg-transparent"
            />
            <ChevronDown
              onClick={(e) => {
                e.stopPropagation();
                setShowCollegeDropdown((prev) => !prev);
              }}
              className={`w-4 h-4 text-slate-400 shrink-0 cursor-pointer transition-transform ${
                showCollegeDropdown ? 'rotate-180 text-[#265a7d]' : ''
              }`}
            />
          </div>
        </div>

        {showCollegeDropdown && filteredColleges.length > 0 && (
          <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-[#DED7C8] rounded-md shadow-lg z-30 max-h-48 overflow-y-auto py-1">
            <div className="px-3 py-1 text-[11px] font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-100">
              Colleges & Institutes
            </div>
            {filteredColleges.map((college) => {
              const checked = selectedColleges.includes(college);
              return (
                <button
                  key={college}
                  type="button"
                  onClick={() => toggleCollege(college)}
                  className={`w-full text-left px-3 py-1.5 text-xs flex items-center justify-between transition-colors ${
                    checked
                      ? 'bg-[#EAF2F7]/70 text-[#1E4D6E] font-semibold'
                      : 'text-slate-700 hover:bg-[#FAF7F2] hover:text-[#265a7d]'
                  }`}
                >
                  <span>{college}</span>
                  {checked ? (
                    <Check className="w-3.5 h-3.5 text-[#265a7d]" />
                  ) : (
                    <Plus className="w-3 h-3 opacity-60" />
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* 4. Job Preferences (Multi-select) */}
      <div>
        <label className="block text-xs font-semibold text-slate-600 mb-1.5">Job Preferences</label>
        <div className="flex flex-wrap gap-2">
          {['Full-time', 'Part-time', 'Internship'].map((pref) => {
            const isChecked = filters.employmentTypes?.includes(pref);
            return (
              <label key={pref} className="flex items-center gap-2 text-xs text-slate-700 bg-white border border-[#DED7C8] px-3 py-1.5 rounded cursor-pointer hover:bg-slate-50">
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={(e) => {
                    const current = filters.employmentTypes || [];
                    const next = e.target.checked ? [...current, pref] : current.filter((p) => p !== pref);
                    onChangeFilters({ ...filters, employmentTypes: next });
                  }}
                  className="rounded text-[#265a7d]"
                />
                {pref}
              </label>
            );
          })}
        </div>
      </div>
    </div>
  );
};
