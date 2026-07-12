"use client";

import { useHistory } from "../context/HistoryContext";
import { ResearchResult } from "../types";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const { history, activeItem, setActiveItem, removeFromHistory, clearHistory } = useHistory();

  const getGroupTitle = (dateStr: string) => {
    try {
      const date = new Date(dateStr);
      const now = new Date();
      
      const dDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
      const dNow = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      
      const diffTime = dNow.getTime() - dDate.getTime();
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
      
      if (diffDays === 0) return "Today";
      if (diffDays === 1) return "Yesterday";
      if (diffDays <= 7) return "Previous 7 Days";
      if (diffDays <= 30) return "Previous 30 Days";
      return date.toLocaleDateString(undefined, { month: "long", year: "numeric" });
    } catch {
      return "Recent";
    }
  };

  // Group history items by date group
  const groupedHistory = history.reduce((groups, item) => {
    const title = getGroupTitle(item.updatedAt);
    if (!groups[title]) {
      groups[title] = [];
    }
    groups[title].push(item);
    return groups;
  }, {} as Record<string, ResearchResult[]>);

  // Define date categories in order
  const groupOrder = ["Today", "Yesterday", "Previous 7 Days", "Previous 30 Days"];
  const sortedGroupTitles = Object.keys(groupedHistory).sort((a, b) => {
    const indexA = groupOrder.indexOf(a);
    const indexB = groupOrder.indexOf(b);
    if (indexA !== -1 && indexB !== -1) return indexA - indexB;
    if (indexA !== -1) return -1;
    if (indexB !== -1) return 1;
    return b.localeCompare(a);
  });

  const handleNewResearch = () => {
    setActiveItem(null);
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      onClose();
    }
  };

  const handleSelectItem = (item: ResearchResult) => {
    setActiveItem(item);
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      onClose();
    }
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/20 backdrop-blur-xs transition-opacity lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex flex-col bg-white dark:bg-zinc-950 transition-all duration-300 lg:static lg:z-0 lg:flex-shrink-0 ${
          isOpen
            ? "w-72 translate-x-0 opacity-100 border-r border-gray-100 dark:border-zinc-900"
            : "w-0 -translate-x-full opacity-0 pointer-events-none lg:w-0 lg:translate-x-0 overflow-hidden"
        }`}
      >
        {/* Header */}
        <div className="flex h-16 items-center justify-between px-6 border-b border-gray-50 dark:border-zinc-900/50">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gray-900 dark:bg-white text-white dark:text-black">
              <i className="ti ti-brain text-xl" />
            </div>
            <div>
              <span className="font-semibold text-gray-900 dark:text-white text-sm block">
                AlphaInvest
              </span>
              <span className="text-[10px] text-gray-400 font-medium tracking-wide uppercase block -mt-0.5">
                AI Research Agent
              </span>
            </div>
          </div>
          {/* Mobile close button */}
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 hover:bg-gray-50 dark:hover:bg-zinc-900 lg:hidden"
          >
            <i className="ti ti-x text-lg" />
          </button>

          {/* Desktop collapse button */}
          <button
            onClick={onClose}
            className="hidden lg:flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 hover:bg-gray-50 dark:hover:bg-zinc-900"
            title="Collapse sidebar (Ctrl+\ or Ctrl+B)"
          >
            <i className="ti ti-layout-sidebar-left-collapse text-lg" />
          </button>
        </div>

        {/* Action Button */}
        <div className="p-4">
          <button
            onClick={handleNewResearch}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gray-900 py-2.5 px-4 text-sm font-medium text-white transition hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-zinc-100 shadow-xs active:scale-[0.98]"
          >
            <i className="ti ti-plus text-base" />
            New Research
          </button>
        </div>

        {/* Scrollable History List */}
        <div className="flex-1 overflow-y-auto px-3 py-2 space-y-4">
          {history.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-48 px-4 text-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-50 dark:bg-zinc-900/50 text-gray-300 dark:text-zinc-700 mb-2">
                <i className="ti ti-search text-lg" />
              </div>
              <p className="text-xs text-gray-400 font-medium">No research history yet</p>
              <p className="text-[10px] text-gray-400 mt-1 max-w-[180px]">
                Your analysis results will appear here automatically.
              </p>
            </div>
          ) : (
            sortedGroupTitles.map((groupTitle) => (
              <div key={groupTitle} className="space-y-1">
                <h3 className="px-3 text-[10px] font-semibold tracking-wider text-gray-400 dark:text-zinc-500 uppercase">
                  {groupTitle}
                </h3>
                <div className="space-y-[2px]">
                  {groupedHistory[groupTitle].map((item) => {
                    const isActive = activeItem?.ticker === item.ticker;
                    const dotColor =
                      item.decision === "INVEST"
                        ? "bg-green-500"
                        : item.decision === "PASS"
                        ? "bg-red-500"
                        : "bg-amber-500";
                    return (
                      <div
                        key={item.ticker}
                        className={`group relative flex items-center justify-between rounded-xl px-3 py-2 text-sm transition-all duration-200 cursor-pointer ${
                          isActive
                            ? "bg-gray-100/80 text-gray-900 dark:bg-zinc-900 dark:text-white font-medium"
                            : "text-gray-600 dark:text-zinc-400 hover:bg-gray-50/80 dark:hover:bg-zinc-900/40"
                        }`}
                        onClick={() => handleSelectItem(item)}
                      >
                        <div className="flex items-center gap-2.5 min-w-0 pr-6">
                          <span className={`h-2 w-2 shrink-0 rounded-full ${dotColor}`} />
                          <div className="min-w-0 leading-tight">
                            <div className="font-medium truncate text-gray-900 dark:text-zinc-100">
                              {item.ticker}
                            </div>
                            <div className="text-[11px] text-gray-400 dark:text-zinc-500 truncate max-w-[160px]">
                              {item.companyName}
                            </div>
                          </div>
                        </div>

                        {/* Delete button (shows on hover) */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            removeFromHistory(item.ticker);
                          }}
                          className="absolute right-2 opacity-0 group-hover:opacity-100 flex h-6 w-6 items-center justify-center rounded-md text-gray-400 hover:bg-gray-200 dark:hover:bg-zinc-800 hover:text-red-600 dark:hover:text-red-400 transition-all duration-200"
                          title="Delete history item"
                        >
                          <i className="ti ti-trash text-sm" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {history.length > 0 && (
          <div className="p-4 border-t border-gray-50 dark:border-zinc-900/50">
            <button
              onClick={clearHistory}
              className="flex w-full items-center justify-center gap-2 rounded-lg py-2 text-xs font-medium text-gray-500 hover:text-red-600 dark:text-zinc-500 dark:hover:text-red-400 transition hover:bg-red-50/50 dark:hover:bg-red-950/20 animate-fade-in"
            >
              <i className="ti ti-trash text-sm" />
              Clear History
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
