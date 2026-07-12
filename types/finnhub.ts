export interface CompanyProfile {
  ticker: string;
  name: string;
  exchange: string;
  finnhubIndustry: string;
  marketCapitalization: number;
  currency: string;
  country: string;
  ipo: string;
  logo: string;
  weburl: string;
}

export interface Quote {
  c: number;   // Current Price
  d: number;   // Change
  dp: number;  // Percentage Change
  h: number;   // High
  l: number;   // Low
  o: number;   // Open
  pc: number;  // Previous Close
  t: number;   // Timestamp
}

export interface FinancialMetrics {
  peBasicExclExtraTTM?: number;

  revenueGrowthTTMYoy?: number;

  grossMarginTTM?: number;

  "totalDebt/totalEquityQuarterly"?: number;

  epsBasicExclExtraItemsTTM?: number;

  roeTTM?: number;

  currentRatioQuarterly?: number;

  marketCapitalization?: number;

  "52WeekHigh"?: number;

  "52WeekLow"?: number;
}

export interface FinancialMetricsResponse {
  metric: FinancialMetrics;
}

export interface CompanyNews {
  category?: string;
  datetime: number;
  headline: string;
  id?: number;
  image?: string;
  related?: string;
  source: string;
  summary: string;
  url: string;
}