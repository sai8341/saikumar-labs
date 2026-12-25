import { sampleDiagnosis } from "./homeContent";

export function DiagnosisCard() {
  return (
    <figure className="mx-auto w-full max-w-md">
      <ol className="overflow-hidden rounded-3xl border border-bg-border bg-white shadow-lg">
        {sampleDiagnosis.map((step, index) => {
          const isLast = index === sampleDiagnosis.length - 1;
          return (
            <li
              key={step.label}
              className={`grid grid-cols-[5.25rem_1fr] gap-3 px-5 py-4 sm:px-6 sm:py-5 ${
                isLast ? "bg-text-primary" : "border-b border-bg-border"
              }`}
            >
              <span className={`text-sm font-semibold leading-6 ${isLast ? "text-[#8FBCFF]" : "text-accent-primary"}`}>
                {step.label}
              </span>
              <p className={`text-base leading-6 ${isLast ? "font-semibold text-white" : "text-text-primary"}`}>{step.text}</p>
            </li>
          );
        })}
      </ol>
      <figcaption className="mt-3 text-center text-sm">An example of how we work through a problem.</figcaption>
    </figure>
  );
}
