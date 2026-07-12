export type Decision = "INVEST" | "WATCH" | "PASS";

export interface Financials {
  peRatio?: number;

  revenueGrowth?: number;

  grossMargin?: number;

  debtToEquity?: number;

  currentPrice?: number;

  high52Week?: number;

  low52Week?: number;

  roe?: number;

  currentRatio?: number;

  marketCap?: number;
}

export interface NewsItem {
  headline: string;

  summary: string;

  url: string;
}

export interface ResearchResult {
  companyName: string;

  ticker: string;

  sector?: string;

  decision: Decision;

  confidence: number;

  investmentScore?: number;

  summary?: string;

  riskLevel?: "LOW" | "MEDIUM" | "HIGH";

  strengths: string[];

  risks: string[];

  reasoning: string;

  financials: Financials;

  news?: NewsItem[];

  updatedAt: string;
}