import React from 'react';
import { Play, Pause, RotateCcw, Square, ShieldAlert, Cpu, Gauge, Clock, Database, CheckCircle2 } from 'lucide-react';
import { ScraperMetrics } from '../types';

interface JobControlPanelProps {
  metrics: ScraperMetrics;
  onStart: () => void;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
}

export const JobControlPanel: React.FC<JobControlPanelProps> = ({
  metrics,
  onStart,
  onPause,
  onResume,
  onStop
}) => {
  const isRunning = metrics.status === 'running';
  const isPaused = metrics.status === 'paused';
  const isStopped = metrics.status === 'stopped' || metrics.status === 'idle';

  const progressPercentage = Math.min(
    100,
    Math.round((metrics.totalScraped / (metrics.totalProjectsFound || 1)) * 100)
  );

  return (
    <div className="space-y-4">
      {/* Top Card: Active Execution Progress & Controls */}
      <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 flex flex-col gap-4">
        {/* Header & Controls */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-bold text-blue-600 uppercase bg-blue-50 px-2.5 py-0.5 rounded border border-blue-200/60">
                Currently Processing
              </span>
              <span className="text-xs font-mono text-slate-500">
                Page {metrics.currentPage} of {metrics.totalPages}
              </span>
            </div>
            <h3 className="text-base font-bold text-slate-900">
              {metrics.currentState} RERA Portal ({metrics.currentProjectName})
            </h3>
            <p className="text-xs text-slate-500">
              Last SQLite Checkpoint Saved: <span className="font-mono text-slate-700">{metrics.checkpointRecordId}</span>
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2.5 w-full lg:w-auto">
            {isStopped && (
              <button
                onClick={onStart}
                className="flex-1 lg:flex-initial flex items-center justify-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold text-xs uppercase shadow-md shadow-blue-200 transition"
              >
                <Play className="w-4 h-4 fill-white" />
                Start Scraper
              </button>
            )}

            {isRunning && (
              <div className="flex items-center gap-2 w-full lg:w-auto">
                <button
                  onClick={onPause}
                  className="flex-1 lg:flex-initial flex items-center justify-center gap-2 px-5 py-2.5 bg-amber-50 hover:bg-amber-100 text-amber-800 rounded-lg border border-amber-300 font-bold text-xs uppercase transition shadow-xs"
                >
                  <Pause className="w-4 h-4 fill-amber-800" />
                  Pause
                </button>
                <button
                  onClick={onStop}
                  className="flex-1 lg:flex-initial flex items-center justify-center gap-2 px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-lg font-bold text-xs uppercase shadow-xs transition"
                >
                  <Square className="w-3.5 h-3.5 fill-current" />
                  Stop
                </button>
              </div>
            )}

            {isPaused && (
              <div className="flex items-center gap-2 w-full lg:w-auto">
                <button
                  onClick={onResume}
                  className="flex-1 lg:flex-initial flex items-center justify-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold text-xs uppercase shadow-md transition"
                >
                  <RotateCcw className="w-4 h-4" />
                  Resume
                </button>
                <button
                  onClick={onStop}
                  className="flex-1 lg:flex-initial flex items-center justify-center gap-2 px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-lg font-bold text-xs uppercase shadow-xs transition"
                >
                  <Square className="w-3.5 h-3.5 fill-current" />
                  Stop
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-1.5">
          <div className="flex justify-between items-center text-xs font-medium">
            <span className="text-slate-500">Overall State Scraping Progress</span>
            <span className="font-mono font-bold text-slate-900 text-sm">{progressPercentage}%</span>
          </div>
          <div className="w-full h-3.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200 p-0.5">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                isRunning ? 'bg-blue-500' : 'bg-slate-400'
              }`}
              style={{ width: `${Math.max(2, progressPercentage)}%` }}
            ></div>
          </div>
        </div>

        {/* Target States Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pt-1 text-xs">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider shrink-0">
            Target States:
          </span>
          {metrics.selectedStates.map((st) => (
            <span
              key={st}
              className={`px-2.5 py-0.5 rounded text-xs font-medium border ${
                metrics.currentState === st && isRunning
                  ? 'bg-blue-50 text-blue-700 border-blue-300 font-bold'
                  : 'bg-slate-50 text-slate-600 border-slate-200'
              }`}
            >
              {st}
            </span>
          ))}
        </div>
      </div>

      {/* Metric Gauge Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {/* Metric 1 */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
          <div className="text-[10px] text-slate-500 uppercase font-bold mb-1 flex items-center justify-between">
            <span>TOTAL SCRAPED</span>
            <Database className="w-3.5 h-3.5 text-blue-500" />
          </div>
          <div className="text-2xl font-bold text-blue-600 font-mono">
            {metrics.totalScraped}
          </div>
          <span className="text-[10px] text-slate-400">of ~{metrics.totalProjectsFound} total</span>
        </div>

        {/* Metric 2 */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
          <div className="text-[10px] text-slate-500 uppercase font-bold mb-1 flex items-center justify-between">
            <span>SPEED</span>
            <Gauge className="w-3.5 h-3.5 text-emerald-500" />
          </div>
          <div className="text-2xl font-bold text-slate-800 font-mono">
            {metrics.speedRecordsPerMin} <span className="text-xs font-normal text-slate-500">r/m</span>
          </div>
          <span className="text-[10px] text-slate-400">Playwright workers</span>
        </div>

        {/* Metric 3 */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
          <div className="text-[10px] text-slate-500 uppercase font-bold mb-1 flex items-center justify-between">
            <span>CAPTCHA SUCCESS</span>
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
          </div>
          <div className="text-2xl font-bold text-emerald-600 font-mono">
            {Math.round((metrics.captchaSuccesses / (metrics.captchaAttempts || 1)) * 100)}%
          </div>
          <span className="text-[10px] text-slate-400">ddddocr inference</span>
        </div>

        {/* Metric 4 */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
          <div className="text-[10px] text-slate-500 uppercase font-bold mb-1 flex items-center justify-between">
            <span>FAILED RECORDS</span>
            <ShieldAlert className="w-3.5 h-3.5 text-rose-500" />
          </div>
          <div className="text-2xl font-bold text-rose-500 font-mono">
            {metrics.failedCount}
          </div>
          <span className="text-[10px] text-slate-400">{metrics.retryCount} auto-retries</span>
        </div>

        {/* Metric 5 */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
          <div className="text-[10px] text-slate-500 uppercase font-bold mb-1 flex items-center justify-between">
            <span>BROWSER HEALTH</span>
            <Cpu className="w-3.5 h-3.5 text-blue-500" />
          </div>
          <div className="text-sm font-bold text-slate-800 truncate mt-1">
            {metrics.browserHealth}
          </div>
          <span className="text-[10px] text-slate-400">{metrics.browserInstancesCount} Chromium instances</span>
        </div>

        {/* Metric 6 */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
          <div className="text-[10px] text-slate-500 uppercase font-bold mb-1 flex items-center justify-between">
            <span>EST. REMAINING</span>
            <Clock className="w-3.5 h-3.5 text-amber-500" />
          </div>
          <div className="text-lg font-bold text-slate-800 font-mono">
            {Math.floor(metrics.estimatedRemainingSecs / 60)}m {metrics.estimatedRemainingSecs % 60}s
          </div>
          <span className="text-[10px] text-slate-400">Auto-calculated</span>
        </div>
      </div>
    </div>
  );
};
