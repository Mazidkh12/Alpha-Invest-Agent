import { Decision } from "../types";

const STYLES: Record<
  Decision,
  { bg: string; text: string; icon: string; label: string }
> = {
  INVEST: {
    bg: "bg-green-100",
    text: "text-green-700",
    icon: "trending-up",
    label: "Invest",
  },
  PASS: {
    bg: "bg-red-100",
    text: "text-red-700",
    icon: "trending-down",
    label: "Pass",
  },
  WATCH: {
    bg: "bg-amber-100",
    text: "text-amber-700",
    icon: "eye",
    label: "Watch",
  },
};

export function DecisionBadge({ decision }: { decision: Decision }) {
  const style = STYLES[decision];

  return (
    <div className="flex items-center gap-3">
      <div
        className={`flex h-12 w-12 items-center justify-center rounded-full ${style.bg}`}
      >
        <i className={`ti ti-${style.icon} text-2xl ${style.text}`} />
      </div>
      <div>
        <p className="text-xs text-gray-400">Decision</p>
        <p className={`text-xl font-medium ${style.text}`}>{style.label}</p>
      </div>
    </div>
  );
}
