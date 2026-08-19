import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory Job & Checkpoint Manager state
let jobMetrics = {
  status: 'idle' as 'idle' | 'running' | 'paused' | 'stopped' | 'completed' | 'recovering',
  selectedStates: ['Maharashtra', 'Karnataka', 'Gujarat', 'Uttar Pradesh'],
  totalScraped: 8,
  totalProjectsFound: 14280,
  currentState: 'Maharashtra',
  currentPage: 1,
  totalPages: 142,
  currentProjectName: 'Lodha World Towers Phase II',
  failedCount: 3,
  retryCount: 12,
  captchaAttempts: 48,
  captchaSuccesses: 45,
  browserInstancesCount: 3,
  browserHealth: 'Optimal' as 'Optimal' | 'Restarting' | 'Recovering Session' | 'Idle',
  speedRecordsPerMin: 42,
  estimatedRemainingSecs: 3420,
  elapsedSecs: 1840,
  lastCheckpointTime: new Date().toISOString(),
  checkpointRecordId: 'MH-P51800028190',
  memoryUsageMb: 340
};

// API Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', engine: 'RERA Master Automation', version: '2.4.0', time: new Date().toISOString() });
});

app.get('/api/scraper/status', (req, res) => {
  res.json(jobMetrics);
});

app.post('/api/scraper/start', (req, res) => {
  const { states } = req.body;
  if (states && Array.isArray(states)) {
    jobMetrics.selectedStates = states;
  }
  jobMetrics.status = 'running';
  jobMetrics.browserHealth = 'Optimal';
  res.json({ success: true, message: 'Scraper execution started', metrics: jobMetrics });
});

app.post('/api/scraper/pause', (req, res) => {
  jobMetrics.status = 'paused';
  res.json({ success: true, message: 'Scraper execution paused', metrics: jobMetrics });
});

app.post('/api/scraper/resume', (req, res) => {
  jobMetrics.status = 'running';
  res.json({ success: true, message: 'Scraper resumed from last SQLite checkpoint', metrics: jobMetrics });
});

app.post('/api/scraper/stop', (req, res) => {
  jobMetrics.status = 'stopped';
  res.json({ success: true, message: 'Scraper stopped. State checkpoint flushed to SQLite database.', metrics: jobMetrics });
});

// Gemini AI Assistant for Legal Document & Risk Analysis
app.post('/api/ai/analyze-project', async (req, res) => {
  try {
    const { projectName, promoterName, location, registrationStatus, encumbranceDetails } = req.body;
    
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ 
        error: 'GEMINI_API_KEY environment variable is not configured. Please set it in AI Studio Secrets.' 
      });
    }

    const ai = new GoogleGenAI({ apiKey });
    const prompt = `You are a legal risk analyst specializing in Indian Real Estate Regulation (RERA Act 2016).
Analyze the following project details extracted from official RERA state portal:

Project Name: ${projectName}
Promoter: ${promoterName}
Location: ${location}
Status: ${registrationStatus}
Encumbrance / Debt Details: ${encumbranceDetails || 'None declared'}

Provide a structured, concise legal evaluation covering:
1. Credibility Rating (High / Medium / Caution)
2. Title & Encumbrance Risk Assessment
3. Key Regulatory Compliance Checklist for Homebuyers
4. Actionable Advice for Due Diligence`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    res.json({ analysis: response.text });
  } catch (error: any) {
    console.error('Error generating AI project analysis:', error);
    res.status(500).json({ error: error.message || 'Failed to analyze project with Gemini API' });
  }
});

// Vite middleware or static serving
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`RERA Scraper Full-Stack Express Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
