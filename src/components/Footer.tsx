import { ArrowUp, Building2 } from "lucide-react";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#project" },
  { label: "Process", href: "#job" },
  { label: "Contact", href: "#contact" },
];

const focusLinks = [
  { label: "Structural design", href: "#about" },
  { label: "Infrastructure", href: "#project" },
  { label: "Project coordination", href: "#about" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-neutral-950 text-white">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-amber-600"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 border-b border-neutral-800 py-10 sm:py-14 md:grid-cols-[1.4fr_0.7fr_0.9fr] md:gap-12">
          <div>
            <a
              aria-label="Civil Engineer home"
              className="inline-flex items-center gap-3.5"
              href="#home"
            >
              <span className="flex h-11 w-11 items-center justify-center border border-neutral-700 text-amber-500">
                <Building2 aria-hidden="true" size={21} strokeWidth={1.5} />
              </span>
              <span className="text-sm font-semibold tracking-[0.1em] uppercase">
                Civil Engineer
              </span>
            </a>
            <p className="mt-5 max-w-sm text-xs leading-6 text-neutral-400">
              Thoughtful engineering and practical design for places built to
              last.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="text-[9px] font-semibold tracking-[0.2em] text-neutral-400 uppercase">
              Explore
            </h2>
            <ul className="mt-5 grid gap-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    className="text-xs text-neutral-300 transition-colors hover:text-amber-400"
                    href={link.href}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Areas of expertise">
            <h2 className="text-[9px] font-semibold tracking-[0.2em] text-neutral-400 uppercase">
              Areas of expertise
            </h2>
            <ul className="mt-5 grid gap-3">
              {focusLinks.map((link) => (
                <li key={link.label}>
                  <a
                    className="text-xs text-neutral-300 transition-colors hover:text-amber-400"
                    href={link.href}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col gap-3 py-5 text-[10px] tracking-wide text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© Civil Engineer Portfolio. All rights reserved.</p>
          <a
            className="inline-flex items-center gap-2 font-medium text-neutral-300 transition-colors hover:text-amber-400"
            href="#home"
          >
            Back to top <ArrowUp aria-hidden="true" size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
