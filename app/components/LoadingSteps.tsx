const STEPS = [
  "Resolving company",
  "Gathering news",
  "Fetching financials",
  "Analyzing strengths and risks",
  "Reaching a decision",
];

export function LoadingSteps({ activeStep }: { activeStep: number }) {
  return (
    <div className="mx-auto max-w-sm py-8">
      {STEPS.map((step, i) => (
        <div key={step} className="mb-3 flex items-center gap-3 text-sm">
          <i
            className={`ti ${
              i < activeStep
                ? "ti-check text-green-600"
                : i === activeStep
                  ? "ti-loader-2 animate-spin text-gray-500"
                  : "ti-point text-gray-300"
            } text-base`}
          />
          <span
            className={i <= activeStep ? "text-gray-700" : "text-gray-400"}
          >
            {step}
          </span>
        </div>
      ))}
    </div>
  );
}
