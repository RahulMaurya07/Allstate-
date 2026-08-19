export type JobStatus = 'idle' | 'running' | 'paused' | 'stopped' | 'completed' | 'recovering';

export interface IndianStateReraInfo {
  code: string;
  name: string;
  portalUrl: string;
  portalName: string;
  estimatedProjects: number;
  captchaType: 'Image OCR' | 'Math CAPTCHA' | 'Text Code' | 'Slider' | 'None';
  status: 'active' | 'maintenance' | 'slow';
  lastScrapedCount?: number;
}

export interface ReraProject {
  id: string;
  registrationNumber: string;
  projectName: string;
  state: string;
  district: string;
  city: string;
  registrationStatus: 'Registered' | 'Approved' | 'Expired' | 'Under Review' | 'Revoked';
  registrationDate: string;
  expiryDate: string;
  projectType: 'Residential' | 'Commercial' | 'Mixed Development' | 'Plotted Land' | 'Industrial';
  category: string;
  projectStage: 'Ongoing' | 'New Launch' | 'Near Completion' | 'Completed';
  totalLandAreaSqMtr: number;
  totalUnits: number;
  towersCount: number;
  floorsCount: number;
  parkingSpaces: number;
  amenities: string[];
  description: string;
  projectPageUrl: string;
  scrapedAt: string;
  // Technical Consultants & Certificates Data (Scraped from Form-1 / Form-2 / Form-3 & Portal tables)
  architectName?: string;
  architectContact?: string;
  structuralEngineerName?: string;
  structuralEngineerContact?: string;
  contractorName?: string;
  contractorContact?: string;
  caName?: string;
  caContact?: string;
}

export interface ReraPromoter {
  projectId: string;
  registrationNumber: string;
  promoterName: string;
  companyType: string; // Private Limited, Partnership, Individual, Public
  cin: string;
  gstin: string;
  pan: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  pastProjectsCount: number;
}

export interface ReraLocation {
  projectId: string;
  state: string;
  district: string;
  city: string;
  villageTaluka: string;
  locality: string;
  surveyNumber: string;
  pincode: string;
  latitude: number;
  longitude: number;
  fullAddress: string;
}

export interface ReraFinancial {
  projectId: string;
  estimatedCostLakhs: number;
  constructionCostLakhs: number;
  landCostLakhs: number;
  totalProjectValueCr: number;
  encumbrancesDeclared: boolean;
  encumbranceDetails: string;
}

export interface ReraDocument {
  id: string;
  projectId: string;
  projectName: string;
  docCategory: 'Registration Certificate' | 'Approved Layout Plan' | 'Title Deed / Encumbrance' | 'Occupancy Certificate' | 'Quarterly Progress Report';
  docTitle: string;
  fileUrl: string;
  fileSizeMb: number;
  fileType: string; // PDF, JPG, PNG
  downloaded: boolean;
  localPath?: string;
}

export interface FailedRecord {
  id: string;
  state: string;
  pageNumber: number;
  projectRef: string;
  errorReason: string;
  errorCategory: 'CAPTCHA OCR Failed' | 'Page Timeout' | 'Element Not Found' | 'Connection Reset' | 'Browser Crash Recovery';
  step: string;
  timestamp: string;
  retryCount: number;
  resolved: boolean;
}

export interface ScraperLog {
  id: string;
  timestamp: string;
  level: 'info' | 'warn' | 'error' | 'success' | 'debug' | 'captcha';
  message: string;
  state?: string;
  projectRef?: string;
}

export interface CaptchaAttempt {
  id: string;
  timestamp: string;
  stateName: string;
  captchaText: string;
  confidenceScore: number; // e.g. 0.96
  status: 'detecting' | 'processing_ocr' | 'submitted' | 'success' | 'failed_retry';
  attemptCount: number;
  durationMs: number;
}

export interface ScraperConfig {
  headless: boolean;
  timeoutMs: number;
  maxRetries: number;
  maxOcrRetries: number;
  concurrentWorkers: number;
  requestDelayMs: number;
  checkpointIntervalRecords: number;
  downloadDocuments: boolean;
  outputDirectory: string;
  logLevel: 'DEBUG' | 'INFO' | 'WARNING' | 'ERROR';
}

export interface ScraperMetrics {
  status: JobStatus;
  selectedStates: string[];
  totalScraped: number;
  totalProjectsFound: number;
  currentState: string;
  currentPage: number;
  totalPages: number;
  currentProjectName: string;
  failedCount: number;
  retryCount: number;
  captchaAttempts: number;
  captchaSuccesses: number;
  browserInstancesCount: number;
  browserHealth: 'Optimal' | 'Restarting' | 'Recovering Session' | 'Idle';
  speedRecordsPerMin: number;
  estimatedRemainingSecs: number;
  elapsedSecs: number;
  lastCheckpointTime: string;
  checkpointRecordId: string;
  memoryUsageMb: number;
}

export interface PythonCodeFile {
  path: string;
  category: 'core' | 'captcha' | 'database' | 'export' | 'ui' | 'scrapers' | 'config';
  content: string;
}
