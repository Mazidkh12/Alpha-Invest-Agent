"use client";

import { useState } from "react";

export function SearchBar({
  onSearch,
  loading,
}: {
  onSearch: (companyName: string) => void;
  loading: boolean;
}) {
  const [value, setValue] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (value.trim() && !loading) onSearch(value.trim());
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto flex max-w-md gap-2"
    >
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Enter a company name"
        className="flex-1 rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-gray-400"
      />
      <button
        type="submit"
        disabled={loading}
        className="flex items-center gap-2 whitespace-nowrap rounded-lg border border-gray-800 bg-gray-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
      >
        <i className="ti ti-search text-base" />
        {loading ? "Researching…" : "Research"}
      </button>
    </form>
  );
}
