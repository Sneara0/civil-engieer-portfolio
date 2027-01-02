import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import JobSection from "@/components/JobSection";
import Navbar from "@/components/Navbar";
import ProjectsSection from "@/components/ProjectsSection";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white font-sans text-neutral-950">
      <Navbar />

      <main>
        <section
          aria-labelledby="home-heading"
          className="scroll-mt-20 overflow-hidden bg-[#fbfaf8] sm:scroll-mt-24"
          id="home"
        >
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[0.88fr_1.12fr] lg:gap-14 lg:px-12 lg:py-20">
            <div className="relative z-10 py-4 lg:py-10">
              <p className="mb-6 flex items-center gap-3 text-[10px] font-semibold tracking-[0.24em] text-neutral-500 uppercase sm:text-xs">
                <span className="h-px w-9 bg-amber-600" />
                Civil engineering · Structural design
              </p>
              <h1
                className="max-w-2xl text-[2.65rem] leading-[1.08] font-medium tracking-[-0.055em] text-neutral-950 sm:text-6xl lg:text-[4.35rem]"
                id="home-heading"
              >
                Transforming concepts into{" "}
                <span className="text-neutral-500">concrete realities.</span>
              </h1>
              <p className="mt-6 max-w-lg text-sm leading-7 text-neutral-600 sm:text-base sm:leading-8">
                Thoughtful structural design and practical engineering, shaped
                around the people and places our work serves.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                <a
                  className="inline-flex items-center gap-3 bg-neutral-950 px-5 py-3.5 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-amber-700"
                  href="#project"
                >
                  Explore selected work
                  <ArrowRight aria-hidden="true" size={16} />
                </a>
                <a
                  className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-700 transition-colors hover:text-amber-700"
                  href="#about"
                >
                  Discover my approach
                  <ArrowUpRight aria-hidden="true" size={15} />
                </a>
              </div>
              <div className="mt-12 flex items-center gap-3 text-[10px] font-medium tracking-[0.17em] text-neutral-500 uppercase">
                <span className="h-px w-8 bg-amber-600" />
                Designed with purpose
              </div>
            </div>

            <div className="relative min-h-[360px] overflow-hidden sm:min-h-[480px] lg:min-h-[600px]">
              <Image
                alt="Sculptural modern building rising between two facades"
                className="object-cover object-center"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                src="/architecture-hero.jpg"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-neutral-950/35 via-transparent to-transparent"
              />
              <div className="absolute right-5 bottom-5 left-5 flex items-end justify-between text-white sm:right-8 sm:bottom-8 sm:left-8">
                <div>
                  <p className="text-[9px] font-semibold tracking-[0.2em] uppercase">
                    Built environment
                  </p>
                  <p className="mt-1 text-sm font-medium">
                    Form follows function
                  </p>
                </div>
                <span className="flex h-10 w-10 items-center justify-center border border-white/60">
                  <ArrowUpRight aria-hidden="true" size={17} />
                </span>
              </div>
            </div>
          </div>
        </section>

        <AboutSection />
        <ProjectsSection />
        <JobSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
