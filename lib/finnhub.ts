import {
  CompanyNews,
  CompanyProfile,
  FinancialMetricsResponse,
  Quote,
} from "@/types/finnhub";

const BASE_URL = "https://finnhub.io/api/v1";

function getApiKey(): string {
  const apiKey = process.env.FINNHUB_API_KEY;

  if (!apiKey) {
    throw new Error("FINNHUB_API_KEY is missing in .env.local");
  }

  return apiKey;
}

async function fetchFromFinnhub<T>(endpoint: string): Promise<T> {
  const response = await fetch(
    `${BASE_URL}${endpoint}&token=${getApiKey()}`,
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Finnhub Error (${response.status}): ${error}`);
  }

  return response.json();
}

/* ------------------------------------------------ */
/* Company Symbol */
/* ------------------------------------------------ */

export async function getCompanySymbol(
  companyName: string
): Promise<string> {
  const response = await fetch(
    `${BASE_URL}/search?q=${encodeURIComponent(
      companyName
    )}&token=${getApiKey()}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch company symbol");
  }

  const data = await response.json();

  if (!data.result || data.result.length === 0) {
    throw new Error(`No company found for "${companyName}"`);
  }

  return data.result[0].symbol;
}

/* ------------------------------------------------ */
/* Company Profile */
/* ------------------------------------------------ */

export async function getCompanyProfile(
  symbol: string
): Promise<CompanyProfile> {
  return fetchFromFinnhub<CompanyProfile>(
    `/stock/profile2?symbol=${symbol}`
  );
}

/* ------------------------------------------------ */
/* Quote */
/* ------------------------------------------------ */

export async function getQuote(
  symbol: string
): Promise<Quote> {
  return fetchFromFinnhub<Quote>(
    `/quote?symbol=${symbol}`
  );
}

/* ------------------------------------------------ */
/* Financial Metrics */
/* ------------------------------------------------ */

export async function getFinancialMetrics(symbol: string) {
  const data =
    await fetchFromFinnhub<FinancialMetricsResponse>(
      `/stock/metric?symbol=${symbol}&metric=all`
    );

  return data.metric;
}

/* ------------------------------------------------ */
/* Company News */
/* ------------------------------------------------ */

function getLast30Days() {
  const today = new Date();

  const from = new Date(today);
  from.setDate(today.getDate() - 30);

  return {
    from: from.toISOString().split("T")[0],
    to: today.toISOString().split("T")[0],
  };
}

export async function getCompanyNews(
  symbol: string
): Promise<CompanyNews[]> {
  const { from, to } = getLast30Days();

  const news = await fetchFromFinnhub<CompanyNews[]>(
    `/company-news?symbol=${symbol}&from=${from}&to=${to}`
  );

  return news.slice(0, 5);
}