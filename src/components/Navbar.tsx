import React from 'react';
import { Database, Play, Pause, RotateCcw, Download, Code2, Settings, ShieldCheck, MapPin, Activity, Square, Trash2, Search } from 'lucide-react';
import { JobStatus, ScraperMetrics } from '../types';

interface NavbarProps {
  metrics: ScraperMetrics;
  onOpenStateSelector: () => void;
  onOpenConfig: () => void;
  onOpenPythonViewer: () => void;
  onOpenCleanModal: () => void;
  onOpenScrapeReraIdModal?: () => void;
  onOpenDiagnosticsModal?: () => void;
  onExportExcel: () => void;
  onStart: () => void;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  metrics,
  onOpenStateSelector,
  onOpenConfig,
  onOpenPythonViewer,
  onOpenCleanModal,
  onOpenScrapeReraIdModal,
  onOpenDiagnosticsModal,
  onExportExcel,
  onStart,
  onPause,
  onResume,
  onStop
}) => {
  const getStatusBadge = (status: JobStatus) => {
    switch (status) {
      case 'running':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 animate-pulse">
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            Scraping Active
          </span>
        );
      case 'paused':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <span className="w-2 h-2 rounded-full bg-amber-400"></span>
            Paused at Checkpoint
          </span>
        );
      case 'recovering':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-purple-500/10 text-purple-400 border border-purple-500/20 animate-pulse">
            <span className="w-2 h-2 rounded-full bg-purple-400"></span>
            Auto-Recovering
          </span>
        );
      case 'stopped':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/20">
            <span className="w-2 h-2 rounded-full bg-rose-400"></span>
            Job Stopped
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-800 text-slate-300 border border-slate-700">
            <span className="w-2 h-2 rounded-full bg-slate-500"></span>
            System Ready
          </span>
        );
    }
  };

  return (
    <header className="bg-slate-900 border-b border-slate-700 sticky top-0 z-40 px-6 py-3 text-white shadow-md">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Brand & Title */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-blue-600 rounded-lg shadow-md flex items-center justify-center text-white shrink-0 font-black">
            <Database className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base font-bold tracking-tight text-white uppercase">
                RERA Master Scraper Pro <span className="text-blue-400 text-xs font-semibold normal-case ml-1.5">v4.2.0</span>
              </h1>
            </div>
            <p className="text-xs text-slate-400">
              All-India Public RERA Web Scraping Engine • Playwright • ddddocr • SQLite Checkpoints
            </p>
          </div>
        </div>

        {/* Live Metrics & Quick Status */}
        <div className="flex items-center gap-4 bg-slate-800 px-4 py-1.5 rounded-lg border border-slate-700 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-400"></span>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">State Portal</span>
              <span className="font-semibold text-slate-200">{metrics.currentState || 'None Selected'}</span>
            </div>
          </div>
          <div className="h-6 w-[1px] bg-slate-700"></div>
          <div>
            <span className="text-slate-400 block text-[10px] uppercase font-bold">Total Scraped</span>
            <span className="font-bold text-blue-400 font-mono">{metrics.totalScraped.toLocaleString()}</span>
          </div>
          <div className="h-6 w-[1px] bg-slate-700"></div>
          <div>{getStatusBadge(metrics.status)}</div>
        </div>

        {/* Quick Actions & Live Job Controls */}
        <div className="flex items-center gap-2">
          {/* Active Job Controls */}
          {metrics.status === 'running' && (
            <div className="flex items-center gap-1.5 bg-blue-950/80 p-1 rounded-lg border border-blue-800">
              <button
                onClick={onPause}
                className="flex items-center gap-1 px-3 py-1 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs uppercase rounded transition shadow-xs"
                title="Pause Scraping Job"
              >
                <Pause className="w-3.5 h-3.5 fill-current" />
                Pause
              </button>
              <button
                onClick={onStop}
                className="flex items-center gap-1 px-3 py-1 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs uppercase rounded transition shadow-xs"
                title="Stop & Save Checkpoint"
              >
                <Square className="w-3 h-3 fill-current" />
                Stop
              </button>
            </div>
          )}

          {metrics.status === 'paused' && (
            <div className="flex items-center gap-1.5 bg-amber-950/80 p-1 rounded-lg border border-amber-800">
              <button
                onClick={onResume}
                className="flex items-center gap-1 px-3 py-1 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase rounded transition shadow-xs"
                title="Resume Scraping Job"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Resume
              </button>
              <button
                onClick={onStop}
                className="flex items-center gap-1 px-3 py-1 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs uppercase rounded transition shadow-xs"
                title="Stop Scraping"
              >
                <Square className="w-3 h-3 fill-current" />
                Stop
              </button>
            </div>
          )}

          {(metrics.status === 'stopped' || metrics.status === 'idle') && (
            <button
              onClick={onStart}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold uppercase bg-blue-600 hover:bg-blue-500 text-white shadow-md transition"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              Start Scraper
            </button>
          )}

          <button
            onClick={onOpenStateSelector}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition"
          >
            <MapPin className="w-3.5 h-3.5 text-blue-400" />
            States ({metrics.selectedStates.length})
          </button>

          <button
            onClick={onOpenConfig}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition"
          >
            <Settings className="w-3.5 h-3.5 text-slate-400" />
            Settings
          </button>

          <button
            onClick={onOpenPythonViewer}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-950/80 hover:bg-blue-900 text-blue-300 border border-blue-800/80 transition"
          >
            <Code2 className="w-3.5 h-3.5 text-blue-400" />
            Python Repo
          </button>

          {onOpenDiagnosticsModal && (
            <button
              onClick={onOpenDiagnosticsModal}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 transition"
              title="State-by-State RERA Portal Blocking Diagnostics"
            >
              <Activity className="w-3.5 h-3.5 text-amber-400" />
              Portal Diagnostics
            </button>
          )}

          {onOpenScrapeReraIdModal && (
            <button
              onClick={onOpenScrapeReraIdModal}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white shadow-md transition"
              title="Scrape specific project by RERA Registration Number"
            >
              <Search className="w-3.5 h-3.5" />
              Scrape RERA ID
            </button>
          )}

          <button
            onClick={onOpenCleanModal}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-950/60 hover:bg-rose-900/80 text-rose-300 border border-rose-800/80 transition"
            title="Clean Database / Start Fresh"
          >
            <Trash2 className="w-3.5 h-3.5 text-rose-400" />
            Clean DB
          </button>

          <button
            onClick={onExportExcel}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-900/30 transition uppercase tracking-wide"
          >
            <Download className="w-3.5 h-3.5" />
            Export Excel
          </button>
        </div>
      </div>
    </header>
  );
};
