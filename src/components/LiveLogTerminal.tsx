import React, { useState, useRef, useEffect } from 'react';
import { Terminal, Search, Trash2, Copy, Shield, Check, Filter } from 'lucide-react';
import { ScraperLog } from '../types';

interface LiveLogTerminalProps {
  logs: ScraperLog[];
  onClearLogs: () => void;
}

export const LiveLogTerminal: React.FC<LiveLogTerminalProps> = ({ logs, onClearLogs }) => {
  const [filterLevel, setFilterLevel] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [autoScroll, setAutoScroll] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (autoScroll) {
      terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs, autoScroll]);

  const filteredLogs = logs.filter(l => {
    const matchesLevel = filterLevel === 'ALL' || l.level.toUpperCase() === filterLevel;
    const matchesSearch = l.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (l.state && l.state.toLowerCase().includes(searchQuery.toLowerCase())) ||
                          (l.projectRef && l.projectRef.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesLevel && matchesSearch;
  });

  const handleCopy = () => {
    const text = logs.map(l => `[${l.timestamp}] [${l.level.toUpperCase()}] ${l.message}`).join('\n');
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getLogTagStyle = (level: string) => {
    switch (level) {
      case 'success':
        return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
      case 'captcha':
        return 'text-teal-300 bg-teal-500/10 border-teal-500/20';
      case 'warn':
        return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
      case 'error':
        return 'text-rose-400 bg-rose-500/10 border-rose-500/20';
      case 'debug':
        return 'text-purple-400 bg-purple-500/10 border-purple-500/20';
      default:
        return 'text-indigo-300 bg-indigo-500/10 border-indigo-500/20';
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col h-[400px]">
      {/* Terminal Toolbar */}
      <div className="bg-slate-800 px-4 py-2.5 border-b border-slate-700 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-blue-400" />
          <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">Execution Terminal Log</span>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-700">
            {logs.length} entries
          </span>
        </div>

        {/* Filters & Actions */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Search */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search logs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-slate-900 border border-slate-800 rounded-lg pl-8 pr-3 py-1 text-xs text-slate-300 focus:outline-none focus:border-indigo-500 w-36"
            />
          </div>

          {/* Level Filter */}
          <select
            value={filterLevel}
            onChange={(e) => setFilterLevel(e.target.value)}
            className="bg-slate-900 border border-slate-800 rounded-lg px-2 py-1 text-xs text-slate-300 focus:outline-none focus:border-indigo-500"
          >
            <option value="ALL">All Levels</option>
            <option value="INFO">INFO</option>
            <option value="SUCCESS">SUCCESS</option>
            <option value="CAPTCHA">CAPTCHA</option>
            <option value="WARN">WARN</option>
            <option value="ERROR">ERROR</option>
          </select>

          {/* Auto Scroll */}
          <label className="flex items-center gap-1.5 text-slate-400 text-[11px] cursor-pointer">
            <input
              type="checkbox"
              checked={autoScroll}
              onChange={(e) => setAutoScroll(e.target.checked)}
              className="w-3.5 h-3.5 rounded text-indigo-600 bg-slate-900 border-slate-700"
            />
            Auto-Scroll
          </label>

          <button
            onClick={handleCopy}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
            title="Copy logs to clipboard"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>

          <button
            onClick={onClearLogs}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-rose-400 transition"
            title="Clear terminal"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Terminal Body */}
      <div className="flex-1 p-4 bg-slate-950 font-mono text-[11px] overflow-y-auto space-y-1.5 text-slate-300 select-text leading-relaxed">
        {filteredLogs.length === 0 ? (
          <div className="text-slate-600 italic text-center py-12">
            No log messages matching filters.
          </div>
        ) : (
          filteredLogs.map((log) => (
            <div key={log.id} className="flex items-start gap-2.5 hover:bg-slate-900/60 p-0.5 rounded transition">
              <span className="text-slate-500 text-[10px] whitespace-nowrap shrink-0">{log.timestamp}</span>
              <span className={`px-1.5 py-0.2 rounded text-[9px] font-bold uppercase border shrink-0 ${getLogTagStyle(log.level)}`}>
                {log.level}
              </span>
              <span className="break-all font-mono text-slate-300 flex-1">{log.message}</span>
            </div>
          ))
        )}
        <div ref={terminalEndRef} />
      </div>
    </div>
  );
};
