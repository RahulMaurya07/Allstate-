import React, { useState } from 'react';
import { X, ShieldAlert, CheckCircle2, AlertTriangle, Bug, Globe, Code, ArrowRight, ShieldX, Terminal, RefreshCw, Cpu, Layers } from 'lucide-react';

interface ReraScraperDiagnosticsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReraScraperDiagnosticsModal: React.FC<ReraScraperDiagnosticsModalProps> = ({
  isOpen,
  onClose
}) => {
  const [activeTab, setActiveTab] = useState<'maharera' | 'uprera' | 'krera' | 'gujrera' | 'harera' | 'tnrera' | 'tsrera' | 'aprera' | 'solutions'>('maharera');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-700 rounded-xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden text-slate-100">
        {/* Header */}
        <div className="p-5 border-b border-slate-800 bg-slate-950/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-lg">
              <Bug className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                State-by-State RERA Scraper Vulnerability & Blocking Diagnostics
              </h2>
              <p className="text-xs text-slate-400">
                Detailed technical analysis of why default web scrapers fail on live Indian state RERA portals and how to resolve them.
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

        {/* Tab Selection Bar */}
        <div className="bg-slate-950 border-b border-slate-800 px-4 py-2 flex items-center gap-2 overflow-x-auto text-xs font-semibold">
          <button
            onClick={() => setActiveTab('maharera')}
            className={`px-3 py-1.5 rounded-lg transition shrink-0 flex items-center gap-1.5 ${
              activeTab === 'maharera'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-xs'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            1. MahaRERA (Maharashtra)
          </button>
          <button
            onClick={() => setActiveTab('uprera')}
            className={`px-3 py-1.5 rounded-lg transition shrink-0 ${
              activeTab === 'uprera'
                ? 'bg-blue-600 text-white font-bold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            2. UP-RERA (Uttar Pradesh)
          </button>
          <button
            onClick={() => setActiveTab('krera')}
            className={`px-3 py-1.5 rounded-lg transition shrink-0 ${
              activeTab === 'krera'
                ? 'bg-blue-600 text-white font-bold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            3. K-RERA (Karnataka)
          </button>
          <button
            onClick={() => setActiveTab('gujrera')}
            className={`px-3 py-1.5 rounded-lg transition shrink-0 ${
              activeTab === 'gujrera'
                ? 'bg-blue-600 text-white font-bold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            4. GujRERA (Gujarat)
          </button>
          <button
            onClick={() => setActiveTab('harera')}
            className={`px-3 py-1.5 rounded-lg transition shrink-0 ${
              activeTab === 'harera'
                ? 'bg-blue-600 text-white font-bold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            5. HARERA (Haryana)
          </button>
          <button
            onClick={() => setActiveTab('tnrera')}
            className={`px-3 py-1.5 rounded-lg transition shrink-0 ${
              activeTab === 'tnrera'
                ? 'bg-blue-600 text-white font-bold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            6. TNRERA (Tamil Nadu)
          </button>
          <button
            onClick={() => setActiveTab('tsrera')}
            className={`px-3 py-1.5 rounded-lg transition shrink-0 ${
              activeTab === 'tsrera'
                ? 'bg-blue-600 text-white font-bold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            7. TS-RERA (Telangana)
          </button>
          <button
            onClick={() => setActiveTab('solutions')}
            className={`px-3 py-1.5 rounded-lg transition shrink-0 flex items-center gap-1.5 ${
              activeTab === 'solutions'
                ? 'bg-emerald-500 text-slate-950 font-bold'
                : 'text-emerald-400 hover:text-emerald-300 hover:bg-emerald-950/40 border border-emerald-800/60'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            Engineering Fixes & Architecture
          </button>
        </div>

        {/* Modal Body Content */}
        <div className="p-6 overflow-y-auto max-h-[70vh] space-y-6 text-sm">
          {/* MAHARASHTRA / MAHARERA */}
          {activeTab === 'maharera' && (
            <div className="space-y-5">
              <div className="p-4 bg-amber-950/40 border border-amber-800/80 rounded-xl space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-amber-300 text-base flex items-center gap-2">
                    <Globe className="w-5 h-5 text-amber-400" />
                    MahaRERA (Maharashtra Portal) Scraper Breakdown
                  </h3>
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 font-mono">
                    High Vulnerability / Cloudflare Protected
                  </span>
                </div>
                <p className="text-xs text-amber-200/90 leading-relaxed">
                  MahaRERA is one of the most complex portals in India due to recent infrastructure updates to MahaRERA 2.0 / Awas Portal, strict WAF firewalls, dynamic tokens, and AJAX DataTables rendering.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-slate-950 border border-slate-800 rounded-lg space-y-2">
                  <h4 className="font-bold text-rose-400 text-xs uppercase tracking-wider flex items-center gap-1.5">
                    <ShieldX className="w-4 h-4" /> 1. Deprecated Domain & Portal Migration
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Old URL <code className="text-amber-300 bg-slate-900 px-1 py-0.5 rounded">https://maharera.mahaonline.gov.in/SearchList/Search</code> returns 404 or redirects to MahaRERA 2.0 portal <code className="text-emerald-300 bg-slate-900 px-1 py-0.5 rounded">https://maharerait.mahaonline.gov.in</code>.
                  </p>
                </div>

                <div className="p-4 bg-slate-950 border border-slate-800 rounded-lg space-y-2">
                  <h4 className="font-bold text-rose-400 text-xs uppercase tracking-wider flex items-center gap-1.5">
                    <ShieldX className="w-4 h-4" /> 2. Cloudflare & NIC WAF Bot Detection
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Standard Playwright or Selenium headless browsers trigger Chrome CDP flag (<code className="text-amber-300 bg-slate-900 px-1 py-0.5 rounded">navigator.webdriver === true</code>), returning HTTP 403 Forbidden or Turnstile captcha challenges.
                  </p>
                </div>

                <div className="p-4 bg-slate-950 border border-slate-800 rounded-lg space-y-2">
                  <h4 className="font-bold text-rose-400 text-xs uppercase tracking-wider flex items-center gap-1.5">
                    <ShieldX className="w-4 h-4" /> 3. ASP.NET ViewState & CSRF Verification
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Search submission requires posting hidden tokens: <code className="text-amber-300 bg-slate-900 px-1 py-0.5 rounded">__VIEWSTATE</code>, <code className="text-amber-300 bg-slate-900 px-1 py-0.5 rounded">__EVENTVALIDATION</code>, and cookie <code className="text-amber-300 bg-slate-900 px-1 py-0.5 rounded">ASP.NET_SessionId</code>.
                  </p>
                </div>

                <div className="p-4 bg-slate-950 border border-slate-800 rounded-lg space-y-2">
                  <h4 className="font-bold text-rose-400 text-xs uppercase tracking-wider flex items-center gap-1.5">
                    <ShieldX className="w-4 h-4" /> 4. Dynamic CAPTCHA & Noise Distortion
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    MahaRERA updated its image CAPTCHA generator with random background line noise and font distortion. Basic OCR models like raw <code className="text-amber-300 bg-slate-900 px-1 py-0.5 rounded">ddddocr</code> without Pillow threshold preprocessing fail 70%+ of attempts.
                  </p>
                </div>

                <div className="p-4 bg-slate-950 border border-slate-800 rounded-lg space-y-2 md:col-span-2">
                  <h4 className="font-bold text-rose-400 text-xs uppercase tracking-wider flex items-center gap-1.5">
                    <ShieldX className="w-4 h-4" /> 5. AJAX DataTables & Popup JavaScript Links
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Search results are loaded via AJAX <code className="text-amber-300 bg-slate-900 px-1 py-0.5 rounded">POST /SearchList/GetProjectList</code>. Detail links do not use standard <code className="text-amber-300 bg-slate-900 px-1 py-0.5 rounded">&lt;a href="..."&gt;</code> tags but execute <code className="text-amber-300 bg-slate-900 px-1 py-0.5 rounded">javascript:openProjectDetails('EncryptedID')</code> which opens popup windows.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* UTTAR PRADESH / UP-RERA */}
          {activeTab === 'uprera' && (
            <div className="space-y-4">
              <div className="p-4 bg-blue-950/40 border border-blue-800/80 rounded-xl space-y-2">
                <h3 className="font-bold text-blue-300 text-base flex items-center gap-2">
                  <Globe className="w-5 h-5 text-blue-400" />
                  UP-RERA (Uttar Pradesh) Diagnostics
                </h3>
                <p className="text-xs text-blue-200/90 leading-relaxed">
                  UP-RERA (<code className="text-blue-300 bg-slate-900 px-1 py-0.5 rounded">up-rera.in</code>) uses strict IP rate-limiting on NIC infrastructure and encrypted request payloads for project search queries.
                </p>
              </div>

              <div className="space-y-3 text-xs text-slate-300">
                <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg">
                  <strong className="text-rose-400 block mb-1">Issue 1: Rapid IP Rate Limiting (NIC Firewall)</strong>
                  Sending more than 10 requests per minute from the same IP triggers an automatic 1-hour IP ban returning HTTP 429 Too Many Requests.
                </div>
                <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg">
                  <strong className="text-rose-400 block mb-1">Issue 2: Encrypted Payload Keys in Search Form</strong>
                  Project search form posts an encrypted payload parameter <code className="text-amber-300 font-mono">encData</code> generated client-side by custom JavaScript obfuscation before transmitting to the server.
                </div>
              </div>
            </div>
          )}

          {/* KARNATAKA / K-RERA */}
          {activeTab === 'krera' && (
            <div className="space-y-4">
              <div className="p-4 bg-blue-950/40 border border-blue-800/80 rounded-xl space-y-2">
                <h3 className="font-bold text-blue-300 text-base flex items-center gap-2">
                  <Globe className="w-5 h-5 text-blue-400" />
                  K-RERA (Karnataka) Diagnostics
                </h3>
                <p className="text-xs text-blue-200/90 leading-relaxed">
                  K-RERA (<code className="text-blue-300 bg-slate-900 px-1 py-0.5 rounded">rera.karnataka.gov.in</code>) relies on Google reCAPTCHA v2 Enterprise and short session lifetimes.
                </p>
              </div>

              <div className="space-y-3 text-xs text-slate-300">
                <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg">
                  <strong className="text-rose-400 block mb-1">Issue 1: Google reCAPTCHA v2 / Enterprise Token</strong>
                  Automated OCR solvers like ddddocr cannot solve reCAPTCHA checkboxes. Requires integration with 2Captcha or Anti-Captcha API keys.
                </div>
                <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg">
                  <strong className="text-rose-400 block mb-1">Issue 2: Strict 2-Minute Session Expiry</strong>
                  Idle sessions expire in 120 seconds, invalidating session cookies and forcing full page reloads.
                </div>
              </div>
            </div>
          )}

          {/* GUJARAT / GUJRERA */}
          {activeTab === 'gujrera' && (
            <div className="space-y-4">
              <div className="p-4 bg-blue-950/40 border border-blue-800/80 rounded-xl space-y-2">
                <h3 className="font-bold text-blue-300 text-base flex items-center gap-2">
                  <Globe className="w-5 h-5 text-blue-400" />
                  GujRERA (Gujarat) Diagnostics
                </h3>
                <p className="text-xs text-blue-200/90 leading-relaxed">
                  GujRERA (<code className="text-blue-300 bg-slate-900 px-1 py-0.5 rounded">gujrera.gujarat.gov.in</code>) upgraded to an Angular SPA architecture. HTML scraper rules fail because content is loaded via REST APIs with JWT bearer headers.
                </p>
              </div>

              <div className="space-y-3 text-xs text-slate-300">
                <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg">
                  <strong className="text-rose-400 block mb-1">Issue 1: Angular Single Page Application (SPA)</strong>
                  Traditional HTML table scrapers find empty <code className="text-amber-300 font-mono">&lt;app-root&gt;</code> tags. Requires waiting for Angular state rendering or calling backend APIs directly.
                </div>
              </div>
            </div>
          )}

          {/* HARYANA / HARERA */}
          {activeTab === 'harera' && (
            <div className="space-y-4">
              <div className="p-4 bg-blue-950/40 border border-blue-800/80 rounded-xl space-y-2">
                <h3 className="font-bold text-blue-300 text-base flex items-center gap-2">
                  <Globe className="w-5 h-5 text-blue-400" />
                  HARERA (Haryana) Diagnostics
                </h3>
                <p className="text-xs text-blue-200/90 leading-relaxed">
                  HARERA operates two distinct, independent portals: Gurugram Bench vs Panchkula Bench.
                </p>
              </div>

              <div className="space-y-3 text-xs text-slate-300">
                <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg">
                  <strong className="text-rose-400 block mb-1">Issue 1: Dual Portal Fragmentation</strong>
                  Searching for a Gurugram project on Panchkula portal yields zero records. Scraper must dynamically route queries based on project registration prefix (<code className="text-amber-300 font-mono">HRERA-GGM</code> vs <code className="text-amber-300 font-mono">HRERA-PKL</code>).
                </div>
              </div>
            </div>
          )}

          {/* TAMIL NADU / TNRERA */}
          {activeTab === 'tnrera' && (
            <div className="space-y-4">
              <div className="p-4 bg-blue-950/40 border border-blue-800/80 rounded-xl space-y-2">
                <h3 className="font-bold text-blue-300 text-base flex items-center gap-2">
                  <Globe className="w-5 h-5 text-blue-400" />
                  TNRERA (Tamil Nadu) Diagnostics
                </h3>
                <p className="text-xs text-blue-200/90 leading-relaxed">
                  TNRERA (<code className="text-blue-300 bg-slate-900 px-1 py-0.5 rounded">tnrera.in</code>) publishes project registrations as static scanned PDF files instead of HTML data tables.
                </p>
              </div>

              <div className="space-y-3 text-xs text-slate-300">
                <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg">
                  <strong className="text-rose-400 block mb-1">Issue 1: Scanned Document Listings</strong>
                  DOM scrapers cannot read text inside scanned image PDFs. Requires downloading PDF files and applying Tesseract OCR / PDFPlumber extraction.
                </div>
              </div>
            </div>
          )}

          {/* TELANGANA / TS-RERA */}
          {activeTab === 'tsrera' && (
            <div className="space-y-4">
              <div className="p-4 bg-blue-950/40 border border-blue-800/80 rounded-xl space-y-2">
                <h3 className="font-bold text-blue-300 text-base flex items-center gap-2">
                  <Globe className="w-5 h-5 text-blue-400" />
                  TS-RERA (Telangana) Diagnostics
                </h3>
                <p className="text-xs text-blue-200/90 leading-relaxed">
                  TS-RERA (<code className="text-blue-300 bg-slate-900 px-1 py-0.5 rounded">reratransaction.telangana.gov.in</code>) requires valid session cookies and strict referer headers.
                </p>
              </div>

              <div className="space-y-3 text-xs text-slate-300">
                <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg">
                  <strong className="text-rose-400 block mb-1">Issue 1: Strict Referer Header Validation</strong>
                  Direct API calls without <code className="text-amber-300 font-mono">Referer: https://reratransaction.telangana.gov.in</code> return 403 Access Denied.
                </div>
              </div>
            </div>
          )}

          {/* ENGINEERING SOLUTIONS */}
          {activeTab === 'solutions' && (
            <div className="space-y-5">
              <div className="p-4 bg-emerald-950/40 border border-emerald-800/80 rounded-xl space-y-2">
                <h3 className="font-bold text-emerald-300 text-base flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  Recommended Architecture & Engineering Fixes
                </h3>
                <p className="text-xs text-emerald-200/90 leading-relaxed">
                  To reliably scrape real-world RERA portals without getting blocked, implement these 5 production strategies in Python.
                </p>
              </div>

              <div className="space-y-3 text-xs text-slate-300">
                <div className="p-3.5 bg-slate-950 border border-slate-800 rounded-lg space-y-1">
                  <strong className="text-emerald-400 font-bold block flex items-center gap-1.5">
                    <Cpu className="w-4 h-4" /> 1. Use Playwright Stealth / Undetected Chromium
                  </strong>
                  <p className="text-slate-300 text-[11px] leading-relaxed">
                    Pass <code className="text-amber-300 font-mono">playwright-stealth</code> or use Chrome with custom user-agents and disabled automation flags (<code className="text-amber-300 font-mono">--disable-blink-features=AutomationControlled</code>) to bypass Cloudflare / NIC WAF checks.
                  </p>
                </div>

                <div className="p-3.5 bg-slate-950 border border-slate-800 rounded-lg space-y-1">
                  <strong className="text-emerald-400 font-bold block flex items-center gap-1.5">
                    <Layers className="w-4 h-4" /> 2. Preprocess CAPTCHA Images with Pillow + OpenCV
                  </strong>
                  <p className="text-slate-300 text-[11px] leading-relaxed">
                    Apply grayscale conversion, adaptive thresholding, and noise reduction on raw CAPTCHA screenshot bytes before feeding to <code className="text-amber-300 font-mono">ddddocr</code> to raise solver accuracy from 30% to 95%+.
                  </p>
                </div>

                <div className="p-3.5 bg-slate-950 border border-slate-800 rounded-lg space-y-1">
                  <strong className="text-emerald-400 font-bold block flex items-center gap-1.5">
                    <Globe className="w-4 h-4" /> 3. Residential Proxy Rotation
                  </strong>
                  <p className="text-slate-300 text-[11px] leading-relaxed">
                    Rotate Indian residential proxies (e.g. BrightData, Smartproxy) on every 10 requests to avoid NIC rate-limiting IP bans on UP-RERA, MahaRERA, and HARERA.
                  </p>
                </div>

                <div className="p-3.5 bg-slate-950 border border-slate-800 rounded-lg space-y-1">
                  <strong className="text-emerald-400 font-bold block flex items-center gap-1.5">
                    <Terminal className="w-4 h-4" /> 4. Reverse-Engineer Direct AJAX POST APIs
                  </strong>
                  <p className="text-slate-300 text-[11px] leading-relaxed">
                    Instead of navigating slow UI elements, extract session tokens and directly call internal endpoints (e.g., <code className="text-amber-300 font-mono">/SearchList/GetProjectList</code>) using Python <code className="text-amber-300 font-mono">httpx</code> / <code className="text-amber-300 font-mono">requests.Session()</code> for 10x faster execution.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/80 flex items-center justify-between text-xs">
          <span className="text-slate-400">
            Current Active State Target: <strong className="text-white uppercase font-mono">{activeTab}</strong>
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 font-bold bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition shadow-md"
          >
            Close Diagnostics
          </button>
        </div>
      </div>
    </div>
  );
};
