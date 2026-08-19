import React from 'react';
import { RotateCcw, Database, AlertCircle, X, Check } from 'lucide-react';
import { ScraperMetrics } from '../types';

interface CheckpointResumeBannerProps {
  metrics: ScraperMetrics;
  onResume: () => void;
  onDismiss: () => void;
}

export const CheckpointResumeBanner: React.FC<CheckpointResumeBannerProps> = ({
  metrics,
  onResume,
  onDismiss
}) => {
  return (
    <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <div className="p-2.5 bg-blue-100 rounded-lg text-blue-700 border border-blue-200">
          <Database className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-tight flex items-center gap-2">
            SQLite Scraper Checkpoint Recovery Available
            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-800 border border-blue-200">
              ZERO DATA LOSS
            </span>
          </h3>
          <p className="text-xs text-slate-600 mt-0.5">
            Detected previous session state: <strong className="text-blue-700">{metrics.currentState}</strong> at Page <strong className="text-blue-700">{metrics.currentPage}</strong> (Last project saved: <span className="font-mono font-bold text-slate-800">{metrics.checkpointRecordId}</span>).
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 w-full md:w-auto justify-end">
        <button
          onClick={onDismiss}
          className="px-3.5 py-2 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-100 bg-white border border-slate-300 transition"
        >
          Discard
        </button>

        <button
          onClick={onResume}
          className="flex items-center gap-2 px-5 py-2 rounded-lg text-xs font-bold uppercase text-white bg-blue-600 hover:bg-blue-700 shadow-sm transition"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Resume Exact Checkpoint
        </button>
      </div>
    </div>
  );
};
