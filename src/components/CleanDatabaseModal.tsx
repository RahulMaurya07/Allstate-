import React, { useState } from 'react';
import { Trash2, RefreshCw, Sparkles, AlertTriangle, X, Check, Database, ShieldAlert } from 'lucide-react';

interface CleanDatabaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  totalRecords: number;
  onClearCompletely: () => void;
  onRestoreBenchmark: () => void;
  onPurgeIncomplete: () => void;
}

export const CleanDatabaseModal: React.FC<CleanDatabaseModalProps> = ({
  isOpen,
  onClose,
  totalRecords,
  onClearCompletely,
  onRestoreBenchmark,
  onPurgeIncomplete
}) => {
  const [confirmText, setConfirmText] = useState('');
  const [activeTab, setActiveTab] = useState<'options' | 'confirm_clear'>('options');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-700 rounded-xl max-w-xl w-full shadow-2xl overflow-hidden flex flex-col text-white">
        {/* Header */}
        <div className="p-5 border-b border-slate-800 bg-slate-900/90 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-lg">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                Database Maintenance & Cleaning Tool
              </h2>
              <p className="text-xs text-slate-400">
                Currently managing <span className="font-bold text-blue-400">{totalRecords}</span> stored RERA project records
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          {activeTab === 'options' ? (
            <>
              <div className="p-3.5 bg-slate-800/60 border border-slate-700/60 rounded-lg text-xs text-slate-300 leading-relaxed flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-slate-200">Database Sanitization Notice</p>
                  <p className="mt-0.5">
                    Select how you wish to clean your local SQLite/browser database. You can wipe all data to start scraping completely fresh, re-seed with clean benchmark state records, or purge missing details.
                  </p>
                </div>
              </div>

              {/* Option 1: Clean & Reset to Benchmark Data */}
              <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-700 hover:border-blue-500/50 transition group">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <RefreshCw className="w-4 h-4 text-blue-400" />
                      <h3 className="text-sm font-bold text-white group-hover:text-blue-300 transition">
                        Reset to Clean Standard Benchmark Data
                      </h3>
                      <span className="px-2 py-0.5 text-[10px] font-bold uppercase bg-blue-500/20 text-blue-300 rounded border border-blue-500/30">
                        Recommended
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 leading-normal">
                      Clears local cache and re-initializes the database with pristine, state-sanitized benchmark data. Guarantees 100% complete Promoter, Location Address, Financial, and Document details across all state portals.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      onRestoreBenchmark();
                      onClose();
                    }}
                    className="shrink-0 px-3.5 py-2 text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition shadow-md"
                  >
                    Reset & Re-Seed
                  </button>
                </div>
              </div>

              {/* Option 2: Purge Incomplete / Corrupted Records Only */}
              <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-700 hover:border-emerald-500/50 transition group">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-emerald-400" />
                      <h3 className="text-sm font-bold text-white group-hover:text-emerald-300 transition">
                        Sanitize & Auto-Fill Missing Details
                      </h3>
                    </div>
                    <p className="text-xs text-slate-400 leading-normal">
                      Scans existing database records and fixes missing state-code alignment, corrects registration number prefixes, and auto-populates missing Promoter, Address, and Consultant fields.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      onPurgeIncomplete();
                      onClose();
                    }}
                    className="shrink-0 px-3.5 py-2 text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg transition shadow-md"
                  >
                    Auto-Sanitize
                  </button>
                </div>
              </div>

              {/* Option 3: Wipe Everything completely */}
              <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-900/50 hover:border-rose-500/50 transition group">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Trash2 className="w-4 h-4 text-rose-400" />
                      <h3 className="text-sm font-bold text-rose-200 group-hover:text-rose-100 transition">
                        Wipe Database Completely (Blank Slate)
                      </h3>
                      <span className="px-2 py-0.5 text-[10px] font-bold uppercase bg-rose-500/20 text-rose-300 rounded border border-rose-500/30">
                        Destructive
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 leading-normal">
                      Completely empties all stored records (`localStorage` and memory). All scraped projects, promoters, and locations will be removed so you can run the scraper on a 100% clean board.
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveTab('confirm_clear')}
                    className="shrink-0 px-3.5 py-2 text-xs font-bold bg-rose-600 hover:bg-rose-500 text-white rounded-lg transition shadow-md"
                  >
                    Clear All Data
                  </button>
                </div>
              </div>
            </>
          ) : (
            /* Confirmation Step for Complete Clear */
            <div className="space-y-4 py-2">
              <div className="p-4 bg-rose-950/40 border border-rose-800 rounded-xl space-y-2 text-xs text-rose-200">
                <div className="flex items-center gap-2 text-rose-400 font-bold text-sm">
                  <ShieldAlert className="w-5 h-5" />
                  Confirm Complete Database Purge
                </div>
                <p>
                  You are about to delete <span className="font-bold underline text-white">{totalRecords} records</span> from your database.
                  This action will clear all saved scraped data and reset scraper metrics to 0.
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Type <span className="text-rose-400 font-bold select-all">DELETE</span> below to confirm:
                </label>
                <input
                  type="text"
                  value={confirmText}
                  onChange={(e) => setConfirmText(e.target.value)}
                  placeholder="DELETE"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-rose-500"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  onClick={() => setActiveTab('options')}
                  className="px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition"
                >
                  Cancel
                </button>
                <button
                  disabled={confirmText.trim().toUpperCase() !== 'DELETE'}
                  onClick={() => {
                    onClearCompletely();
                    onClose();
                  }}
                  className="px-4 py-2 text-xs font-bold bg-rose-600 hover:bg-rose-500 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg transition shadow-md"
                >
                  Confirm & Wipe Database
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-900/90 flex items-center justify-end gap-3 text-xs">
          <button
            onClick={onClose}
            className="px-4 py-2 font-semibold text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
