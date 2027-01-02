"use client";

const navigationItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#project" },
  { label: "Process", href: "#job" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200/80 bg-white/95 backdrop-blur-xl">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-12"
      >
        <a
          aria-label="Civil Engineer home"
          className="flex items-center gap-3"
          href="#home"
        >
          <span className="flex h-10 w-10 items-center justify-center border border-neutral-900 text-neutral-950">
            <svg
              aria-hidden="true"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                d="M3 20h18M5 20V8l4-3v15m0-9 5-4v13m0-7 5-3v10"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.4"
              />
              <path d="M3 20h18" stroke="#b7791f" strokeWidth="2" />
            </svg>
          </span>
          <span className="grid gap-0.5">
            <span className="text-sm font-semibold tracking-[0.08em] text-neutral-950 uppercase">
              Civil Engineer
            </span>
            <span className="text-[8px] font-medium tracking-[0.2em] text-neutral-500 uppercase">
              Structures · Infrastructure
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {navigationItems.map((item) => (
            <li key={item.href}>
              <a
                className="text-[10px] font-semibold tracking-[0.16em] text-neutral-600 uppercase transition-colors hover:text-amber-700"
                href={item.href}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          className="mr-3 hidden border border-neutral-900 px-4 py-3 text-[10px] font-semibold tracking-[0.14em] text-neutral-950 uppercase transition-colors hover:bg-neutral-950 hover:text-white lg:inline-flex"
          href="#contact"
        >
          Start a project
        </a>

        <details className="group relative lg:hidden">
          <summary className="flex h-10 w-10 cursor-pointer list-none items-center justify-center border border-neutral-300 text-neutral-900 transition-colors hover:border-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700">
            <span className="sr-only">Open navigation menu</span>
            <svg
              aria-hidden="true"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.8"
              />
            </svg>
          </summary>
          <ul className="absolute right-0 mt-3 w-60 border border-neutral-200 bg-white p-2 shadow-xl">
            {[...navigationItems, { label: "Contact", href: "#contact" }].map(
              (item) => (
                <li key={item.href}>
                  <a
                    className="block px-4 py-3 text-[10px] font-semibold tracking-[0.15em] text-neutral-700 uppercase transition-colors hover:bg-neutral-50 hover:text-amber-700"
                    href={item.href}
                    onClick={(event) => {
                      const disclosure =
                        event.currentTarget.closest("details");
                      if (disclosure) disclosure.open = false;
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ),
            )}
            <li className="px-2 pt-2">
              <a
                className="block bg-neutral-950 px-4 py-3 text-center text-[10px] font-semibold tracking-[0.15em] text-white uppercase"
                href="#contact"
                onClick={(event) => {
                  const disclosure = event.currentTarget.closest("details");
                  if (disclosure) disclosure.open = false;
                }}
              >
                Start a project
              </a>
            </li>
          </ul>
        </details>
      </nav>
    </header>
  );
}
