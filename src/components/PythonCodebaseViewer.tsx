import React, { useState } from 'react';
import { X, Code2, Folder, FileCode, Copy, Check, Download, Terminal, Cpu } from 'lucide-react';
import JSZip from 'jszip';
import { PYTHON_CODEBASE_FILES } from '../data/pythonCodebase';
import { PythonCodeFile } from '../types';

interface PythonCodebaseViewerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PythonCodebaseViewer: React.FC<PythonCodebaseViewerProps> = ({ isOpen, onClose }) => {
  const [selectedFile, setSelectedFile] = useState<PythonCodeFile>(PYTHON_CODEBASE_FILES[0]);
  const [copied, setCopied] = useState<boolean>(false);
  const [isZipping, setIsZipping] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(selectedFile.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadZip = async () => {
    setIsZipping(true);
    try {
      const zip = new JSZip();
      const reraFolder = zip.folder('rera_scraper') || zip;

      PYTHON_CODEBASE_FILES.forEach(file => {
        reraFolder.file(file.path, file.content);
      });

      const content = await zip.generateAsync({ type: 'blob' });
      const url = window.URL.createObjectURL(content);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'All_India_RERA_Scraper_Python_App.zip';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Error generating zip:', err);
    } finally {
      setIsZipping(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white border border-slate-200 rounded-xl w-full max-w-5xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden text-slate-800">
        {/* Header */}
        <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-blue-50 rounded-lg text-blue-600 border border-blue-100">
              <Code2 className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 uppercase tracking-tight flex items-center gap-2">
                Python PySide6 + Playwright Source Repository
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
                  Python 3.12 Architecture
                </span>
              </h2>
              <p className="text-xs text-slate-500">
                Complete modular desktop application codebase for running natively on Windows, Linux, or macOS.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleDownloadZip}
              disabled={isZipping}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold uppercase text-white bg-blue-600 hover:bg-blue-700 transition shadow-sm"
            >
              <Download className="w-4 h-4" />
              {isZipping ? 'Generating ZIP...' : 'Download Full Python Repo (.zip)'}
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Workspace Explorer */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
          {/* File Tree Sidebar */}
          <div className="w-full md:w-64 bg-slate-50 border-r border-slate-200 p-3 overflow-y-auto space-y-2 text-xs">
            <div className="font-bold text-slate-500 uppercase text-[10px] tracking-wider px-2 py-1 flex items-center gap-1.5">
              <Folder className="w-3.5 h-3.5 text-blue-600" />
              rera_scraper /
            </div>

            <div className="space-y-1">
              {PYTHON_CODEBASE_FILES.map((file) => {
                const isSelected = selectedFile.path === file.path;
                return (
                  <button
                    key={file.path}
                    onClick={() => setSelectedFile(file)}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg flex items-center gap-2 transition font-mono ${
                      isSelected
                        ? 'bg-blue-50 text-blue-700 font-bold border border-blue-200'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    <FileCode className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                    <span className="truncate">{file.path}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Code View Pane */}
          <div className="flex-1 flex flex-col bg-slate-900 overflow-hidden">
            {/* Pane Header */}
            <div className="p-3 bg-slate-950 border-b border-slate-800 flex items-center justify-between text-xs px-4">
              <span className="font-mono text-blue-400 font-bold flex items-center gap-2">
                <FileCode className="w-4 h-4 text-blue-400" />
                {selectedFile.path}
              </span>

              <button
                onClick={handleCopyCode}
                className="flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-slate-400" />
                    Copy File
                  </>
                )}
              </button>
            </div>

            {/* Code Text Area */}
            <div className="flex-1 p-4 bg-slate-950 font-mono text-xs overflow-y-auto leading-relaxed text-slate-200 select-text">
              <pre className="whitespace-pre">{selectedFile.content}</pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
