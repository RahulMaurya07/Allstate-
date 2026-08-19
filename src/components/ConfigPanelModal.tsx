import React, { useState } from 'react';
import { X, Settings, Sliders, Shield, Download, FileText, Cpu, Database } from 'lucide-react';
import { ScraperConfig } from '../types';

interface ConfigPanelModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: ScraperConfig;
  onSaveConfig: (newConfig: ScraperConfig) => void;
}

export const ConfigPanelModal: React.FC<ConfigPanelModalProps> = ({
  isOpen,
  onClose,
  config,
  onSaveConfig
}) => {
  const [formData, setFormData] = useState<ScraperConfig>(config);

  if (!isOpen) return null;

  const handleChange = (field: keyof ScraperConfig, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveConfig(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white border border-slate-200 rounded-xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden text-slate-800">
        {/* Header */}
        <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-blue-50 rounded-lg text-blue-600 border border-blue-100">
              <Sliders className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 uppercase tracking-tight">Scraper Engine & Browser Settings</h2>
              <p className="text-xs text-slate-500">
                Adjust Playwright timeouts, ddddocr CAPTCHA retries, concurrency, and checkpoint settings.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-6 text-xs bg-slate-50/30">
          {/* Section 1: Browser & Playwright */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-blue-600 uppercase tracking-wider flex items-center gap-2 border-b border-slate-200 pb-2">
              <Cpu className="w-4 h-4 text-blue-600" />
              Browser & Network Settings
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center justify-between p-3.5 bg-white rounded-xl border border-slate-200 shadow-xs">
                <div>
                  <span className="font-bold text-slate-800 block">Headless Browser</span>
                  <span className="text-[11px] text-slate-500">Run Playwright chromium without visible UI</span>
                </div>
                <input
                  type="checkbox"
                  checked={formData.headless}
                  onChange={(e) => handleChange('headless', e.target.checked)}
                  className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 border-slate-300"
                />
              </div>

              <div className="flex items-center justify-between p-3.5 bg-white rounded-xl border border-slate-200 shadow-xs">
                <div>
                  <span className="font-bold text-slate-800 block">Auto-Download PDFs</span>
                  <span className="text-[11px] text-slate-500">Fetch registration & layout documents</span>
                </div>
                <input
                  type="checkbox"
                  checked={formData.downloadDocuments}
                  onChange={(e) => handleChange('downloadDocuments', e.target.checked)}
                  className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 border-slate-300"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Page Timeout (ms)
                </label>
                <input
                  type="number"
                  value={formData.timeoutMs}
                  onChange={(e) => handleChange('timeoutMs', parseInt(e.target.value) || 30000)}
                  className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-800 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Request Throttle Delay (ms)
                </label>
                <input
                  type="number"
                  value={formData.requestDelayMs}
                  onChange={(e) => handleChange('requestDelayMs', parseInt(e.target.value) || 1000)}
                  className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-800 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Fault Tolerance & Recovery */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-blue-600 uppercase tracking-wider flex items-center gap-2 border-b border-slate-200 pb-2">
              <Shield className="w-4 h-4 text-blue-600" />
              Recovery & CAPTCHA Retry Thresholds
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Max Page Retries
                </label>
                <input
                  type="number"
                  value={formData.maxRetries}
                  onChange={(e) => handleChange('maxRetries', parseInt(e.target.value) || 5)}
                  className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-800 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Max ddddocr OCR Retries
                </label>
                <input
                  type="number"
                  value={formData.maxOcrRetries}
                  onChange={(e) => handleChange('maxOcrRetries', parseInt(e.target.value) || 10)}
                  className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-800 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Concurrent Workers
                </label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  value={formData.concurrentWorkers}
                  onChange={(e) => handleChange('concurrentWorkers', parseInt(e.target.value) || 2)}
                  className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-800 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Checkpointing & Directories */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-blue-600 uppercase tracking-wider flex items-center gap-2 border-b border-slate-200 pb-2">
              <Database className="w-4 h-4 text-blue-600" />
              SQLite Checkpoints & Paths
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Checkpoint Interval (Records)
                </label>
                <input
                  type="number"
                  value={formData.checkpointIntervalRecords}
                  onChange={(e) => handleChange('checkpointIntervalRecords', parseInt(e.target.value) || 10)}
                  className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-800 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Log Level
                </label>
                <select
                  value={formData.logLevel}
                  onChange={(e) => handleChange('logLevel', e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-800 focus:outline-none focus:border-blue-500"
                >
                  <option value="DEBUG">DEBUG (Detailed tracing)</option>
                  <option value="INFO">INFO (Standard production logging)</option>
                  <option value="WARNING">WARNING (Only warnings & errors)</option>
                  <option value="ERROR">ERROR (Only critical failures)</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block font-bold text-slate-700 mb-1">
                  Downloads Folder Location
                </label>
                <input
                  type="text"
                  value={formData.outputDirectory}
                  onChange={(e) => handleChange('outputDirectory', e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-800 font-mono focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Form Actions */}
          <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg text-xs font-bold uppercase text-white bg-blue-600 hover:bg-blue-700 shadow-sm transition"
            >
              Save Scraper Settings
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
