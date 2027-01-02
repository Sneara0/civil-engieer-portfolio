import Image from "next/image";
import { ArrowUpRight, Ruler, ShieldCheck, Workflow } from "lucide-react";

const expertiseItems = [
  {
    icon: Ruler,
    title: "Structural design",
    description:
      "Thoughtful structural solutions grounded in safety, clarity, and performance.",
  },
  {
    icon: Workflow,
    title: "Project coordination",
    description:
      "Keeping drawings, teams, and project requirements aligned from start to finish.",
  },
  {
    icon: ShieldCheck,
    title: "Quality & safety",
    description:
      "A detail-focused approach to responsible, buildable engineering.",
  },
];

export default function AboutSection() {
  return (
    <section
      aria-labelledby="about-heading"
      className="scroll-mt-20 border-b border-neutral-200 bg-white py-20 sm:scroll-mt-24 sm:py-28"
      id="about"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-20 lg:px-12">
        <div className="relative min-h-[390px] overflow-hidden sm:min-h-[520px]">
          <Image
            alt="Warm, light-filled contemporary interior with structural detailing"
            className="object-cover"
            fill
            sizes="(max-width: 1024px) 100vw, 45vw"
            src="/architecture-about.jpg"
          />
          <div className="absolute bottom-0 left-0 bg-white px-5 py-4 sm:px-7">
            <p className="text-[9px] font-semibold tracking-[0.2em] text-neutral-500 uppercase">
              Engineering perspective
            </p>
            <p className="mt-1 text-sm font-medium text-neutral-900">
              Detail makes the difference.
            </p>
          </div>
        </div>

        <div className="py-2">
          <p className="flex items-center gap-3 text-[10px] font-semibold tracking-[0.22em] text-neutral-500 uppercase">
            <span className="h-px w-8 bg-amber-600" />
            About me
          </p>
          <h2
            className="mt-5 max-w-xl text-3xl leading-tight font-medium tracking-[-0.04em] text-neutral-950 sm:text-5xl"
            id="about-heading"
          >
            Thoughtful engineering, from the ground up.
          </h2>
          <p className="mt-6 max-w-xl text-sm leading-7 text-neutral-600 sm:text-base sm:leading-8">
            Good civil engineering balances structural integrity,
            constructability, and long-term value. I bring those priorities
            together across design coordination, site execution, and resilient
            infrastructure.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {["Structural design", "Site planning", "Project coordination"].map(
              (skill) => (
                <span
                  className="border border-neutral-200 px-3 py-2 text-[9px] font-semibold tracking-[0.12em] text-neutral-600 uppercase"
                  key={skill}
                >
                  {skill}
                </span>
              ),
            )}
          </div>

          <div className="mt-10 border-t border-neutral-200">
            {expertiseItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <article
                  className="flex gap-4 border-b border-neutral-200 py-4"
                  key={item.title}
                >
                  <span className="mt-0.5 text-amber-700">
                    <Icon aria-hidden="true" size={18} strokeWidth={1.6} />
                  </span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="text-xs font-semibold tracking-wide text-neutral-900 sm:text-sm">
                        {item.title}
                      </h3>
                      <span className="font-mono text-[10px] text-neutral-400">
                        0{index + 1}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-5 text-neutral-500">
                      {item.description}
                    </p>
                  </div>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="mt-0.5 text-neutral-400"
                    size={14}
                  />
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
