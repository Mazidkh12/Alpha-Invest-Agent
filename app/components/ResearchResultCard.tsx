import { ResearchResult } from "../types";
import { DecisionBadge } from "./DecisionBadge";
import { MetricsGrid } from "./MetricsGrid";
import { StrengthsRisks } from "./StrengthsRisks";

export function ResearchResultCard({ result }: { result: ResearchResult }) {
  const confidencePercent = Math.round(result.confidence * 100);

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-5 flex items-center gap-2 text-sm text-gray-400">
        <i className="ti ti-building-skyscraper text-base" />
        <span>{result.companyName}</span>
        <span>·</span>
        <span>{result.ticker}</span>
        {result.sector && (
          <>
            <span>·</span>
            <span>{result.sector}</span>
          </>
        )}
      </div>

      <div className="mb-4 rounded-xl border border-gray-200 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <DecisionBadge decision={result.decision} />
          <div className="text-right">
            <p className="mb-1 text-xs text-gray-400">Confidence</p>
            <div className="flex items-center gap-2">
              <div className="h-1.5 w-24 overflow-hidden rounded-full bg-gray-100">
                <div
                  className="h-full bg-green-500"
                  style={{ width: `${confidencePercent}%` }}
                />
              </div>
              <span className="text-sm font-medium">{confidencePercent}%</span>
            </div>
          </div>
        </div>
      </div>

      {result.summary && (
        <div className="mb-4 rounded-xl border border-blue-200 bg-blue-50 p-5">
          <div className="mb-2 flex items-center gap-2">
            <i className="ti ti-sparkles text-lg text-blue-600" />
            <h3 className="font-semibold text-blue-900">AI Summary</h3>
          </div>

          <p className="text-sm leading-relaxed text-blue-800">
            {result.summary}
          </p>
        </div>
      )}

      <div className="mb-4 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-gray-200 p-5 md:col-span-2">
          <h3 className="mb-6 text-2xl font-bold">Stock Snapshot</h3>

          <div className="grid grid-cols-4 divide-x divide-gray-300 border-t border-b border-gray-300">
            {/* Current Price */}
            <div className="px-4 py-5">
              <p className="mb-2 text-sm text-gray-500">Current Price</p>
              <p className="text-2xl font-bold">
                ${Number(result.financials.currentPrice).toFixed(2)}
              </p>
            </div>

            {/* 52W High */}
            <div className="px-4 py-5">
              <p className="mb-2 text-sm text-gray-500">52W High</p>
              <p className="text-2xl font-bold">
                ${Number(result.financials.high52Week).toFixed(2)}
              </p>
            </div>

            {/* 52W Low */}
            <div className="px-4 py-5">
              <p className="mb-2 text-sm text-gray-500">52W Low</p>
              <p className="text-2xl font-bold">
                ${Number(result.financials.low52Week).toFixed(2)}
              </p>
            </div>

            {/* Market Cap */}
            <div className="px-4 py-5">
              <p className="mb-2 text-sm text-gray-500">Market Cap</p>
              <p className="text-2xl font-bold break-words">
                ${(result.financials.marketCap ?? 0).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-gray-200 p-5">
          <p className="mb-3 text-sm font-semibold">Investment Score</p>

          <div className="mb-2 flex justify-between">
            <span className="text-3xl font-bold">{result.investmentScore}</span>

            <span className="text-gray-400">/100</span>
          </div>

          <div className="h-3 overflow-hidden rounded-full bg-gray-200">
            <div
              className="h-full rounded-full bg-green-500"
              style={{
                width: `${result.investmentScore}%`,
              }}
            />
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 p-5">
          <p className="mb-3 text-sm font-semibold">Risk Level</p>

          <div
            className={`inline-flex rounded-full px-4 py-2 text-sm font-semibold
          ${
            result.riskLevel === "LOW"
              ? "bg-green-100 text-green-700"
              : result.riskLevel === "MEDIUM"
                ? "bg-yellow-100 text-yellow-700"
                : "bg-red-100 text-red-700"
          }`}
          >
            {result.riskLevel}
          </div>
        </div>
      </div>

      <div className="mb-4">
        <MetricsGrid financials={result.financials} />
      </div>

      <div className="mb-4">
        <StrengthsRisks strengths={result.strengths} risks={result.risks} />
      </div>

      <div className="mb-4 rounded-xl bg-gray-50 p-5">
        <div className="mb-2 flex items-center gap-2">
          <i className="ti ti-notes text-base text-black" />
          <p className="text-sm font-medium text-black">Reasoning</p>
        </div>
        <p className="text-sm leading-relaxed text-gray-600">
          {result.reasoning}
        </p>
      </div>

      {result.news && result.news.length > 0 && (
        <div className="mb-4 rounded-xl border border-gray-200 p-5">
          <h3 className="mb-4 font-semibold">Latest News</h3>

          <div className="space-y-4">
            {result.news.map((article, index) => (
              <div key={index} className="border-b pb-3 last:border-0">
                <p className="font-medium">{article.headline}</p>

                <p className="mt-1 text-sm text-gray-500">{article.summary}</p>

                <a
                  href={article.url}
                  target="_blank"
                  className="mt-2 inline-block text-sm text-blue-600"
                >
                  Read More →
                </a>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex items-center justify-between border-t border-gray-200 pt-3">
        <div className="flex items-center gap-1.5 text-xs text-gray-400">
          <i className="ti ti-clock text-sm" />
          Updated {new Date(result.updatedAt).toLocaleTimeString()}
        </div>
      </div>
    </div>
  );
}
