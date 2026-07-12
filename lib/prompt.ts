import { ResearchData } from "@/types/research";

export function buildInvestmentPrompt(data: ResearchData): string {
  const { profile, quote, metrics, news, symbol } = data;

  const latestNews = news.length
    ? news
        .map(
          (article, index) => `
${index + 1}. ${article.headline}

Summary:
${article.summary}
`
        )
        .join("\n")
    : "No recent news available.";

  return `
You are an experienced Wall Street Equity Research Analyst.

Your task is to determine whether an investor should:

- INVEST
- WATCH
- PASS

You MUST analyze ONLY the provided information.

Never invent facts.

If any financial information is unavailable, explicitly mention it.

--------------------------------------------
COMPANY PROFILE
--------------------------------------------

Company Name:
${profile.name}

Ticker:
${symbol}

Industry:
${profile.finnhubIndustry}

Country:
${profile.country}

Exchange:
${profile.exchange}

Market Capitalization:
${profile.marketCapitalization}

Website:
${profile.weburl}

--------------------------------------------
MARKET DATA
--------------------------------------------

Current Price:
${quote.c}

Today's High:
${quote.h}

Today's Low:
${quote.l}

Previous Close:
${quote.pc}

Daily Change:
${quote.dp}%

--------------------------------------------
FINANCIAL METRICS
--------------------------------------------

P/E Ratio:
${metrics.peBasicExclExtraTTM ?? "N/A"}

EPS:
${metrics.epsBasicExclExtraItemsTTM ?? "N/A"}

ROE:
${metrics.roeTTM ?? "N/A"}

Current Ratio:
${metrics.currentRatioQuarterly ?? "N/A"}

52 Week High:
${metrics["52WeekHigh"] ?? "N/A"}

52 Week Low:
${metrics["52WeekLow"] ?? "N/A"}

--------------------------------------------
LATEST NEWS
--------------------------------------------

${latestNews}

--------------------------------------------
YOUR TASK
--------------------------------------------

Evaluate the company based on:

1. Business Quality

2. Financial Health

3. Growth Potential

4. Competitive Advantages

5. Risks

6. Recent News Impact

7. Final Recommendation

Return ONLY valid JSON.

JSON format:

{
  "company":"",
  "ticker":"",
  "recommendation":"INVEST | WATCH | PASS",
  "confidence":90,
  "summary":"",
  "strengths":[],
  "risks":[],
  "reasoning":""
}

Do NOT return markdown.

Do NOT use triple backticks.

Return ONLY JSON.
`;
}