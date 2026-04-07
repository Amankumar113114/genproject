export type Status = 'pending' | 'verified' | 'flagged';
export type RiskLevel = 'high' | 'medium' | 'low';

export interface FeedItem {
  id: string;
  source: string;
  timestamp: string;
  content: string;
  language: string;
  status: Status;
  risk: RiskLevel;
  author?: string;
  confidence?: number;
}

export interface FactEntry {
  id: string;
  claim: string;
  verdict: 'True' | 'False' | 'Misleading';
  source: string;
  lastUpdated: string;
  category: string;
  evidence?: string;
}

export interface Alert {
  id: string;
  content: string;
  reason: string;
  confidence: number;
  severity: RiskLevel;
  timestamp: string;
}
