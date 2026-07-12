import { ResearchData } from "@/types/research";
import {
  getCompanySymbol,
  getCompanyProfile,
  getQuote,
  getFinancialMetrics,
  getCompanyNews,
} from "./finnhub";

export async function getCompanyResearch(
  companyName: string
): Promise<ResearchData> {
  // Step 1: Find ticker symbol
  const symbol = await getCompanySymbol(companyName);

  console.log("Symbol:", symbol);

  // Step 2: Fetch everything in parallel
  const [profile, quote, metrics, news] = await Promise.all([
    getCompanyProfile(symbol),
    getQuote(symbol),
    getFinancialMetrics(symbol),
    getCompanyNews(symbol),
  ]);

  console.log("Profile fetched");
  console.log("Quote fetched");
  console.log("Metrics fetched");
  console.log("News fetched");

  return {
    symbol,
    profile,
    quote,
    metrics,
    news,
  };
}