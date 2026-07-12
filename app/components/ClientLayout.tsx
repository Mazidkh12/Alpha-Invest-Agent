"use client";

import React, { useState, useEffect } from "react";
import { HistoryProvider } from "../context/HistoryContext";
import { Sidebar } from "./Sidebar";

export function ClientLayout({ children }: { children: React.ReactNode }) {
  // Open by default on desktop, closed on mobile (checked in useEffect below)
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    // Detect mobile size on client-side mount and close sidebar if so
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      setSidebarOpen(false);
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const isModKey = event.ctrlKey || event.metaKey;
      // Trigger toggle on Ctrl+\ (Cmd+\) or Ctrl+B (Cmd+B)
      if (
        (isModKey && event.key === "\\") ||
        (isModKey && event.key.toLowerCase() === "b")
      ) {
        event.preventDefault();
        setSidebarOpen((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <HistoryProvider>
      <div className="flex min-h-screen bg-gray-50/30 dark:bg-zinc-950/20 text-gray-900 dark:text-zinc-100">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        
        <div className="flex flex-col flex-1 min-w-0 relative">
          {/* Desktop Expand Button (only visible when sidebar is closed) */}
          {!sidebarOpen && (
            <button
              onClick={() => setSidebarOpen(true)}
              className="hidden lg:flex fixed top-4 left-4 z-30 h-9 w-9 items-center justify-center rounded-xl border border-gray-100 dark:border-zinc-900 bg-white dark:bg-zinc-950 text-gray-600 dark:text-zinc-400 hover:bg-gray-50 dark:hover:bg-zinc-900 shadow-sm transition-all duration-200"
              title="Expand sidebar (Ctrl+\ or Ctrl+B)"
            >
              <i className="ti ti-layout-sidebar-left-expand text-xl" />
            </button>
          )}

          {/* Mobile Header */}
          <header className="flex h-16 items-center justify-between px-4 border-b border-gray-100 bg-white dark:bg-zinc-950 dark:border-zinc-900/50 lg:hidden shrink-0">
            <button
              onClick={() => setSidebarOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-100 dark:border-zinc-900 bg-white dark:bg-zinc-950 text-gray-600 dark:text-zinc-400 hover:bg-gray-50 dark:hover:bg-zinc-900 transition-colors"
            >
              <i className="ti ti-menu-2 text-xl" />
            </button>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-900 dark:bg-white text-white dark:text-black">
                <i className="ti ti-brain text-base" />
              </div>
              <span className="font-semibold text-sm">AlphaInvest</span>
            </div>
            <div className="w-10 font-mono text-xs" /> {/* Spacer */}
          </header>

          <main className="flex-1 overflow-y-auto">
            {children}
          </main>
        </div>
      </div>
    </HistoryProvider>
  );
}
