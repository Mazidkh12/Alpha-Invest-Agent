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
            <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
              <div className="flex items-start gap-3">
                <i className="ti ti-alert-circle text-xl"></i>

                <div>
                  <p className="font-semibold">Analysis Unavailable</p>

                  <p className="mt-1 text-sm">{error}</p>
                </div>
              </div>
            </div>
          )}
          <p className="mt-3 text-xs text-gray-500">
            Supported companies include Apple, Microsoft, NVIDIA, Tesla and
            other companies available through the configured Finnhub market
            subscription.
          </p>
        </div>
      )}
    </main>
  );
}
