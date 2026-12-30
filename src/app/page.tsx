import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Compass,
  Layers3,
  Mail,
  MapPin,
  Phone,
  Ruler,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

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

const projectAreas = [
  {
    number: "01",
    category: "STRUCTURAL",
    icon: Building2,
    title: "Building structures",
    description:
      "Structural systems, foundations, and practical design for the built environment.",
    className: "bg-blue-50 text-blue-700",
    artworkClass: "from-blue-100 via-sky-50 to-white",
  },
  {
    number: "02",
    category: "INFRASTRUCTURE",
    icon: Layers3,
    title: "Site & infrastructure",
    description:
      "Site development, drainage, and infrastructure planned for real-world needs.",
    className: "bg-amber-50 text-amber-700",
    artworkClass: "from-amber-100 via-orange-50 to-white",
  },
  {
    number: "03",
    category: "RESILIENCE",
    icon: Compass,
    title: "Resilient design",
    description:
      "Long-term thinking that considers materials, context, and lasting performance.",
    className: "bg-emerald-50 text-emerald-700",
    artworkClass: "from-emerald-100 via-teal-50 to-white",
  },
];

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

const contactItems = [
  { icon: Mail, label: "Email", value: "Add your email address" },
  { icon: Phone, label: "Phone", value: "Add your phone number" },
  { icon: MapPin, label: "Location", value: "Add your city or region" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      <Navbar />

      <main>
        <section
          aria-labelledby="home-heading"
          className="scroll-mt-20 overflow-hidden bg-slate-950 text-white sm:scroll-mt-24"
          id="home"
        >
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:py-24">
            <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(to_right,#64748b_1px,transparent_1px),linear-gradient(to_bottom,#64748b_1px,transparent_1px)] [background-size:48px_48px]" />
            <div className="relative z-10">
              <p className="mb-5 flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-blue-300 uppercase">
                <span className="h-px w-8 bg-amber-400" />
                Civil engineering · Structural design
              </p>
              <h1
                className="max-w-2xl text-4xl leading-tight font-semibold tracking-tight sm:text-5xl lg:text-6xl"
                id="home-heading"
              >
                Strong foundations.
                <span className="mt-1 block text-blue-300">
                  Better places to live.
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
                Thoughtful civil engineering for structures and infrastructure
                designed to serve people, communities, and the future.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  className="inline-flex items-center gap-2 rounded-md bg-amber-400 px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-300"
                  href="#project"
                >
                  Explore projects <ArrowRight aria-hidden="true" size={17} />
                </a>
                <a
                  className="inline-flex items-center gap-2 rounded-md border border-slate-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-white"
                  href="#contact"
                >
                  Get in touch <ArrowUpRight aria-hidden="true" size={17} />
                </a>
              </div>
              <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-300">
                <span className="flex items-center gap-2">
                  <ShieldCheck
                    aria-hidden="true"
                    className="text-amber-400"
                    size={17}
                  />
                  Safety-minded design
                </span>
                <span className="flex items-center gap-2">
                  <Ruler
                    aria-hidden="true"
                    className="text-amber-400"
                    size={17}
                  />
                  Practical engineering
                </span>
              </div>
            </div>

            <div className="relative z-10 mx-auto w-full max-w-xl">
              <div className="absolute -inset-4 rounded-3xl bg-blue-500/10 blur-2xl" />
              <div className="relative overflow-hidden rounded-2xl border border-slate-700 bg-slate-900/80 p-4 shadow-2xl sm:p-6">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-medium tracking-[0.18em] text-slate-300 uppercase">
                    Built with purpose
                  </span>
                  <span className="rounded-full border border-slate-700 px-3 py-1 text-[10px] tracking-wider text-blue-200 uppercase">
                    Design / Plan / Build
                  </span>
                </div>
                <svg
                  aria-label="Abstract structural engineering blueprint illustration"
                  className="w-full"
                  fill="none"
                  role="img"
                  viewBox="0 0 520 360"
                >
                  <defs>
                    <pattern
                      height="24"
                      id="blueprint-grid"
                      patternUnits="userSpaceOnUse"
                      width="24"
                    >
                      <path
                        d="M24 0H0V24"
                        stroke="#94A3B8"
                        strokeOpacity=".16"
                        strokeWidth="1"
                      />
                    </pattern>
                  </defs>
                  <rect
                    fill="url(#blueprint-grid)"
                    height="360"
                    width="520"
                  />
                  <path
                    d="M42 304H478M66 304V188l94-42v158m0 0V104l128-38v238m0 0V164l97-48v188"
                    stroke="#93C5FD"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="3"
                  />
                  <path
                    d="M66 214h94m-94 32h94m-94 32h94m34-163 128 38m-128-7 128 38m-128-7 128 38m-128-7 128 38m-128-7v30m34-30v30m34-30v30m34-30v30m-2-190v38m-31-29v38m-31-29v38m-31-29v38m160 34 97 48m-97-15 97 48m-97-15 97 48m-70-80v92m34-75v75"
                    stroke="#64748B"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M66 322h319"
                    stroke="#FBBF24"
                    strokeDasharray="5 7"
                    strokeWidth="2"
                  />
                  <circle cx="414" cy="72" r="26" fill="#1E3A5F" />
                  <path
                    d="M404 72h20m-10-10v20"
                    stroke="#FBBF24"
                    strokeLinecap="round"
                    strokeWidth="2"
                  />
                </svg>
                <div className="mt-3 flex items-center justify-between border-t border-slate-700 pt-4">
                  <span className="text-xs text-slate-400">
                    Engineering for the real world
                  </span>
                  <Building2
                    aria-hidden="true"
                    className="text-amber-400"
                    size={20}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="about-heading"
          className="scroll-mt-20 bg-slate-50 py-16 sm:scroll-mt-24 sm:py-24"
          id="about"
        >
          <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-blue-700 uppercase">
                01 / About
              </p>
              <h2
                className="mt-4 text-3xl leading-tight font-semibold tracking-tight sm:text-4xl"
                id="about-heading"
              >
                Engineering the details behind lasting structures.
              </h2>
              <p className="mt-5 text-base leading-7 text-slate-600">
                Good civil engineering balances structural integrity,
                constructability, and long-term value. This portfolio brings
                those priorities together across design coordination, site
                execution, and resilient infrastructure.
              </p>
              <div className="mt-7 flex flex-wrap gap-2">
                {["Structural design", "Site planning", "Project coordination"].map(
                  (skill) => (
                    <span
                      className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600"
                      key={skill}
                    >
                      {skill}
                    </span>
                  ),
                )}
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {expertiseItems.map((item) => {
                const Icon = item.icon;
                return (
                  <article
                    className="flex gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                    key={item.title}
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                      <Icon aria-hidden="true" size={21} />
                    </span>
                    <div>
                      <h3 className="font-semibold text-slate-900">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="project-heading"
          className="scroll-mt-20 py-16 sm:scroll-mt-24 sm:py-24"
          id="project"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-blue-700 uppercase">
                  02 / Project
                </p>
                <h2
                  className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl"
                  id="project-heading"
                >
                  Engineering for every scale.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-6 text-slate-600">
                Areas of focus across the built environment, from the ground
                beneath a structure to the systems that connect communities.
              </p>
            </div>

            <div className="mt-9 grid gap-4 md:grid-cols-3">
              {projectAreas.map((project) => {
                const Icon = project.icon;
                return (
                  <article
                    className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
                    key={project.number}
                  >
                    <div
                      className={`relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br ${project.artworkClass}`}
                    >
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 opacity-35 [background-image:linear-gradient(to_right,#64748b_1px,transparent_1px),linear-gradient(to_bottom,#64748b_1px,transparent_1px)] [background-size:28px_28px]"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute -right-2 -bottom-10 font-mono text-[9rem] leading-none font-bold text-white/70"
                      >
                        {project.number}
                      </span>
                      <span
                        className={`relative flex h-20 w-20 items-center justify-center rounded-2xl shadow-lg ring-1 ring-black/5 ${project.className}`}
                      >
                        <Icon aria-hidden="true" size={36} strokeWidth={1.6} />
                      </span>
                    </div>
                    <div className="p-5 sm:p-6">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="text-lg font-semibold">
                          {project.title}
                        </h3>
                        <span className="shrink-0 text-[10px] font-semibold tracking-widest text-slate-400">
                          {project.category}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        {project.description}
                      </p>
                      <a
                        aria-label={`Contact about ${project.title.toLowerCase()}`}
                        className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-700"
                        href="#contact"
                      >
                        Discuss a project
                        <ArrowRight
                          aria-hidden="true"
                          className="transition-transform group-hover:translate-x-1"
                          size={16}
                        />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="job-heading"
          className="relative scroll-mt-20 overflow-hidden bg-slate-50 py-16 sm:scroll-mt-24 sm:py-24"
          id="job"
        >
          <div
            aria-hidden="true"
            className="absolute -top-32 -right-24 h-80 w-80 rounded-full bg-blue-100/70 blur-3xl"
          />
          <div className="relative mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-blue-700 uppercase">
                03 / Job
              </p>
              <h2
                className="mt-4 text-3xl leading-tight font-semibold tracking-tight text-slate-950 sm:text-4xl"
                id="job-heading"
              >
                From first sketch to final handover.
              </h2>
              <p className="mt-4 max-w-lg leading-7 text-slate-600">
                A considered workflow turns technical requirements into clear,
                coordinated, and buildable outcomes.
              </p>
              <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-xs font-semibold tracking-wide text-blue-800 shadow-sm">
                <span className="h-2 w-2 rounded-full bg-amber-400" />
                PLAN <span className="text-slate-300">/</span> COORDINATE{" "}
                <span className="text-slate-300">/</span> DELIVER
              </div>
            </div>

            <ol className="divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-900/5 sm:p-7">
              {deliverySteps.map((step) => {
                const Icon = step.icon;
                return (
                  <li
                    className="group flex gap-4 py-5 first:pt-0 last:pb-0 sm:gap-5"
                    key={step.number}
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition-colors group-hover:bg-blue-700 group-hover:text-white">
                      <Icon aria-hidden="true" size={22} strokeWidth={1.8} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <h3 className="font-semibold tracking-tight text-slate-900">
                          {step.title}
                        </h3>
                        <span className="font-mono text-xs text-slate-400">
                          {step.number}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm leading-6 text-slate-600">
                        {step.description}
                      </p>
                    </div>
                    <ArrowRight
                      aria-hidden="true"
                      className="mt-3 shrink-0 text-slate-300 transition-all group-hover:translate-x-1 group-hover:text-blue-700"
                      size={17}
                    />
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        <section
          aria-labelledby="contact-heading"
          className="scroll-mt-20 bg-slate-950 py-16 text-white sm:scroll-mt-24 sm:py-24"
          id="contact"
        >
          <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:items-center">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-blue-300 uppercase">
                04 / Contact
              </p>
              <h2
                className="mt-4 text-3xl leading-tight font-semibold tracking-tight sm:text-4xl"
                id="contact-heading"
              >
                Have a project in mind?
              </h2>
              <p className="mt-4 max-w-lg leading-7 text-slate-300">
                Add your contact details here so clients, collaborators, and
                employers can reach you.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {contactItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    className="rounded-xl border border-slate-700 bg-slate-900 p-4 transition-colors hover:border-blue-400/60 sm:p-5"
                    key={item.label}
                  >
                    <Icon
                      aria-hidden="true"
                      className="text-amber-400"
                      size={20}
                    />
                    <h3 className="mt-4 text-sm font-semibold text-white">
                      {item.label}
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-slate-400">
                      {item.value}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
