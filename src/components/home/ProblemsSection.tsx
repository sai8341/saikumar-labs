import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { problems } from "./homeContent";

export function ProblemsSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20 lg:px-8" aria-labelledby="problems-heading">
      <h2 id="problems-heading" className="max-w-xl font-bold">
        Which of these sounds like your business?
      </h2>
      <ul className="mt-7 divide-y divide-bg-border border-y border-bg-border">
        {problems.map((item) => (
          <li key={item.problem}>
            <Link
              href={item.href}
              className="group grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1.5 py-5 md:grid-cols-[1fr_1.15fr_auto] md:gap-x-10"
            >
              <h3 className="text-lg font-bold leading-snug group-hover:text-accent-primary">{item.problem}</h3>
              <div className="col-start-1 row-start-2 md:col-start-2 md:row-start-1">
                <p className="text-base leading-relaxed">{item.fix}</p>
                <p className="mt-1 text-sm font-semibold text-accent-primary">{item.service}</p>
              </div>
              <ArrowRight
                aria-hidden="true"
                className="col-start-2 row-span-2 row-start-1 size-5 text-text-primary md:col-start-3 md:row-span-1"
              />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
