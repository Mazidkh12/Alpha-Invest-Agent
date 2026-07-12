import { getCompanyResearch } from "./research";
import { buildInvestmentPrompt } from "./prompt";
import { analyzeInvestment } from "./gemini";

import { InvestmentAnalysis } from "@/types/analysis";
import { ResearchResult } from "@/app/types";

function calculateInvestmentScore(metrics: any) {
  let score = 0;
  if ((metrics.roeTTM ?? 0) > 30) score += 20;
  if ((metrics.revenueGrowthTTMYoy ?? 0) > 10) score += 20;
  if ((metrics.grossMarginTTM ?? 0) > 40) score += 20;
  if ((metrics["totalDebt/totalEquityQuarterly"] ?? 999) < 1)
    score += 20;
  if ((metrics.peBasicExclExtraTTM ?? 999) < 40) score += 20;
  return score;
}

function calculateRisk(metrics: any): "LOW" | "MEDIUM" | "HIGH" {
  let risk = 0;

  if ((metrics.peBasicExclExtraTTM ?? 0) > 35) risk++;
  if ((metrics["totalDebt/totalEquityQuarterly"] ?? 0) > 1.5) risk++;
  if ((metrics.beta ?? 1) > 1.5) risk++;

  if (risk <= 1) return "LOW";
  if (risk === 2) return "MEDIUM";

  return "HIGH";
}

export interface ResearchAgent {
  invoke(input: { companyName: string }): Promise<ResearchResult>;
}

export const researchAgent: ResearchAgent = {
  async invoke({ companyName }): Promise<ResearchResult> {
    console.log("Searching:", companyName);
    // 1. Fetch research data from Finnhub
    const researchData = await getCompanyResearch(companyName);
    console.log("Research data fetched.");

    // 2. Build prompt
    const prompt = buildInvestmentPrompt(researchData);

    console.log("Prompt built.");

    // 3. Gemini Analysis
    const response = await analyzeInvestment(prompt);

    console.log("Gemini Response:", response);

    let analysis: InvestmentAnalysis;

    try {
      analysis = JSON.parse(response);
    } catch (error) {
      console.error("Invalid JSON from Gemini:", response);
      throw new Error("Gemini returned invalid JSON.");
    }

    // 4. Convert AI response to UI format
    const result: ResearchResult = {
      companyName: researchData.profile.name,

      ticker: researchData.symbol,

      sector: researchData.profile.finnhubIndustry,

      decision: analysis.recommendation,

      // Convert 0-100 to 0-1 if necessary
      confidence:
        analysis.confidence > 1
          ? analysis.confidence / 100
          : analysis.confidence,

      // 👇 ADD THESE THREE
      investmentScore: calculateInvestmentScore(researchData.metrics),

      summary: analysis.summary,

      riskLevel: calculateRisk(researchData.metrics),

      strengths: analysis.strengths,

      risks: analysis.risks,

      reasoning: analysis.reasoning,

      financials: {
        peRatio: researchData.metrics.peBasicExclExtraTTM,

        revenueGrowth: researchData.metrics.revenueGrowthTTMYoy,

        grossMargin: researchData.metrics.grossMarginTTM,

        debtToEquity:
          researchData.metrics["totalDebt/totalEquityQuarterly"],

        currentPrice: researchData.quote.c,

        high52Week: researchData.metrics["52WeekHigh"],

        low52Week: researchData.metrics["52WeekLow"],

        roe: researchData.metrics.roeTTM,

        currentRatio: researchData.metrics.currentRatioQuarterly,

        marketCap: researchData.profile.marketCapitalization,
      },

      news: researchData.news.map((item) => ({
          headline: item.headline,
          summary: item.summary,
          url: item.url,
      })),

      updatedAt: new Date().toISOString(),
    };
    console.log(researchData.metrics);

    return result;
  },
};