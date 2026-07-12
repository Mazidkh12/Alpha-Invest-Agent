"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { ResearchResult } from "../types";

interface HistoryContextType {
  history: ResearchResult[];
  activeItem: ResearchResult | null;
  addToHistory: (result: ResearchResult) => void;
  clearHistory: () => void;
  removeFromHistory: (ticker: string) => void;
  setActiveItem: (result: ResearchResult | null) => void;
}

const HistoryContext = createContext<HistoryContextType | undefined>(undefined);

export function HistoryProvider({ children }: { children: React.ReactNode }) {
  const [history, setHistory] = useState<ResearchResult[]>([]);
  const [activeItem, setActiveItem] = useState<ResearchResult | null>(null);
  const [loaded, setLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem("investment_research_history");
      if (stored) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setHistory(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Failed to load history from localStorage", e);
    }
    setLoaded(true);
  }, []);

  // Save to localStorage whenever history changes
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem("investment_research_history", JSON.stringify(history));
    } catch (e) {
      console.error("Failed to save history to localStorage", e);
    }
  }, [history, loaded]);

  const addToHistory = (result: ResearchResult) => {
    setHistory((prev) => {
      // Avoid duplicate tickers by placing the new/updated one at the top
      const filtered = prev.filter(
        (item) => item.ticker.toLowerCase() !== result.ticker.toLowerCase()
      );
      return [result, ...filtered];
    });
    setActiveItem(result);
  };

  const clearHistory = () => {
    setHistory([]);
    setActiveItem(null);
  };

  const removeFromHistory = (ticker: string) => {
    setHistory((prev) => {
      const updated = prev.filter(
        (item) => item.ticker.toLowerCase() !== ticker.toLowerCase()
      );
      return updated;
    });
    setActiveItem((prev) => {
      if (prev && prev.ticker.toLowerCase() === ticker.toLowerCase()) {
        return null;
      }
      return prev;
    });
  };

  return (
    <HistoryContext.Provider
      value={{
        history,
        activeItem,
        addToHistory,
        clearHistory,
        removeFromHistory,
        setActiveItem,
      }}
    >
      {children}
    </HistoryContext.Provider>
  );
}

export function useHistory() {
  const context = useContext(HistoryContext);
  if (context === undefined) {
    throw new Error("useHistory must be used within a HistoryProvider");
  }
  return context;
}
