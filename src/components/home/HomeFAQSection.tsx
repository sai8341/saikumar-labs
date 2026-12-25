import { ChevronDown } from "lucide-react";
import { faqs } from "./homeContent";

export function HomeFAQSection() {
  return (
    <section id="faq" className="border-t border-bg-border py-14 md:py-20" aria-labelledby="faq-heading">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 id="faq-heading" className="font-bold">
          Questions people ask first
        </h2>
        <div className="mt-6 divide-y divide-bg-border border-y border-bg-border">
          {faqs.map((faq) => (
            <details key={faq.q} className="group">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold text-text-primary [&::-webkit-details-marker]:hidden">
                {faq.q}
                <ChevronDown aria-hidden="true" className="size-5 shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <p className="pb-5 pr-8 text-base leading-relaxed">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
