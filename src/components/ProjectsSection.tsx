import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const projectAreas = [
  {
    number: "01",
    category: "STRUCTURAL",
    title: "Building structures",
    description:
      "Structural systems, foundations, and practical design for the built environment.",
    image: "/architecture-project-1.jpg",
    imageAlt: "Angular white architectural building against an open sky",
  },
  {
    number: "02",
    category: "INFRASTRUCTURE",
    title: "Site & infrastructure",
    description:
      "Site development, drainage, and infrastructure planned for real-world needs.",
    image: "/architecture-project-2.jpg",
    imageAlt: "Modern glass office towers seen from street level",
  },
  {
    number: "03",
    category: "RESILIENCE",
    title: "Resilient design",
    description:
      "Long-term thinking that considers materials, context, and lasting performance.",
    image: "/architecture-project-3.jpg",
    imageAlt: "Contemporary interior with natural light and visible structural details",
  },
];

export default function ProjectsSection() {
  return (
    <section
      aria-labelledby="project-heading"
      className="scroll-mt-20 bg-[#fbfaf8] py-20 sm:scroll-mt-24 sm:py-28"
      id="project"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-10 flex flex-col justify-between gap-5 sm:mb-14 sm:flex-row sm:items-end">
          <div>
            <p className="flex items-center gap-3 text-[10px] font-semibold tracking-[0.22em] text-neutral-500 uppercase">
              <span className="h-px w-8 bg-amber-600" />
              Areas of focus
            </p>
            <h2
              className="mt-5 max-w-2xl text-3xl leading-tight font-medium tracking-[-0.04em] text-neutral-950 sm:text-5xl"
              id="project-heading"
            >
              A journey through the built environment.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-neutral-500">
            From structural systems to the spaces and infrastructure that
            connect communities.
          </p>
        </div>

        <div>
          {projectAreas.map((project, index) => (
            <article
              className="grid gap-7 border-t border-neutral-200 py-8 sm:gap-10 sm:py-10 lg:grid-cols-2 lg:items-center lg:gap-16"
              key={project.number}
            >
              <div
                className={`group relative aspect-[1.18] overflow-hidden bg-neutral-200 ${index % 2 === 1 ? "lg:order-2" : ""}`}
              >
                <Image
                  alt={project.imageAlt}
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  src={project.image}
                />
                <span className="absolute top-4 left-4 bg-white px-3 py-2 font-mono text-[10px] text-neutral-700">
                  {project.number} / 03
                </span>
                <span
                  aria-hidden="true"
                  className="absolute right-4 bottom-4 flex h-10 w-10 items-center justify-center bg-white text-neutral-950"
                >
                  <ArrowUpRight size={17} />
                </span>
              </div>
              <div
                className={`flex flex-col justify-center py-2 lg:px-5 ${index % 2 === 1 ? "lg:order-1" : ""}`}
              >
                <p className="flex items-center gap-3 text-[9px] font-semibold tracking-[0.2em] text-amber-700 uppercase">
                  <span className="h-px w-7 bg-amber-600" />
                  {project.category}
                </p>
                <h3 className="mt-5 text-2xl leading-tight font-medium tracking-[-0.035em] text-neutral-950 sm:text-3xl">
                  {project.title}
                </h3>
                <p className="mt-4 max-w-md text-sm leading-7 text-neutral-500">
                  {project.description}
                </p>
                <a
                  aria-label={`Contact about ${project.title.toLowerCase()}`}
                  className="mt-7 inline-flex w-fit items-center gap-3 border-b border-neutral-300 pb-2 text-[10px] font-semibold tracking-[0.14em] text-neutral-900 uppercase transition-colors hover:border-amber-700 hover:text-amber-700"
                  href="#contact"
                >
                  Discuss a project
                  <ArrowUpRight aria-hidden="true" size={14} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
