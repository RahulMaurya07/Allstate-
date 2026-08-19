import React, { useState } from 'react';
import { Eye, ShieldCheck, RefreshCw, CheckCircle, AlertTriangle, Cpu, Terminal, ArrowRight } from 'lucide-react';
import { CaptchaAttempt } from '../types';

interface CaptchaVisualizerProps {
  attempts: CaptchaAttempt[];
  onSimulateOcr: () => void;
}

export const CaptchaVisualizer: React.FC<CaptchaVisualizerProps> = ({ attempts, onSimulateOcr }) => {
  const [activeStep, setActiveStep] = useState<number>(3);
  const [testResult, setTestResult] = useState<{ text: string; conf: number; time: number } | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleRunTest = () => {
    setIsProcessing(true);
    setTimeout(() => {
      const chars = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
      let solved = '';
      for (let i = 0; i < 5; i++) {
        solved += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      setTestResult({
        text: solved,
        conf: parseFloat((0.92 + Math.random() * 0.07).toFixed(3)),
        time: Math.floor(110 + Math.random() * 60)
      });
      setIsProcessing(false);
      onSimulateOcr();
    }, 700);
  };

  const steps = [
    { title: '1. Locate Selector', desc: 'Find img#captcha or canvas in Playwright DOM' },
    { title: '2. Screenshot Element', desc: 'Capture raw PNG bytes of CAPTCHA bounding box' },
    { title: '3. PIL Grayscale', desc: 'Pillow image binarization & noise reduction' },
    { title: '4. ddddocr Inference', desc: 'Execute ddddocr neural classification model' },
    { title: '5. Auto-Submit & Verify', desc: 'Fill input field and test response token' }
  ];

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-blue-50 rounded-lg text-blue-600 border border-blue-100">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-tight flex items-center gap-2">
              ddddocr Automated CAPTCHA Solver
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                MODEL ACTIVE
              </span>
            </h3>
            <p className="text-xs text-slate-500">
              Integrates Python ddddocr neural inference with Playwright screenshot bytes for automated portal bypass.
            </p>
          </div>
        </div>

        <button
          onClick={handleRunTest}
          disabled={isProcessing}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold uppercase text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 transition shadow-sm"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isProcessing ? 'animate-spin' : ''}`} />
          Test OCR Inference
        </button>
      </div>

      {/* Workflow Pipeline */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-2">
        {steps.map((s, idx) => (
          <div
            key={idx}
            className={`p-3 rounded-lg border text-xs flex flex-col justify-between transition ${
              idx === activeStep
                ? 'bg-blue-50/80 border-blue-300 text-blue-900 font-semibold'
                : idx < activeStep
                ? 'bg-slate-50 border-emerald-200 text-slate-700'
                : 'bg-slate-50/50 border-slate-200 text-slate-400'
            }`}
          >
            <div>
              <span className="font-bold block text-slate-800 mb-0.5">{s.title}</span>
              <p className="text-[11px] text-slate-500 leading-tight">{s.desc}</p>
            </div>
            {idx < 4 && (
              <div className="hidden md:block self-end mt-2 text-slate-300">
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Interactive Demo Test Result Box */}
      {testResult && (
        <div className="p-4 bg-slate-900 text-white rounded-xl flex items-center justify-between gap-4 shadow-sm border border-slate-800">
          <div className="flex items-center gap-4">
            {/* Mock CAPTCHA visual canvas */}
            <div className="w-28 h-10 bg-slate-950 rounded border border-slate-700 flex items-center justify-center font-mono font-black text-lg tracking-widest text-emerald-400 shadow-inner select-none relative overflow-hidden">
              <span className="opacity-90">{testResult.text}</span>
            </div>

            <div>
              <span className="text-[10px] text-slate-400 uppercase font-bold block">ddddocr Prediction</span>
              <span className="text-base font-bold text-white font-mono tracking-wider">
                "{testResult.text}"
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono">
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">CONFIDENCE</span>
              <span className="text-emerald-400 font-bold">{Math.round(testResult.conf * 100)}%</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">INFERENCE TIME</span>
              <span className="text-blue-300 font-bold">{testResult.time} ms</span>
            </div>
          </div>
        </div>
      )}

      {/* Recent CAPTCHA Attempts Table */}
      <div className="space-y-2">
        <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
          Recent CAPTCHA Inference Log
        </h4>
        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 text-[10px] font-bold uppercase border-b border-slate-200">
              <tr>
                <th className="py-2.5 px-3">Timestamp</th>
                <th className="py-2.5 px-3">State Portal</th>
                <th className="py-2.5 px-3">Predicted Solution</th>
                <th className="py-2.5 px-3">Confidence</th>
                <th className="py-2.5 px-3">Duration</th>
                <th className="py-2.5 px-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono">
              {attempts.map((att) => (
                <tr key={att.id} className="hover:bg-slate-50/80">
                  <td className="py-2 px-3 text-slate-500 text-[11px]">{att.timestamp}</td>
                  <td className="py-2 px-3 text-slate-800 font-sans font-medium">{att.stateName}</td>
                  <td className="py-2 px-3 font-bold text-blue-600">{att.captchaText}</td>
                  <td className="py-2 px-3 text-slate-700">
                    {Math.round(att.confidenceScore * 100)}%
                  </td>
                  <td className="py-2 px-3 text-slate-500">{att.durationMs} ms</td>
                  <td className="py-2 px-3 text-right font-sans">
                    {att.status === 'success' ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <CheckCircle className="w-3 h-3 text-emerald-600" /> Solved
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200">
                        <AlertTriangle className="w-3 h-3 text-amber-600" /> Retry #{att.attemptCount}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
