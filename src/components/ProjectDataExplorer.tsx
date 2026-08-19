import React, { useState } from 'react';
import { Search, Filter, Eye, Download, FileText, Sparkles, Building2, MapPin, DollarSign, ShieldAlert, BarChart3, CheckCircle, ExternalLink, Layers, HardHat, Phone, UserCheck, Trash2, CheckSquare, Square } from 'lucide-react';
import { ReraProject, ReraPromoter, ReraLocation, ReraFinancial, ReraDocument, FailedRecord } from '../types';

interface ProjectDataExplorerProps {
  projects: ReraProject[];
  promoters: ReraPromoter[];
  locations: ReraLocation[];
  financials: ReraFinancial[];
  documents: ReraDocument[];
  failedRecords: FailedRecord[];
  selectedProjectIds?: string[];
  onToggleSelectProject?: (id: string) => void;
  onToggleSelectAll?: (ids: string[]) => void;
  onSelectProject: (project: ReraProject) => void;
  onAnalyzeProjectWithAi: (project: ReraProject) => void;
  onExportExcel: () => void;
  onOpenCleanModal?: () => void;
  onOpenScrapeReraIdModal?: () => void;
  onOpenExportModal?: () => void;
}

export const ProjectDataExplorer: React.FC<ProjectDataExplorerProps> = ({
  projects,
  promoters,
  locations,
  financials,
  documents,
  failedRecords,
  selectedProjectIds = [],
  onToggleSelectProject,
  onToggleSelectAll,
  onSelectProject,
  onAnalyzeProjectWithAi,
  onExportExcel,
  onOpenCleanModal,
  onOpenScrapeReraIdModal,
  onOpenExportModal
}) => {
  const [activeTab, setActiveTab] = useState<'projects' | 'consultants' | 'promoters' | 'locations' | 'financials' | 'documents' | 'failed'>('projects');
  const [searchQuery, setSearchQuery] = useState('');
  const [stateFilter, setStateFilter] = useState('ALL');
  const [typeFilter, setTypeFilter] = useState('ALL');

  // Available unique states
  const uniqueStates = Array.from(new Set(projects.map(p => p.state)));

  // Filter logic
  const filteredProjects = projects.filter(p => {
    const matchesState = stateFilter === 'ALL' || p.state === stateFilter;
    const matchesType = typeFilter === 'ALL' || p.projectType === typeFilter;
    const matchesSearch = p.projectName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.registrationNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.district.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.city.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesState && matchesType && matchesSearch;
  });

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm flex flex-col">
      {/* Tab Navigation */}
      <div className="bg-slate-50 border-b border-slate-200 px-4 pt-2.5 flex items-center justify-between overflow-x-auto gap-2">
        <div className="flex items-center gap-1">
          <button
            onClick={() => setActiveTab('projects')}
            className={`flex items-center gap-2 px-4 py-2 rounded-t-lg text-xs font-bold uppercase tracking-wider border-t border-x transition ${
              activeTab === 'projects'
                ? 'bg-white border-slate-200 text-blue-600 shadow-sm'
                : 'border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-100/60'
            }`}
          >
            <Building2 className="w-4 h-4" />
            Projects ({filteredProjects.length})
          </button>

          <button
            onClick={() => setActiveTab('consultants')}
            className={`flex items-center gap-2 px-4 py-2 rounded-t-lg text-xs font-bold uppercase tracking-wider border-t border-x transition ${
              activeTab === 'consultants'
                ? 'bg-white border-slate-200 text-blue-600 shadow-sm'
                : 'border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-100/60'
            }`}
          >
            <HardHat className="w-4 h-4 text-amber-600" />
            Consultants & Professionals
          </button>

          <button
            onClick={() => setActiveTab('promoters')}
            className={`flex items-center gap-2 px-4 py-2 rounded-t-lg text-xs font-bold uppercase tracking-wider border-t border-x transition ${
              activeTab === 'promoters'
                ? 'bg-white border-slate-200 text-blue-600 shadow-sm'
                : 'border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-100/60'
            }`}
          >
            <Layers className="w-4 h-4" />
            Promoters ({promoters.length})
          </button>

          <button
            onClick={() => setActiveTab('locations')}
            className={`flex items-center gap-2 px-4 py-2 rounded-t-lg text-xs font-bold uppercase tracking-wider border-t border-x transition ${
              activeTab === 'locations'
                ? 'bg-white border-slate-200 text-blue-600 shadow-sm'
                : 'border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-100/60'
            }`}
          >
            <MapPin className="w-4 h-4" />
            Location & GIS
          </button>

          <button
            onClick={() => setActiveTab('financials')}
            className={`flex items-center gap-2 px-4 py-2 rounded-t-lg text-xs font-bold uppercase tracking-wider border-t border-x transition ${
              activeTab === 'financials'
                ? 'bg-white border-slate-200 text-blue-600 shadow-sm'
                : 'border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-100/60'
            }`}
          >
            <DollarSign className="w-4 h-4" />
            Financials
          </button>

          <button
            onClick={() => setActiveTab('documents')}
            className={`flex items-center gap-2 px-4 py-2 rounded-t-lg text-xs font-bold uppercase tracking-wider border-t border-x transition ${
              activeTab === 'documents'
                ? 'bg-white border-slate-200 text-blue-600 shadow-sm'
                : 'border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-100/60'
            }`}
          >
            <FileText className="w-4 h-4" />
            Documents ({documents.length})
          </button>

          <button
            onClick={() => setActiveTab('failed')}
            className={`flex items-center gap-2 px-4 py-2 rounded-t-lg text-xs font-bold uppercase tracking-wider border-t border-x transition ${
              activeTab === 'failed'
                ? 'bg-white border-slate-200 text-rose-600 shadow-sm'
                : 'border-transparent text-slate-600 hover:text-rose-600 hover:bg-slate-100/60'
            }`}
          >
            <ShieldAlert className="w-4 h-4" />
            Failed ({failedRecords.length})
          </button>
        </div>

        <div className="flex items-center gap-2 mb-1 flex-wrap justify-end">
          {onOpenScrapeReraIdModal && (
            <button
              onClick={onOpenScrapeReraIdModal}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white shadow-sm transition"
              title="Scrape specific project by RERA Registration Number"
            >
              <Search className="w-3.5 h-3.5" />
              Scrape by RERA ID
            </button>
          )}

          {onOpenCleanModal && (
            <button
              onClick={onOpenCleanModal}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 transition"
              title="Clean Database / Start Fresh"
            >
              <Trash2 className="w-3.5 h-3.5 text-rose-600" />
              Clean DB
            </button>
          )}

          <button
            onClick={onOpenExportModal || onExportExcel}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm transition"
          >
            <Download className="w-3.5 h-3.5" />
            Export Excel Options
          </button>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="p-3 bg-slate-50/50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search projects, registration numbers, cities, promoters..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-slate-300 rounded-lg pl-9 pr-4 py-1.5 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex items-center gap-2">
          {/* State Filter */}
          <select
            value={stateFilter}
            onChange={(e) => setStateFilter(e.target.value)}
            className="bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-slate-800 focus:outline-none focus:border-blue-500 font-medium"
          >
            <option value="ALL">All States ({uniqueStates.length})</option>
            {uniqueStates.map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>

          {/* Type Filter */}
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-slate-800 focus:outline-none focus:border-blue-500 font-medium"
          >
            <option value="ALL">All Project Types</option>
            <option value="Residential">Residential</option>
            <option value="Commercial">Commercial</option>
            <option value="Mixed Development">Mixed Development</option>
            <option value="Plotted Land">Plotted Land</option>
          </select>
        </div>
      </div>

      {/* Selected Items Floating Info Banner */}
      {selectedProjectIds.length > 0 && (
        <div className="px-4 py-2 bg-blue-50 border-b border-blue-200 flex items-center justify-between text-xs text-blue-900 font-medium">
          <div className="flex items-center gap-2">
            <CheckSquare className="w-4 h-4 text-blue-600" />
            <span>
              <strong>{selectedProjectIds.length}</strong> project(s) checked for export.
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => onToggleSelectAll && onToggleSelectAll([])}
              className="text-xs text-blue-700 hover:underline"
            >
              Clear Selection
            </button>
            <button
              onClick={onOpenExportModal || onExportExcel}
              className="px-3 py-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded text-[11px] shadow-xs flex items-center gap-1.5"
            >
              <Download className="w-3 h-3" />
              Export {selectedProjectIds.length} Selected to Excel
            </button>
          </div>
        </div>
      )}

      {/* Tab Content */}
      <div className="overflow-x-auto min-h-[360px]">
        {/* Tab 1: Projects */}
        {activeTab === 'projects' && (
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100 text-slate-600 text-[10px] font-bold border-b border-slate-200 uppercase tracking-wider">
              <tr>
                <th className="py-3 px-3 w-8">
                  <input
                    type="checkbox"
                    checked={
                      filteredProjects.length > 0 &&
                      filteredProjects.every((p) => selectedProjectIds.includes(p.id))
                    }
                    onChange={(e) => {
                      if (!onToggleSelectAll) return;
                      if (e.target.checked) {
                        onToggleSelectAll(filteredProjects.map((p) => p.id));
                      } else {
                        onToggleSelectAll([]);
                      }
                    }}
                    className="rounded border-slate-300 text-blue-600 focus:ring-0"
                  />
                </th>
                <th className="py-3 px-4">Reg Number</th>
                <th className="py-3 px-4">Project Name & Type</th>
                <th className="py-3 px-4">State & District</th>
                <th className="py-3 px-4">Stage & Status</th>
                <th className="py-3 px-4">Units & Area</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredProjects.map((p) => {
                const isChecked = selectedProjectIds.includes(p.id);
                return (
                  <tr
                    key={p.id}
                    className={`hover:bg-slate-50/80 transition ${
                      isChecked ? 'bg-blue-50/40' : ''
                    }`}
                  >
                    <td className="py-3.5 px-3">
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => onToggleSelectProject && onToggleSelectProject(p.id)}
                        className="rounded border-slate-300 text-blue-600 focus:ring-0"
                      />
                    </td>
                    <td className="py-3.5 px-4 font-mono font-bold text-blue-600">
                      {p.registrationNumber}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="font-bold text-slate-900 block text-sm">{p.projectName}</span>
                      <span className="text-[11px] text-slate-500">{p.category} • {p.projectType}</span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="text-slate-800 font-semibold block">{p.state}</span>
                      <span className="text-[11px] text-slate-500">{p.district}, {p.city}</span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 mb-1">
                        <CheckCircle className="w-3 h-3 text-emerald-600" /> {p.registrationStatus}
                      </span>
                      <span className="block text-[11px] text-slate-500">Expires: {p.expiryDate}</span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="font-semibold text-slate-800 block">{p.totalUnits} Units</span>
                      <span className="text-[11px] text-slate-500">{p.totalLandAreaSqMtr.toLocaleString()} sq.m land</span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => onAnalyzeProjectWithAi(p)}
                          className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 transition"
                          title="Analyze with Gemini Legal AI"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                          AI Legal
                        </button>
                        <button
                          onClick={() => onSelectProject(p)}
                          className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 transition"
                        >
                          <Eye className="w-3.5 h-3.5 text-slate-600" />
                          Inspect
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}

        {/* Tab 1.5: Technical Consultants & Certificate Signatories */}
        {activeTab === 'consultants' && (
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100 text-slate-600 text-[10px] font-bold border-b border-slate-200 uppercase tracking-wider">
              <tr>
                <th className="py-3 px-4">Project & State</th>
                <th className="py-3 px-4">Architect Name & Contact</th>
                <th className="py-3 px-4">Structural Engineer</th>
                <th className="py-3 px-4">Contractor / Builder</th>
                <th className="py-3 px-4">CA / Auditor</th>
                <th className="py-3 px-4 text-right">Certificate Source</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredProjects.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/80 transition">
                  <td className="py-3.5 px-4">
                    <span className="font-bold text-slate-900 block">{p.projectName}</span>
                    <span className="font-mono text-blue-600 text-[11px] block">{p.registrationNumber}</span>
                    <span className="text-[10px] text-slate-500">{p.state} • {p.city}</span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="font-bold text-slate-800 block text-xs flex items-center gap-1">
                      <UserCheck className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                      {p.architectName || 'Not Disclosed'}
                    </span>
                    <span className="text-[11px] text-slate-600 font-mono mt-0.5 block flex items-center gap-1">
                      <Phone className="w-3 h-3 text-slate-400 shrink-0" />
                      {p.architectContact || 'N/A'}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="font-bold text-slate-800 block text-xs">
                      {p.structuralEngineerName || 'Not Disclosed'}
                    </span>
                    <span className="text-[11px] text-slate-500 font-mono mt-0.5 block">
                      {p.structuralEngineerContact || 'N/A'}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="font-bold text-slate-800 block text-xs">
                      {p.contractorName || 'Not Disclosed'}
                    </span>
                    <span className="text-[11px] text-slate-500 font-mono mt-0.5 block">
                      {p.contractorContact || 'N/A'}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="font-semibold text-slate-800 block text-xs">
                      {p.caName || 'N/A'}
                    </span>
                    <span className="text-[11px] text-slate-500 font-mono">
                      {p.caContact || 'N/A'}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                      <FileText className="w-3 h-3" />
                      Cert. Form 1, 2 & 3
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* Tab 2: Promoters */}
        {activeTab === 'promoters' && (
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100 text-slate-600 text-[10px] font-bold border-b border-slate-200 uppercase tracking-wider">
              <tr>
                <th className="py-3 px-4">Promoter / Builder Name</th>
                <th className="py-3 px-4">Company Type</th>
                <th className="py-3 px-4">CIN / GSTIN / PAN</th>
                <th className="py-3 px-4">Contact Info</th>
                <th className="py-3 px-4 text-right">Past Track Record</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {promoters.map((pr) => (
                <tr key={pr.projectId} className="hover:bg-slate-50/80 transition">
                  <td className="py-3.5 px-4">
                    <span className="font-bold text-slate-900 block text-sm">{pr.promoterName}</span>
                    <a
                      href={pr.website}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-blue-600 hover:underline flex items-center gap-1 mt-0.5"
                    >
                      {pr.website} <ExternalLink className="w-3 h-3" />
                    </a>
                  </td>
                  <td className="py-3.5 px-4 text-slate-700 font-medium">{pr.companyType}</td>
                  <td className="py-3.5 px-4 font-mono text-[11px] space-y-0.5">
                    <div className="text-slate-800">CIN: {pr.cin}</div>
                    <div className="text-slate-500">GST: {pr.gstin}</div>
                    <div className="text-slate-500">PAN: {pr.pan}</div>
                  </td>
                  <td className="py-3.5 px-4 text-slate-700">
                    <div>{pr.phone}</div>
                    <div className="text-slate-500">{pr.email}</div>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <span className="font-bold text-blue-600 font-mono text-sm">{pr.pastProjectsCount} Projects</span>
                    <span className="block text-[11px] text-slate-500">Delivered in India</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* Tab 3: Locations */}
        {activeTab === 'locations' && (
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100 text-slate-600 text-[10px] font-bold border-b border-slate-200 uppercase tracking-wider">
              <tr>
                <th className="py-3 px-4">State & District</th>
                <th className="py-3 px-4">Locality & Survey No</th>
                <th className="py-3 px-4">Pincode</th>
                <th className="py-3 px-4">GIS Coordinates</th>
                <th className="py-3 px-4">Full Site Address</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {locations.map((loc) => (
                <tr key={loc.projectId} className="hover:bg-slate-50/80 transition">
                  <td className="py-3.5 px-4">
                    <span className="font-bold text-slate-800 block">{loc.state}</span>
                    <span className="text-slate-500">{loc.district}, {loc.city}</span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="text-slate-800 block font-medium">{loc.locality}</span>
                    <span className="text-slate-500 font-mono text-[11px]">{loc.surveyNumber}</span>
                  </td>
                  <td className="py-3.5 px-4 font-mono font-bold text-slate-700">{loc.pincode}</td>
                  <td className="py-3.5 px-4 font-mono text-blue-600 font-bold text-[11px]">
                    {loc.latitude.toFixed(4)}° N, {loc.longitude.toFixed(4)}° E
                  </td>
                  <td className="py-3.5 px-4 text-slate-700 max-w-xs truncate">{loc.fullAddress}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* Tab 4: Financials */}
        {activeTab === 'financials' && (
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100 text-slate-600 text-[10px] font-bold border-b border-slate-200 uppercase tracking-wider">
              <tr>
                <th className="py-3 px-4">Project Ref</th>
                <th className="py-3 px-4">Estimated Total Cost</th>
                <th className="py-3 px-4">Construction Cost</th>
                <th className="py-3 px-4">Land Cost</th>
                <th className="py-3 px-4">Encumbrances Declared</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono">
              {financials.map((f) => (
                <tr key={f.projectId} className="hover:bg-slate-50/80 transition">
                  <td className="py-3.5 px-4 font-bold text-blue-600">{f.projectId}</td>
                  <td className="py-3.5 px-4 font-bold text-emerald-600 text-sm">
                    ₹{f.totalProjectValueCr} Crores
                  </td>
                  <td className="py-3.5 px-4 text-slate-800">₹{f.constructionCostLakhs.toLocaleString()} Lakhs</td>
                  <td className="py-3.5 px-4 text-slate-800">₹{f.landCostLakhs.toLocaleString()} Lakhs</td>
                  <td className="py-3.5 px-4 font-sans">
                    {f.encumbrancesDeclared ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200">
                        Pledged / Encumbered
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                        Unencumbered
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* Tab 5: Documents */}
        {activeTab === 'documents' && (
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100 text-slate-600 text-[10px] font-bold border-b border-slate-200 uppercase tracking-wider">
              <tr>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Document Title</th>
                <th className="py-3 px-4">Project Name</th>
                <th className="py-3 px-4">File Format & Size</th>
                <th className="py-3 px-4 text-right">Download Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {documents.map((d) => (
                <tr key={d.id} className="hover:bg-slate-50/80 transition">
                  <td className="py-3.5 px-4">
                    <span className="font-bold text-blue-700 bg-blue-50 border border-blue-200 px-2.5 py-0.5 rounded text-[11px]">
                      {d.docCategory}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-slate-900">{d.docTitle}</td>
                  <td className="py-3.5 px-4 text-slate-700">{d.projectName}</td>
                  <td className="py-3.5 px-4 font-mono text-slate-500">{d.fileType} • {d.fileSizeMb} MB</td>
                  <td className="py-3.5 px-4 text-right">
                    <a
                      href={d.fileUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold uppercase bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Download
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* Tab 6: Failed Records Log */}
        {activeTab === 'failed' && (
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100 text-slate-600 text-[10px] font-bold border-b border-slate-200 uppercase tracking-wider">
              <tr>
                <th className="py-3 px-4">State & Page</th>
                <th className="py-3 px-4">Project Ref</th>
                <th className="py-3 px-4">Failure Category</th>
                <th className="py-3 px-4">Error Diagnostics</th>
                <th className="py-3 px-4 text-right">Retry Count</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono">
              {failedRecords.map((fr) => (
                <tr key={fr.id} className="hover:bg-slate-50/80 transition">
                  <td className="py-3.5 px-4 text-slate-800 font-sans font-medium">
                    {fr.state} (Page {fr.pageNumber})
                  </td>
                  <td className="py-3.5 px-4 font-bold text-rose-600">{fr.projectRef}</td>
                  <td className="py-3.5 px-4 font-sans">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200">
                      {fr.errorCategory}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-slate-700 max-w-sm font-sans">{fr.errorReason}</td>
                  <td className="py-3.5 px-4 text-right font-bold text-amber-600">{fr.retryCount} Retries</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};
