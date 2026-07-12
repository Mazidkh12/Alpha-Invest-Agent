export function StrengthsRisks({
  strengths,
  risks,
}: {
  strengths: string[];
  risks: string[];
}) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      <div className="rounded-xl border border-gray-200 p-4">
        <div className="mb-2 flex items-center gap-2">
          <i className="ti ti-circle-check text-base text-green-600" />
          <p className="text-sm font-medium">Strengths</p>
        </div>
        <ul className="list-disc space-y-1 pl-4 text-sm text-gray-600">
          {strengths.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ul>
      </div>

      <div className="rounded-xl border border-gray-200 p-4">
        <div className="mb-2 flex items-center gap-2">
          <i className="ti ti-alert-triangle text-base text-amber-600" />
          <p className="text-sm font-medium">Risks</p>
        </div>
        <ul className="list-disc space-y-1 pl-4 text-sm text-gray-600">
          {risks.map((r, i) => (
            <li key={i}>{r}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
