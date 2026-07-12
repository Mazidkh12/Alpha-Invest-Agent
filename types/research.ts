import {
  CompanyProfile,
  Quote,
  FinancialMetrics,
  CompanyNews,
} from "./finnhub";

export interface ResearchData {
  symbol: string;

  profile: CompanyProfile;

  quote: Quote;

  metrics: FinancialMetrics;

  news: CompanyNews[];
}