"use client";

import { useState } from "react";
import { SearchBar } from "./components/SearchBar";
import { LoadingSteps } from "./components/LoadingSteps";
import { ResearchResultCard } from "./components/ResearchResultCard";
import { ResearchResult } from "./types";
import { useHistory } from "./context/HistoryContext";

export default function Home() {
  const { activeItem, setActiveItem, addToHistory } = useHistory();
  const [loading, setLoading] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [searchingName, setSearchingName] = useState("");

  async function handleSearch(companyName: string) {
    setLoading(true);
    setError(null);
    setSearchingName(companyName);
    setActiveItem(null);
    setActiveStep(0);

    // Fake step progression for UX while the real request is in flight.
    // Swap for real progress events if you move to a streaming (SSE) endpoint.
    const stepTimer = setInterval(() => {
      setActiveStep((s) => Math.min(s + 1, 4));
    }, 900);

    try {
      const res = await fetch("/api/research", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ companyName }),
      });

      const json = await res.json();

      console.log("API RESPONSE:", json);

      if (!res.ok) {
        throw new Error(
          json.error || "Unable to analyze the selected company.",
        );
      }

      addToHistory(json.data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong. Try again.",
      );
    } finally {
      clearInterval(stepTimer);
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      {loading ? (
        <div className="py-12">
          <p className="mb-6 text-center text-sm font-medium text-gray-500 dark:text-zinc-400">
            Analyzing{" "}
            <span className="font-semibold text-gray-800 dark:text-zinc-200">
              &quot;{searchingName}&quot;
            </span>
            ...
          </p>
          <LoadingSteps activeStep={activeStep} />
        </div>
      ) : activeItem ? (
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-gray-100 dark:border-zinc-900 pb-4">
            <button
              onClick={() => setActiveItem(null)}
              className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-900 dark:text-zinc-400 dark:hover:text-zinc-200 transition-colors"
            >
              <i className="ti ti-arrow-left text-sm" />
              Back to Search
            </button>
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-zinc-500">
              Analysis Report
            </span>
          </div>
          <ResearchResultCard result={activeItem} />
        </div>
      ) : (
        <div className="mb-10 text-center">
          <p className="mb-1 text-xs tracking-wide text-gray-400">
            AI investment research agent
          </p>
          <h1 className="mb-6 text-2xl font-medium text-gray-900 dark:text-white">
            Should I invest in this company?
          </h1>
          <SearchBar onSearch={handleSearch} loading={loading} />

          {error && (
            <div className="mt-6 rounded-2xl border border-red-200 bg-gradient-to-r from-red-50 to-white shadow-sm">
              <div className="flex items-start gap-4 p-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100">
                  <i className="ti ti-alert-triangle text-2xl text-red-600" />
                </div>

                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-red-700">
                    Unable to Generate Investment Report
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-gray-700">
                    {error}
                  </p>

                  <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-3">
                    <div className="flex items-start gap-2">
                      <i className="ti ti-info-circle text-amber-600 mt-0.5" />
                      <p className="text-xs leading-5 text-amber-800">
                        This application currently relies on the Finnhub API for
                        financial data. Some international exchanges are
                        unavailable under the configured subscription plan.
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {["Apple", "Microsoft", "NVIDIA", "Tesla"].map(
                      (company) => (
                        <span
                          key={company}
                          className="rounded-full border border-gray-200 bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700"
                        >
                          {company}
                        </span>
                      ),
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </main>
  );
}
