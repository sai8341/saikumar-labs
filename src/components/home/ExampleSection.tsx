import Link from "next/link";
import { SampleChat } from "./SampleChat";
import { exampleSteps } from "./homeContent";

export function ExampleSection() {
  return (
    <section className="border-y border-bg-border bg-[#F5F4F0] py-14 md:py-20" aria-labelledby="example-heading">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8">
        <div>
          <h2 id="example-heading" className="font-bold">
            A clinic is closed. The booking still happens.
          </h2>
          <p className="mt-3 text-base leading-relaxed">
            This is our own demo, set up as a dental clinic. The same setup can book a demo class for a coaching institute or a
            site visit for a real estate agent.
          </p>
          <dl className="mt-6 space-y-4">
            {exampleSteps.map((step) => (
              <div key={step.title} className="border-l-2 border-text-primary pl-4">
                <dt className="text-lg font-bold text-text-primary">{step.title}</dt>
                <dd className="text-base leading-relaxed">{step.text}</dd>
              </div>
            ))}
          </dl>
          <Link
            href="/services/clinic-lead-systems"
            className="mt-5 inline-flex min-h-11 items-center font-semibold text-text-primary underline underline-offset-4"
          >
            See the setup for clinics
          </Link>
        </div>
        <SampleChat />
      </div>
    </section>
  );
}
