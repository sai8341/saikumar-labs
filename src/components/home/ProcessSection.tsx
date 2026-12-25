import { steps } from "./homeContent";

export function ProcessSection() {
  return (
    <section id="process" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20 lg:px-8" aria-labelledby="process-heading">
      <div className="grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div>
          <h2 id="process-heading" className="font-bold">
            How we work
          </h2>
          <p className="mt-3 max-w-md text-base leading-relaxed">
            We start with the problem. What we build comes after that.
          </p>
          <figure className="mt-8 hidden border-l-2 border-accent-primary pl-5 lg:block">
            <FounderNote />
          </figure>
        </div>
        <ol className="space-y-6">
          {steps.map((step, index) => (
            <li key={step.title} className="grid grid-cols-[2.25rem_1fr] gap-3">
              <span
                aria-hidden="true"
                className="flex size-9 items-center justify-center rounded-full bg-text-primary text-sm font-bold text-white"
              >
                {index + 1}
              </span>
              <div>
                <h3 className="text-lg font-bold leading-9">{step.title}</h3>
                <p className="text-base leading-relaxed">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <figure className="border-l-2 border-accent-primary pl-5 lg:hidden">
          <FounderNote />
        </figure>
      </div>
    </section>
  );
}

function FounderNote() {
  return (
    <>
      <blockquote className="text-lg leading-relaxed text-text-primary">
        I look at your problem, write the code and test it myself. When you message, you are talking to the person
        building it.
      </blockquote>
      <figcaption className="mt-3 text-base">
        <span className="font-bold text-text-primary">Sai Kumar</span>, founder
      </figcaption>
    </>
  );
}
