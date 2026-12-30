"use client";

const navigationItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Project", href: "#project" },
  { label: "Job", href: "#job" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 md:py-4"
      >
        <a
          aria-label="Civil Engineer home"
          className="flex items-center gap-2.5"
          href="#home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-700 text-white">
            <svg
              aria-hidden="true"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                d="M4 20h16M6 20V5h8v15m0-11h4v11M9 8h2m-2 4h2m-2 4h2m6-3h.01m-.01 3h.01"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.7"
              />
            </svg>
          </span>
          <span className="text-base font-bold tracking-tight text-slate-900">
            Civil Engineer
          </span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {navigationItems.map((item) => (
            <li key={item.href}>
              <a
                className="text-sm font-medium text-slate-700 transition-colors hover:text-blue-700"
                href={item.href}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <details className="group relative md:hidden">
          <summary className="flex cursor-pointer list-none items-center gap-2 rounded-md border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-blue-700 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700">
            Menu
            <svg
              aria-hidden="true"
              className="h-4 w-4 transition-transform group-open:rotate-180"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                d="m6 9 6 6 6-6"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.8"
              />
            </svg>
          </summary>
          <ul className="absolute right-0 mt-2 w-52 rounded-lg border border-slate-200 bg-white p-2 shadow-lg">
            {navigationItems.map((item) => (
              <li key={item.href}>
                <a
                  className="block rounded-md px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-blue-700"
                  href={item.href}
                  onClick={(event) => {
                    const disclosure = event.currentTarget.closest("details");
                    if (disclosure) disclosure.open = false;
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </details>
      </nav>
    </header>
  );
}
