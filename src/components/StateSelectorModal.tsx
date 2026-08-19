import React, { useState } from 'react';
import { X, Search, Check, ShieldCheck, ExternalLink, Globe } from 'lucide-react';
import { INDIAN_STATES_RERA } from '../data/mockData';

interface StateSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedStates: string[];
  onSaveSelection: (states: string[]) => void;
}

export const StateSelectorModal: React.FC<StateSelectorModalProps> = ({
  isOpen,
  onClose,
  selectedStates,
  onSaveSelection
}) => {
  const [currentSelected, setCurrentSelected] = useState<string[]>(selectedStates);
  const [searchQuery, setSearchQuery] = useState<string>('');

  if (!isOpen) return null;

  const filteredStates = INDIAN_STATES_RERA.filter(st =>
    st.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    st.portalName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    st.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleState = (stateName: string) => {
    if (currentSelected.includes(stateName)) {
      setCurrentSelected(currentSelected.filter(s => s !== stateName));
    } else {
      setCurrentSelected([...currentSelected, stateName]);
    }
  };

  const handleSelectAll = () => {
    setCurrentSelected(INDIAN_STATES_RERA.map(s => s.name));
  };

  const handleClearAll = () => {
    setCurrentSelected([]);
  };

  const handleSave = () => {
    onSaveSelection(currentSelected);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white border border-slate-200 rounded-xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden text-slate-800">
        {/* Header */}
        <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div>
            <h2 className="text-lg font-bold text-slate-900 uppercase tracking-tight flex items-center gap-2">
              <Globe className="w-5 h-5 text-blue-600" />
              Indian State RERA Portal Selection
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Select one or multiple state RERA authorities. Each state utilizes a dedicated Playwright automation module.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Toolbar */}
        <div className="p-4 bg-slate-50/50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by state name, code or portal (e.g., MahaRERA, Gujarat)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-slate-300 rounded-lg pl-9 pr-4 py-2 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex items-center gap-2 text-xs">
            <button
              onClick={handleSelectAll}
              className="px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold border border-blue-200 transition"
            >
              Select All ({INDIAN_STATES_RERA.length})
            </button>
            <button
              onClick={handleClearAll}
              className="px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-700 font-semibold border border-slate-300 transition"
            >
              Clear Selection
            </button>
            <span className="text-slate-500 font-mono ml-2">
              Selected: <strong className="text-blue-600">{currentSelected.length}</strong> / {INDIAN_STATES_RERA.length}
            </span>
          </div>
        </div>

        {/* State Grid */}
        <div className="p-5 overflow-y-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 bg-slate-50/30">
          {filteredStates.map((st) => {
            const isSelected = currentSelected.includes(st.name);
            return (
              <div
                key={st.code}
                onClick={() => toggleState(st.name)}
                className={`p-3.5 rounded-xl border cursor-pointer transition flex flex-col justify-between gap-2.5 ${
                  isSelected
                    ? 'bg-blue-50/80 border-blue-400 ring-1 ring-blue-300'
                    : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-5 h-5 rounded flex items-center justify-center border transition ${
                        isSelected
                          ? 'bg-blue-600 border-blue-600 text-white'
                          : 'border-slate-300 bg-white text-transparent'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                        {st.name}
                        <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-slate-100 text-slate-600 border border-slate-200">
                          {st.code}
                        </span>
                      </h3>
                      <p className="text-xs text-blue-600 font-bold">{st.portalName}</p>
                    </div>
                  </div>

                  <a
                    href={st.portalUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="text-slate-400 hover:text-slate-700 p-1"
                    title={`Visit ${st.portalUrl}`}
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-500 border-t border-slate-100 pt-2">
                  <span className="flex items-center gap-1 text-slate-700 font-medium">
                    <ShieldCheck className="w-3 h-3 text-emerald-600" />
                    {st.captchaType}
                  </span>
                  <span className="font-mono text-slate-500">
                    ~{st.estimatedProjects.toLocaleString()} records
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
          <p className="text-xs text-slate-500">
            Selected states will be processed sequentially or in parallel workers.
          </p>
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 transition"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-5 py-2 rounded-lg text-xs font-bold uppercase text-white bg-blue-600 hover:bg-blue-700 shadow-sm transition"
            >
              Apply Selection ({currentSelected.length} States)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
