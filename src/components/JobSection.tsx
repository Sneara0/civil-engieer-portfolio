import { ArrowRight, Compass, ShieldCheck, Workflow } from "lucide-react";

const deliverySteps = [
  {
    number: "01",
    icon: Compass,
    title: "Understand the site",
    description:
      "Start with context, constraints, and the people who will use the project.",
  },
  {
    number: "02",
    icon: Workflow,
    title: "Coordinate the design",
    description:
      "Bring technical requirements and project teams together around a clear plan.",
  },
  {
    number: "03",
    icon: ShieldCheck,
    title: "Deliver with care",
    description:
      "Keep constructability, quality, and safety in focus through execution.",
  },
];

export default function JobSection() {
  return (
    <section
      aria-labelledby="job-heading"
      className="scroll-mt-20 border-y border-neutral-200 bg-white py-20 sm:scroll-mt-24 sm:py-28"
      id="job"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-20 lg:px-12">
        <div>
          <p className="flex items-center gap-3 text-[10px] font-semibold tracking-[0.22em] text-neutral-500 uppercase">
            <span className="h-px w-8 bg-amber-600" />
            Process
          </p>
          <h2
            className="mt-5 text-3xl leading-tight font-medium tracking-[-0.04em] text-neutral-950 sm:text-5xl"
            id="job-heading"
          >
            Clarity at every step.
          </h2>
          <p className="mt-5 max-w-lg text-sm leading-7 text-neutral-500 sm:text-base sm:leading-8">
            A considered workflow turns technical requirements into clear,
            coordinated, and buildable outcomes.
          </p>
        </div>

        <ol className="border-t border-neutral-200">
          {deliverySteps.map((step) => {
            const Icon = step.icon;
            return (
              <li
                className="group flex gap-4 border-b border-neutral-200 py-5 sm:gap-6 sm:py-6"
                key={step.number}
              >
                <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center border border-neutral-200 text-amber-700 transition-colors group-hover:border-amber-700 group-hover:bg-amber-700 group-hover:text-white">
                  <Icon aria-hidden="true" size={17} strokeWidth={1.6} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="text-sm font-semibold tracking-tight text-neutral-900">
                      {step.title}
                    </h3>
                    <span className="font-mono text-[10px] text-neutral-400">
                      {step.number}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-6 text-neutral-500 sm:text-sm">
                    {step.description}
                  </p>
                </div>
                <ArrowRight
                  aria-hidden="true"
                  className="mt-2 shrink-0 text-neutral-300 transition-all group-hover:translate-x-1 group-hover:text-amber-700"
                  size={15}
                />
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
