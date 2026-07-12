export type Recommendation = "INVEST" | "WATCH" | "PASS";

export interface InvestmentAnalysis {
  company: string;

  ticker: string;

  recommendation: Recommendation;

  confidence: number;

  summary: string;

  strengths: string[];

  risks: string[];

  reasoning: string;
}