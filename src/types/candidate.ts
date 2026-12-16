export interface Candidate {
  id: string;
  name: string;
  avatar: string;
  designation: string;
  currentCompany: string;
  totalExperienceYears: number;
  currentCtcLpa: number;
  expectedCtcLpa: number;
  noticePeriodDays: number; // 0 = Immediate, 15, 30, 60, 90
  noticeStatusText: string;
  currentLocation: string;
  preferredLocations: string[];
  openToRelocate: boolean;
  workMode: 'Remote' | 'Hybrid' | 'On-site' | 'Flexible';
  primarySkills: string[];
  secondarySkills: string[];
  degree: string;
  specialization: string;
  college: string;
  isTier1College: boolean;
  yearOfPassing: number;
  age: number;
  minEducationLevel: string;
  educationStatus?: string;
  jobPreference?: string;
  lastActiveDaysAgo: number;
  industry: string;
  email: string;
  phone: string;
  resumeHeadline: string;
  summary: string;
  experienceHistory: {
    role: string;
    company: string;
    duration: string;
    description: string;
  }[];
  projects: {
    title: string;
    technologies: string[];
    description: string;
  }[];
  certifications: string[];
  isShortlisted?: boolean;
  isUnlocked?: boolean;
  status?: 'New' | 'Reviewing' | 'Shortlisted' | 'Interviewing' | 'Offered' | 'Rejected' | 'Hired';
  comments?: {
    id: string;
    author: string;
    date: string;
    text: string;
  }[];
}

export interface SearchFilters {
  // Candidate Classification: Freshers, Experience, Both
  candidateType: 'both' | 'freshers' | 'experience';

  // Core Skills & Role
  skills: string[];
  matchAllSkills: boolean;
  keywords: string;
  designations: string[];
  currentDesignationOnly: boolean;
  
  // Experience
  minExperience: number | '';
  maxExperience: number | '';
  includeFreshers: boolean;

  // Location
  preferredLocations: string[];
  currentLocations: string[];
  openToRelocateOnly: boolean;
  workModes: string[];

  // Compensation
  minCtc: number | '';
  maxCtc: number | '';
  maxExpectedCtc: number | '';

  // Notice Period
  noticePeriods: number[]; // e.g. [0, 15, 30]

  // Education & Pedigree
  degrees: string[];
  specialization?: string;
  specializations?: string[];
  minYearOfPassing: number | '';
  maxYearOfPassing: number | '';
  yearsOfPassing?: number[];
  tier1Only: boolean;

  // New Requested Screening Fields
  minEducation: string; // '10th pass' | '12th pass' | 'ITI' | 'Diploma' | 'Graduate' | 'Post Graduate' | ''
  minEducations?: string[];
  educationStatus?: '' | 'Passed Out' | 'Pursuing';
  colleges: string[];
  minAge: number | '';
  maxAge: number | '';

  // Additional Filters
  industries: string[];
  lastActiveWithinDays: number | ''; // 7, 15, 30, 90, ''
  employmentTypes: string[]; // 'Full-time', 'Contract', etc.

  // Recruiter Generated Custom Fields
  customFields?: Record<string, string>;

  // Search by candidate name
  candidateName?: string;
}

export interface SearchFieldConfig {
  id: string;
  label: string;
  isMandatory: boolean; // if true, recruiter cannot remove this field
  isEnabled: boolean;
  type: 'text' | 'number' | 'select' | 'tags' | 'range' | 'segmented';
  options?: string[];
  placeholder?: string;
  isCustom?: boolean; // recruiter generated
  description?: string;
}

export interface SavedSearchItem {
  id: string;
  name: string;
  filters: SearchFilters;
  createdAt: string;
  matchCount: number;
}
