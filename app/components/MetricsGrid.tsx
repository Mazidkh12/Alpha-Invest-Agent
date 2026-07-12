import { Financials } from "../types";

function formatMetric(value: number | undefined, kind: "ratio" | "percent") {
  if (value === undefined || Number.isNaN(value)) return "—";
  return kind === "percent" ? `${value.toFixed(0)}%` : value.toFixed(2);
}

export function MetricsGrid({ financials }: { financials: Financials }) {
  const metrics = [
    { label: "P/E ratio", value: formatMetric(financials.peRatio, "ratio") },
    {
      label: "Rev growth",
      value: formatMetric(financials.revenueGrowth, "percent"),
    },
    {
      label: "Gross margin",
      value: formatMetric(financials.grossMargin, "percent"),
    },
    {
      label: "Debt / equity",
      value: formatMetric(financials.debtToEquity, "ratio"),
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {metrics.map((m) => (
        <div key={m.label} className="rounded-lg bg-gray-50 p-4">
          <p className="mb-1 text-xs text-gray-400">{m.label}</p>
          <p className="text-xl font-medium text-gray-900">{m.value}</p>
        </div>
      ))}
    </div>
  );
}
