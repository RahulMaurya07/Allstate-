import React, { useState } from 'react';
import { X, Building2, MapPin, Layers, DollarSign, FileText, Sparkles, CheckCircle, ExternalLink, ShieldAlert, Download, Share2, HardHat, Phone, UserCheck, Award } from 'lucide-react';
import { ReraProject, ReraPromoter, ReraLocation, ReraFinancial, ReraDocument } from '../types';

interface ProjectDetailModalProps {
  project: ReraProject | null;
  promoter?: ReraPromoter;
  location?: ReraLocation;
  financial?: ReraFinancial;
  documents?: ReraDocument[];
  onClose: () => void;
  onRunAiAnalysis: (project: ReraProject) => void;
  aiAnalysisText?: string | null;
  isAiLoading?: boolean;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  promoter,
  location,
  financial,
  documents = [],
  onClose,
  onRunAiAnalysis,
  aiAnalysisText,
  isAiLoading
}) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white border border-slate-200 rounded-xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden text-slate-800">
        {/* Header */}
        <div className="p-5 border-b border-slate-200 flex items-start justify-between bg-slate-50">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-mono text-xs font-bold text-blue-700 px-2 py-0.5 rounded bg-blue-50 border border-blue-200">
                {project.registrationNumber}
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                <CheckCircle className="w-3 h-3" /> {project.registrationStatus}
              </span>
            </div>
            <h2 className="text-xl font-bold text-slate-900">{project.projectName}</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {project.category} • {project.state}, {project.district}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onRunAiAnalysis(project)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold uppercase bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              Gemini AI Legal Risk Check
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-xs text-slate-700 bg-slate-50/20">
          {/* Gemini AI Result Box if loaded */}
          {isAiLoading && (
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl flex items-center gap-3 animate-pulse">
              <Sparkles className="w-5 h-5 text-blue-600 animate-spin" />
              <div>
                <h4 className="font-bold text-slate-900">Generating Legal Risk Assessment...</h4>
                <p className="text-[11px] text-slate-600">Gemini 2.5 is reviewing RERA compliance documents, promoter past track record, and encumbrance declarations.</p>
              </div>
            </div>
          )}

          {aiAnalysisText && !isAiLoading && (
            <div className="p-5 bg-blue-50/80 border border-blue-200 rounded-xl space-y-2">
              <div className="flex items-center gap-2 text-blue-900 font-bold text-sm">
                <Sparkles className="w-4 h-4 text-amber-500" />
                Gemini AI RERA Compliance Report
              </div>
              <div className="text-slate-800 whitespace-pre-wrap font-sans text-xs leading-relaxed bg-white p-4 rounded-lg border border-blue-200 shadow-xs">
                {aiAnalysisText}
              </div>
            </div>
          )}

          {/* Grid 1: Project Specs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3 shadow-xs">
              <h3 className="font-bold text-slate-900 uppercase tracking-tight flex items-center gap-2 border-b border-slate-100 pb-2">
                <Building2 className="w-4 h-4 text-blue-600" />
                Project Specifications
              </h3>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-slate-400 font-bold block text-[10px]">TOTAL UNITS</span>
                  <span className="font-bold text-slate-900 text-sm">{project.totalUnits} Units</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold block text-[10px]">LAND AREA</span>
                  <span className="font-bold text-slate-900 text-sm">{project.totalLandAreaSqMtr.toLocaleString()} sq.m</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold block text-[10px]">TOWERS / FLOORS</span>
                  <span className="font-semibold text-slate-800">{project.towersCount} Towers ({project.floorsCount} Floors)</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold block text-[10px]">PARKING SPACES</span>
                  <span className="font-semibold text-slate-800">{project.parkingSpaces} Spots</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold block text-[10px]">REGISTRATION DATE</span>
                  <span className="font-semibold text-slate-800">{project.registrationDate}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold block text-[10px]">EXPIRY DATE</span>
                  <span className="font-bold text-emerald-600">{project.expiryDate}</span>
                </div>
              </div>

              <div className="pt-2">
                <span className="text-slate-400 font-bold block text-[10px] mb-1">AMENITIES DECLARED</span>
                <div className="flex flex-wrap gap-1.5">
                  {project.amenities.map((a, i) => (
                    <span key={i} className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-semibold border border-slate-200">
                      {a}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Promoter Info */}
            {promoter && (
              <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3 shadow-xs">
                <h3 className="font-bold text-slate-900 uppercase tracking-tight flex items-center gap-2 border-b border-slate-100 pb-2">
                  <Layers className="w-4 h-4 text-blue-600" />
                  Promoter / Builder Profile
                </h3>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{promoter.promoterName}</h4>
                  <span className="text-[11px] text-slate-500 font-medium">{promoter.companyType}</span>
                </div>

                <div className="space-y-1 font-mono text-[11px] bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                  <div><span className="text-slate-400">CIN:</span> <span className="text-slate-800 font-semibold">{promoter.cin}</span></div>
                  <div><span className="text-slate-400">GST:</span> <span className="text-slate-800 font-semibold">{promoter.gstin}</span></div>
                  <div><span className="text-slate-400">PAN:</span> <span className="text-slate-800 font-semibold">{promoter.pan}</span></div>
                </div>

                <div className="text-xs space-y-1">
                  <div><span className="text-slate-500 font-medium">Phone:</span> {promoter.phone}</div>
                  <div><span className="text-slate-500 font-medium">Email:</span> {promoter.email}</div>
                  <div>
                    <a href={promoter.website} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline font-bold flex items-center gap-1">
                      {promoter.website} <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Section: Key Technical Consultants & Certificate Signatories */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3 shadow-xs">
            <h3 className="font-bold text-slate-900 uppercase tracking-tight flex items-center justify-between border-b border-slate-100 pb-2">
              <span className="flex items-center gap-2">
                <HardHat className="w-4 h-4 text-amber-600" />
                Key Technical Consultants & Certificate Signatories (Form 1, 2 & 3)
              </span>
              <span className="text-[10px] font-bold text-slate-500 uppercase bg-slate-100 px-2 py-0.5 rounded">
                Scraped & Verified
              </span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
              {/* Architect */}
              <div className="p-3 bg-amber-50/50 border border-amber-200/80 rounded-lg space-y-1">
                <div className="text-[10px] font-bold uppercase text-amber-800 flex items-center gap-1">
                  <UserCheck className="w-3 h-3 text-amber-600" />
                  Architect
                </div>
                <div className="font-bold text-slate-900 text-xs">
                  {project.architectName || 'Not Disclosed'}
                </div>
                <div className="text-[11px] text-slate-600 font-mono flex items-center gap-1">
                  <Phone className="w-3 h-3 text-slate-400 shrink-0" />
                  {project.architectContact || 'N/A'}
                </div>
              </div>

              {/* Structural Engineer */}
              <div className="p-3 bg-blue-50/50 border border-blue-200/80 rounded-lg space-y-1">
                <div className="text-[10px] font-bold uppercase text-blue-800 flex items-center gap-1">
                  <Award className="w-3 h-3 text-blue-600" />
                  Structural Engineer
                </div>
                <div className="font-bold text-slate-900 text-xs">
                  {project.structuralEngineerName || 'Not Disclosed'}
                </div>
                <div className="text-[11px] text-slate-600 font-mono">
                  {project.structuralEngineerContact || 'N/A'}
                </div>
              </div>

              {/* Contractor */}
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
                <div className="text-[10px] font-bold uppercase text-slate-700 flex items-center gap-1">
                  <HardHat className="w-3 h-3 text-slate-600" />
                  Contractor / Builder
                </div>
                <div className="font-bold text-slate-900 text-xs">
                  {project.contractorName || 'Not Disclosed'}
                </div>
                <div className="text-[11px] text-slate-600 font-mono">
                  {project.contractorContact || 'N/A'}
                </div>
              </div>

              {/* CA / Auditor */}
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
                <div className="text-[10px] font-bold uppercase text-slate-700 flex items-center gap-1">
                  <FileText className="w-3 h-3 text-emerald-600" />
                  Chartered Accountant
                </div>
                <div className="font-bold text-slate-900 text-xs">
                  {project.caName || 'N/A'}
                </div>
                <div className="text-[11px] text-slate-600 font-mono">
                  {project.caContact || 'N/A'}
                </div>
              </div>
            </div>
          </div>

          {/* Grid 2: Location & Financials */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {location && (
              <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2 shadow-xs">
                <h3 className="font-bold text-slate-900 uppercase tracking-tight flex items-center gap-2 border-b border-slate-100 pb-2">
                  <MapPin className="w-4 h-4 text-blue-600" />
                  Location & Site Address
                </h3>
                <p className="text-xs text-slate-800 font-semibold">{location.fullAddress}</p>
                <div className="text-xs text-slate-500 font-mono">
                  Survey No: {location.surveyNumber} • PIN: {location.pincode}
                </div>
                <div className="text-xs text-blue-600 font-mono font-bold">
                  Coordinates: {location.latitude}° N, {location.longitude}° E
                </div>
              </div>
            )}

            {financial && (
              <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2 shadow-xs">
                <h3 className="font-bold text-slate-900 uppercase tracking-tight flex items-center gap-2 border-b border-slate-100 pb-2">
                  <DollarSign className="w-4 h-4 text-blue-600" />
                  Declared Project Financials
                </h3>
                <div className="flex items-baseline justify-between">
                  <span className="text-slate-500 text-xs font-medium">Total Project Value:</span>
                  <span className="text-base font-bold text-emerald-600 font-mono">₹{financial.totalProjectValueCr} Crores</span>
                </div>
                <div className="text-xs text-slate-700 space-y-1">
                  <div>Construction Cost: ₹{financial.constructionCostLakhs.toLocaleString()} Lakhs</div>
                  <div>Land Cost: ₹{financial.landCostLakhs.toLocaleString()} Lakhs</div>
                  <div className="pt-2 border-t border-slate-100">
                    <span className="text-slate-400 font-bold block text-[10px]">ENCUMBRANCE STATUS</span>
                    <span className="text-slate-700 italic">{financial.encumbranceDetails}</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Documents Section */}
          {documents.length > 0 && (
            <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3 shadow-xs">
              <h3 className="font-bold text-slate-900 uppercase tracking-tight flex items-center gap-2 border-b border-slate-100 pb-2">
                <FileText className="w-4 h-4 text-blue-600" />
                Uploaded Public RERA Documents ({documents.length})
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {documents.map((doc) => (
                  <div key={doc.id} className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex items-center justify-between gap-3">
                    <div>
                      <span className="font-bold text-slate-900 block text-xs truncate max-w-[240px]">{doc.docTitle}</span>
                      <span className="text-[10px] text-slate-500 font-medium">{doc.docCategory} • {doc.fileSizeMb} MB</span>
                    </div>
                    <a
                      href={doc.fileUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-2.5 py-1 rounded bg-blue-600 hover:bg-blue-700 text-white font-bold text-[10px] flex items-center gap-1 transition shrink-0 uppercase"
                    >
                      <Download className="w-3 h-3" /> PDF
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
          <a
            href={project.projectPageUrl}
            target="_blank"
            rel="noreferrer"
            className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1"
          >
            Visit Official State Portal Page <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-lg text-xs font-semibold text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 transition"
          >
            Close Detail View
          </button>
        </div>
      </div>
    </div>
  );
};
