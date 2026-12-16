import React, { useState } from 'react';
import {
  X,
  Lock,
  Plus,
  Trash2,
  Check,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Info
} from 'lucide-react';
import { SearchFieldConfig } from '../types/candidate';

interface FieldSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  fields: SearchFieldConfig[];
  onToggleField: (fieldId: string) => void;
  onAddCustomField: (field: SearchFieldConfig) => void;
  onDeleteCustomField: (fieldId: string) => void;
  onResetDefaults: () => void;
}

export const FieldSettingsModal: React.FC<FieldSettingsModalProps> = ({
  isOpen,
  onClose,
  fields,
  onToggleField,
  onAddCustomField,
  onDeleteCustomField,
  onResetDefaults
}) => {
  const [activeTab, setActiveTab] = useState<'manage' | 'create'>('manage');
  const [customLabel, setCustomLabel] = useState('');
  const [customPlaceholder, setCustomPlaceholder] = useState('');
  const [customType, setCustomType] = useState<'text' | 'select'>('text');
  const [customOptionsText, setCustomOptionsText] = useState('');
  const [formError, setFormError] = useState('');

  if (!isOpen) return null;

  const handleCreateField = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customLabel.trim()) {
      setFormError('Field label is required');
      return;
    }

    const fieldId = `custom_${customLabel.toLowerCase().replace(/[^a-z0-9]/g, '_')}_${Date.now()}`;
    const options = customType === 'select'
      ? customOptionsText.split(',').map((o) => o.trim()).filter(Boolean)
      : undefined;

    const newField: SearchFieldConfig = {
      id: fieldId,
      label: customLabel.trim(),
      isMandatory: false,
      isEnabled: true,
      isCustom: true,
      type: customType,
      options,
      placeholder: customPlaceholder.trim() || `Enter ${customLabel.trim()}...`
    };

    onAddCustomField(newField);
    setCustomLabel('');
    setCustomPlaceholder('');
    setCustomOptionsText('');
    setFormError('');
    setActiveTab('manage');
  };

  const mandatoryFields = fields.filter((f) => f.isMandatory);
  const optionalFields = fields.filter((f) => !f.isMandatory && !f.isCustom);
  const customFields = fields.filter((f) => f.isCustom);

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-3 sm:p-5 animate-in fade-in duration-150">
      <div className="bg-white w-full max-w-2xl max-h-[90vh] rounded-lg shadow-2xl flex flex-col overflow-hidden border border-slate-200">
        
        {/* Modal Top Header */}
        <div className="bg-[#265a7d] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 bg-white/10 rounded-md">
              <SlidersHorizontal className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white leading-tight">
                Search Form Fields & Settings
              </h2>
              <p className="text-xs text-teal-100">
                Customize which fields appear on your candidate screening page
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/20 text-white/80 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Subtabs */}
        <div className="flex items-center gap-6 px-6 bg-slate-50 border-b border-slate-200 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setActiveTab('manage')}
            className={`py-3 border-b-2 transition-colors ${
              activeTab === 'manage'
                ? 'border-[#265a7d] text-[#265a7d]'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Manage Active Fields ({fields.filter((f) => f.isEnabled).length} active)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('create')}
            className={`py-3 border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === 'create'
                ? 'border-[#265a7d] text-[#265a7d]'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Generate New Custom Field</span>
          </button>
        </div>

        {/* Modal Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {activeTab === 'manage' ? (
            <>
              {/* Notice Banner */}
              <div className="bg-[#FAF7F2] border border-[#E8E2D5] rounded-md p-3.5 text-xs text-slate-600 flex items-start gap-2.5">
                <Info className="w-4 h-4 text-[#265a7d] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-800">Recruiter Flexibility: </span>
                  You can remove optional fields (like <span className="font-semibold text-slate-800">Notice Period</span>, <span className="font-semibold text-slate-800">CTC</span>, or <span className="font-semibold text-slate-800">Keywords</span>) to streamline your form. Mandatory fields are locked to preserve candidate discovery accuracy.
                </div>
              </div>

              {/* Mandatory Fields Group */}
              <div>
                <div className="flex items-center justify-between mb-2 pb-1 border-b border-slate-100">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-slate-400" />
                    Mandatory Search Fields (Cannot be removed)
                  </h3>
                  <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-mono font-semibold">
                    Always Required
                  </span>
                </div>

                <div className="space-y-2">
                  {mandatoryFields.map((field) => (
                    <div
                      key={field.id}
                      className="p-3 bg-slate-50/80 rounded border border-slate-200 flex items-center justify-between text-xs"
                    >
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-800">{field.label}</span>
                          <span className="text-[10px] text-red-500 font-bold">*</span>
                          <span className="text-[10px] bg-amber-50 text-amber-800 font-medium px-1.5 py-0.2 rounded border border-amber-200 flex items-center gap-1">
                            <Lock className="w-2.5 h-2.5" /> Mandatory
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500">
                          {field.description || 'Core criteria required by the candidate search engine.'}
                        </p>
                      </div>

                      {/* Locked Toggle Switch */}
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] text-slate-400 font-medium">Locked</span>
                        <div className="w-9 h-5 bg-[#265a7d] rounded-full opacity-60 cursor-not-allowed flex items-center justify-end px-1">
                          <div className="w-3.5 h-3.5 bg-white rounded-full"></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Optional Standard Fields Group */}
              <div>
                <div className="flex items-center justify-between mb-2 pb-1 border-b border-slate-100">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    Standard Search Fields (Toggle ON or Remove)
                  </h3>
                  <span className="text-[11px] text-slate-500">
                    Click switch to hide or show on form
                  </span>
                </div>

                <div className="space-y-2">
                  {optionalFields.map((field) => (
                    <div
                      key={field.id}
                      onClick={() => onToggleField(field.id)}
                      className={`p-3 rounded border transition-all cursor-pointer flex items-center justify-between text-xs select-none ${
                        field.isEnabled
                          ? 'bg-white border-slate-300 shadow-2xs hover:border-[#265a7d]/40'
                          : 'bg-slate-50/60 border-dashed border-slate-200 text-slate-400 hover:bg-slate-50'
                      }`}
                    >
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className={`font-semibold ${field.isEnabled ? 'text-slate-900' : 'text-slate-400'}`}>
                            {field.label}
                          </span>
                          {!field.isEnabled && (
                            <span className="text-[10px] bg-slate-100 text-slate-500 px-1.5 py-0.2 rounded">
                              Hidden from form
                            </span>
                          )}
                          {field.id === 'noticePeriod' && (
                            <span className="text-[10px] bg-teal-50 text-teal-800 border border-teal-200 px-1.5 py-0.2 rounded font-medium">
                              Quick Joiners
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-500">
                          {field.description || `Controls the ${field.label} filter in the left panel.`}
                        </p>
                      </div>

                      {/* Interactive Switch */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleField(field.id);
                        }}
                        className={`w-10 h-5 rounded-full transition-colors flex items-center p-0.5 ${
                          field.isEnabled ? 'bg-[#265a7d] justify-end' : 'bg-slate-300 justify-start'
                        }`}
                      >
                        <div className="w-4 h-4 bg-white rounded-full shadow-xs"></div>
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recruiter Generated Custom Fields */}
              {customFields.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-2 pb-1 border-b border-slate-100">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                      Custom Recruiter-Generated Fields ({customFields.length})
                    </h3>
                  </div>

                  <div className="space-y-2">
                    {customFields.map((field) => (
                      <div
                        key={field.id}
                        className="p-3 bg-white rounded border border-amber-200/80 shadow-2xs flex items-center justify-between text-xs"
                      >
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-900">{field.label}</span>
                            <span className="text-[10px] bg-amber-50 text-amber-800 border border-amber-200 px-1.5 py-0.2 rounded font-medium">
                              Custom Field ({field.type})
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500">
                            {field.placeholder || `Matches against candidate profiles for ${field.label}`}
                          </p>
                        </div>

                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => onToggleField(field.id)}
                            className={`w-10 h-5 rounded-full transition-colors flex items-center p-0.5 ${
                              field.isEnabled ? 'bg-[#265a7d] justify-end' : 'bg-slate-300 justify-start'
                            }`}
                          >
                            <div className="w-4 h-4 bg-white rounded-full shadow-xs"></div>
                          </button>

                          <button
                            type="button"
                            onClick={() => onDeleteCustomField(field.id)}
                            className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                            title="Delete this custom field"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            /* Generate New Custom Field Form */
            <form onSubmit={handleCreateField} className="space-y-4">
              <div className="bg-[#FAF7F2] p-4 rounded-md border border-[#E8E2D5] text-xs text-slate-600">
                <h4 className="font-bold text-slate-800 mb-1">Generate a Custom Search Filter</h4>
                <p className="leading-relaxed">
                  Create custom criteria for specialized roles (e.g. "Primary College", "Certification Required", "Languages Known", "Requisition Code"). It will instantly appear as an active field on your candidate search page.
                </p>
              </div>

              {formError && (
                <div className="p-3 bg-red-50 border border-red-200 rounded text-xs text-red-700">
                  {formError}
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Field Label / Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={customLabel}
                  onChange={(e) => setCustomLabel(e.target.value)}
                  placeholder="e.g. University / College, Target Certifications, Shift Timing"
                  className="w-full border border-slate-300 rounded px-3 py-2 text-sm text-slate-800 outline-none focus:border-[#265a7d] focus:ring-1 focus:ring-[#265a7d]/20"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Field Input Type
                  </label>
                  <select
                    value={customType}
                    onChange={(e) => setCustomType(e.target.value as any)}
                    className="w-full border border-slate-300 rounded px-3 py-2 text-sm text-slate-800 bg-white outline-none focus:border-[#265a7d]"
                  >
                    <option value="text">Text Search Input</option>
                    <option value="select">Dropdown Selection (Predefined Choices)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Placeholder Text (Optional)
                  </label>
                  <input
                    type="text"
                    value={customPlaceholder}
                    onChange={(e) => setCustomPlaceholder(e.target.value)}
                    placeholder="e.g. Enter college name or institute..."
                    className="w-full border border-slate-300 rounded px-3 py-2 text-sm text-slate-800 outline-none focus:border-[#265a7d]"
                  />
                </div>
              </div>

              {customType === 'select' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Dropdown Options (Comma-separated)
                  </label>
                  <input
                    type="text"
                    value={customOptionsText}
                    onChange={(e) => setCustomOptionsText(e.target.value)}
                    placeholder="e.g. Day Shift, Night Shift, Rotational Shift, Flexible"
                    className="w-full border border-slate-300 rounded px-3 py-2 text-sm text-slate-800 outline-none focus:border-[#265a7d]"
                  />
                  <p className="text-[11px] text-slate-400 mt-1">Separate choices with commas.</p>
                </div>
              )}

              <div className="pt-3 border-t border-slate-200 flex items-center justify-end gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setActiveTab('manage')}
                  className="px-4 py-2 border border-slate-300 rounded text-slate-700 font-medium hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#265a7d] hover:bg-[#1f4864] text-white rounded font-semibold transition-colors flex items-center gap-1.5 shadow-2xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Generate & Add to Search</span>
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Modal Bottom Footer */}
        <div className="bg-slate-50 border-t border-slate-200 px-6 py-3 flex items-center justify-between text-xs">
          <button
            type="button"
            onClick={onResetDefaults}
            className="text-slate-500 hover:text-slate-800 flex items-center gap-1 font-medium transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset to Standard Layout</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 bg-[#265a7d] hover:bg-[#1f4864] text-white rounded font-semibold transition-colors shadow-2xs"
          >
            Done & Apply
          </button>
        </div>

      </div>
    </div>
  );
};
