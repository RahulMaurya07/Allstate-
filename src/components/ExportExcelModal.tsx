import React, { useState } from 'react';
import { Download, Filter, FileSpreadsheet, Check, X, Layers, Building2, MapPin, DollarSign, ShieldAlert, CheckSquare } from 'lucide-react';
import { ReraProject, ReraPromoter, ReraLocation, ReraFinancial, ReraDocument, FailedRecord } from '../types';
import { generateReraExcelWorkbook, downloadExcelFile } from '../lib/excelGenerator';

interface ExportExcelModalProps {
  isOpen: boolean;
  onClose: () => void;
  allProjects: ReraProject[];
  filteredProjects: ReraProject[];
  selectedProjectIds: string[];
  promoters: ReraPromoter[];
  locations: ReraLocation[];
  financials: ReraFinancial[];
  documents: ReraDocument[];
  failedRecords: FailedRecord[];
}

export const ExportExcelModal: React.FC<ExportExcelModalProps> = ({
  isOpen,
  onClose,
  allProjects,
  filteredProjects,
  selectedProjectIds,
  promoters,
  locations,
  financials,
  documents,
  failedRecords
}) => {
  const [exportScope, setExportScope] = useState<'all' | 'filtered' | 'selected'>('filtered');
  const [selectedState, setSelectedState] = useState<string>('ALL');
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');
  const [selectedType, setSelectedType] = useState<string>('ALL');

  const [includeSheets, setIncludeSheets] = useState({
    summary: true,
    projects: true,
    consultants: true,
    promoters: true,
    locations: true,
    financials: true,
    documents: true,
    failed: true
  });

  const [customFilename, setCustomFilename] = useState(`RERA_Export_${new Date().toISOString().slice(0, 10)}.xlsx`);

  if (!isOpen) return null;

  // Extract unique states from all projects
  const uniqueStates = Array.from(new Set(allProjects.map((p) => p.state))).sort();

  // Determine base projects array based on scope
  let baseProjects: ReraProject[] = [];
  if (exportScope === 'all') {
    baseProjects = allProjects;
  } else if (exportScope === 'filtered') {
    baseProjects = filteredProjects;
  } else if (exportScope === 'selected') {
    const selectedSet = new Set(selectedProjectIds);
    baseProjects = allProjects.filter((p) => selectedSet.has(p.id));
  }

  // Apply additional modal filters (State, Status, Type)
  const finalExportProjects = baseProjects.filter((p) => {
    if (selectedState !== 'ALL' && p.state !== selectedState) return false;
    if (selectedStatus !== 'ALL' && p.registrationStatus !== selectedStatus) return false;
    if (selectedType !== 'ALL' && p.projectType !== selectedType) return false;
    return true;
  });

  const finalProjectIds = new Set(finalExportProjects.map((p) => p.id));

  // Filter child datasets to match final projects
  const finalPromoters = promoters.filter((pr) => finalProjectIds.has(pr.projectId));
  const finalLocations = locations.filter((loc) => finalProjectIds.has(loc.projectId));
  const finalFinancials = financials.filter((f) => finalProjectIds.has(f.projectId));
  const finalDocuments = documents.filter((d) => finalProjectIds.has(d.projectId));
  const finalFailed = failedRecords;

  const handleExecuteExport = () => {
    const excelBuffer = generateReraExcelWorkbook(
      finalExportProjects,
      includeSheets.promoters ? finalPromoters : [],
      includeSheets.locations ? finalLocations : [],
      includeSheets.financials ? finalFinancials : [],
      includeSheets.documents ? finalDocuments : [],
      includeSheets.failed ? finalFailed : []
    );

    const safeName = customFilename.endsWith('.xlsx') ? customFilename : `${customFilename}.xlsx`;
    downloadExcelFile(excelBuffer, safeName);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-700 rounded-xl max-w-xl w-full shadow-2xl overflow-hidden flex flex-col text-white">
        {/* Header */}
        <div className="p-5 border-b border-slate-800 bg-slate-900/90 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-lg">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                Custom Excel Export Filters
              </h2>
              <p className="text-xs text-slate-400">
                Configure dataset scope, state filters, and worksheet tabs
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
        <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          {/* Section 1: Export Scope */}
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
              1. Select Export Dataset Scope
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
              <button
                type="button"
                onClick={() => setExportScope('filtered')}
                className={`p-3 rounded-xl border text-left transition flex flex-col gap-1 ${
                  exportScope === 'filtered'
                    ? 'bg-emerald-950/60 border-emerald-500 text-white shadow-sm'
                    : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:text-slate-200'
                }`}
              >
                <span className="font-bold text-emerald-300 text-xs">Filtered Results</span>
                <span className="text-[11px] font-mono font-semibold">
                  {filteredProjects.length} Projects
                </span>
                <span className="text-[10px] opacity-75">Matches current search/filter</span>
              </button>

              <button
                type="button"
                onClick={() => setExportScope('all')}
                className={`p-3 rounded-xl border text-left transition flex flex-col gap-1 ${
                  exportScope === 'all'
                    ? 'bg-emerald-950/60 border-emerald-500 text-white shadow-sm'
                    : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:text-slate-200'
                }`}
              >
                <span className="font-bold text-emerald-300 text-xs">All Database</span>
                <span className="text-[11px] font-mono font-semibold">
                  {allProjects.length} Projects
                </span>
                <span className="text-[10px] opacity-75">Entire stored database</span>
              </button>

              <button
                type="button"
                disabled={selectedProjectIds.length === 0}
                onClick={() => setExportScope('selected')}
                className={`p-3 rounded-xl border text-left transition flex flex-col gap-1 ${
                  exportScope === 'selected'
                    ? 'bg-emerald-950/60 border-emerald-500 text-white shadow-sm'
                    : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:text-slate-200 disabled:opacity-40 disabled:cursor-not-allowed'
                }`}
              >
                <span className="font-bold text-emerald-300 text-xs">Checked Only</span>
                <span className="text-[11px] font-mono font-semibold">
                  {selectedProjectIds.length} Selected
                </span>
                <span className="text-[10px] opacity-75">Row checkbox selection</span>
              </button>
            </div>
          </div>

          {/* Section 2: Specific State & Status Filters */}
          <div className="space-y-2 pt-2 border-t border-slate-800">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
              2. Additional Filter Constraints
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                  Filter State
                </label>
                <select
                  value={selectedState}
                  onChange={(e) => setSelectedState(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                >
                  <option value="ALL">All States ({uniqueStates.length})</option>
                  {uniqueStates.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                  Filter Status
                </label>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                >
                  <option value="ALL">All Statuses</option>
                  <option value="Approved">Approved / Registered</option>
                  <option value="Under Review">Under Review</option>
                  <option value="Revoked">Revoked</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                  Filter Project Type
                </label>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                >
                  <option value="ALL">All Project Types</option>
                  <option value="Residential">Residential</option>
                  <option value="Commercial">Commercial</option>
                  <option value="Mixed Development">Mixed Development</option>
                  <option value="Plotted Land">Plotted Land</option>
                </select>
              </div>
            </div>
          </div>

          {/* Export Output Summary Banner */}
          <div className="p-3 bg-slate-800/80 border border-slate-700 rounded-lg flex items-center justify-between text-xs text-slate-200">
            <span className="text-slate-400 font-medium">
              Projects matching export criteria:
            </span>
            <span className="font-mono font-bold text-emerald-400 text-sm">
              {finalExportProjects.length} Projects Ready
            </span>
          </div>

          {/* Section 3: Select Excel Sheets */}
          <div className="space-y-2 pt-2 border-t border-slate-800">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
              3. Excel Workbook Worksheets to Include
            </label>
            <div className="grid grid-cols-2 gap-2 text-xs text-slate-300">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={includeSheets.summary}
                  onChange={(e) => setIncludeSheets({ ...includeSheets, summary: e.target.checked })}
                  className="rounded border-slate-700 text-emerald-600 focus:ring-0"
                />
                <span>Summary Dashboard Stats</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={includeSheets.projects}
                  onChange={(e) => setIncludeSheets({ ...includeSheets, projects: e.target.checked })}
                  className="rounded border-slate-700 text-emerald-600 focus:ring-0"
                />
                <span>Projects General Directory</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={includeSheets.consultants}
                  onChange={(e) => setIncludeSheets({ ...includeSheets, consultants: e.target.checked })}
                  className="rounded border-slate-700 text-emerald-600 focus:ring-0"
                />
                <span>Technical Consultants (Form 1, 2, 3)</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={includeSheets.promoters}
                  onChange={(e) => setIncludeSheets({ ...includeSheets, promoters: e.target.checked })}
                  className="rounded border-slate-700 text-emerald-600 focus:ring-0"
                />
                <span>Promoters & Builders (`{finalPromoters.length}`)</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={includeSheets.locations}
                  onChange={(e) => setIncludeSheets({ ...includeSheets, locations: e.target.checked })}
                  className="rounded border-slate-700 text-emerald-600 focus:ring-0"
                />
                <span>Location & GIS (`{finalLocations.length}`)</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={includeSheets.financials}
                  onChange={(e) => setIncludeSheets({ ...includeSheets, financials: e.target.checked })}
                  className="rounded border-slate-700 text-emerald-600 focus:ring-0"
                />
                <span>Financials & Costs (`{finalFinancials.length}`)</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={includeSheets.documents}
                  onChange={(e) => setIncludeSheets({ ...includeSheets, documents: e.target.checked })}
                  className="rounded border-slate-700 text-emerald-600 focus:ring-0"
                />
                <span>Document & Certificates (`{finalDocuments.length}`)</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={includeSheets.failed}
                  onChange={(e) => setIncludeSheets({ ...includeSheets, failed: e.target.checked })}
                  className="rounded border-slate-700 text-emerald-600 focus:ring-0"
                />
                <span>Failed Scraping Logs (`{finalFailed.length}`)</span>
              </label>
            </div>
          </div>

          {/* Section 4: Filename */}
          <div className="pt-2 border-t border-slate-800">
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Custom Excel Output Filename
            </label>
            <input
              type="text"
              value={customFilename}
              onChange={(e) => setCustomFilename(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-900/90 flex items-center justify-between text-xs">
          <span className="text-slate-400 font-mono">
            {finalExportProjects.length} project rows to export
          </span>
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 font-semibold text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
            >
              Cancel
            </button>
            <button
              disabled={finalExportProjects.length === 0}
              onClick={handleExecuteExport}
              className="flex items-center gap-2 px-5 py-2 font-bold bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white rounded-lg transition shadow-md"
            >
              <Download className="w-4 h-4" />
              Download Filtered Excel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
