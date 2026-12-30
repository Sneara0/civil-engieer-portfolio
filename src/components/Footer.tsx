import { ArrowUp, ArrowUpRight, Building2 } from "lucide-react";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Project", href: "#project" },
  { label: "Job", href: "#job" },
  { label: "Contact", href: "#contact" },
];

const focusLinks = [
  { label: "Structural design", href: "#about" },
  { label: "Site & infrastructure", href: "#project" },
  { label: "Project coordination", href: "#about" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-slate-950 text-white">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute -top-32 -right-24 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="pt-10 sm:pt-14">
          <div className="relative isolate overflow-hidden rounded-2xl bg-gradient-to-br from-blue-700 via-blue-800 to-slate-900 p-6 shadow-2xl shadow-blue-950/30 sm:rounded-3xl sm:p-10 lg:p-12">
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 opacity-15 [background-image:linear-gradient(to_right,#bfdbfe_1px,transparent_1px),linear-gradient(to_bottom,#bfdbfe_1px,transparent_1px)] [background-size:36px_36px]"
            />
            <div
              aria-hidden="true"
              className="absolute -top-24 -right-16 -z-10 h-64 w-64 rounded-full border border-blue-300/20"
            />
            <div className="flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-[0.2em] text-amber-300 uppercase">
                  Have a project in mind?
                </p>
                <h2 className="mt-4 text-3xl leading-tight font-semibold tracking-tight sm:text-4xl lg:text-5xl">
                  Let&apos;s build something{" "}
                  <span className="text-blue-200">that lasts.</span>
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-6 text-blue-100/80 sm:text-base">
                  Get in touch to discuss a project, a role, or a collaboration.
                </p>
              </div>
              <a
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-amber-400 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-slate-950/20 transition-all hover:-translate-y-0.5 hover:bg-amber-300"
                href="#contact"
              >
                Start a conversation
                <ArrowUpRight aria-hidden="true" size={17} />
              </a>
            </div>
          </div>
        </div>

        <div className="grid gap-10 py-10 sm:py-12 md:grid-cols-[1.3fr_0.7fr_1fr] md:gap-12">
          <div>
            <a
              aria-label="Civil Engineer home"
              className="inline-flex items-center gap-3"
              href="#home"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-950/40">
                <Building2 aria-hidden="true" size={23} strokeWidth={1.8} />
              </span>
              <span className="text-lg font-bold tracking-tight">
                Civil Engineer
              </span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-6 text-slate-400">
              Thoughtful engineering, practical design, and a commitment to
              building places that last.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="text-sm font-semibold">Explore</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 md:grid-cols-1">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    className="text-sm text-slate-400 transition-colors hover:text-white"
                    href={link.href}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Areas of expertise">
            <h2 className="text-sm font-semibold">Areas of expertise</h2>
            <ul className="mt-4 grid gap-3">
              {focusLinks.map((link) => (
                <li key={link.label}>
                  <a
                    className="text-sm text-slate-400 transition-colors hover:text-white"
                    href={link.href}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col gap-3 border-t border-slate-800 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © Civil Engineer Portfolio. All rights reserved.
          </p>
          <a
            className="inline-flex items-center gap-2 font-medium text-slate-400 transition-colors hover:text-white"
            href="#home"
          >
            Back to top <ArrowUp aria-hidden="true" size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
