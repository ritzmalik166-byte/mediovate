"use client";

import { useState } from "react";
import Image from "next/image";

const ASSETS = "/assets/it-solutions/portfolio";

type Category = "web" | "mobile" | "custom";
type Filter = "all" | Category;

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All projects" },
  { id: "web", label: "Web development" },
  { id: "mobile", label: "Mobile apps" },
  { id: "custom", label: "Custom software" },
];

type Project = {
  id: string;
  category: Category;
  tag: string;
  image: string;
  title: string;
  description: string;
  results: { value: string; label: string }[];
  tech: string[];
};

const RESULTS = [
  { value: "[40%]", label: "[faster order processing]" },
  { value: "[50k+]", label: "[app downloads]" },
];
const TECH = ["[React]", "[Node.js]", "[AWS]"];
const DESCRIPTION =
  "We built a [type of product] for a [industry] company that needed to [business problem].";

const PROJECTS: Project[] = [
  {
    id: "project-1",
    category: "web",
    tag: "[Industry] · Web app",
    image: `${ASSETS}/project-web-app.png`,
    title: "[Project or client name]",
    description: DESCRIPTION,
    results: RESULTS,
    tech: TECH,
  },
  {
    id: "project-2",
    category: "mobile",
    tag: "[Industry] · Mobile app",
    image: `${ASSETS}/project-mobile-app.png`,
    title: "[Project or client name]",
    description: DESCRIPTION,
    results: RESULTS,
    tech: TECH,
  },
  {
    id: "project-3",
    category: "custom",
    tag: "[Industry] · Custom software",
    image: `${ASSETS}/project-custom-software.png`,
    title: "[Project or client name]",
    description: DESCRIPTION,
    results: RESULTS,
    tech: TECH,
  },
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-[10px]">
      <span className="relative block size-3 shrink-0" aria-hidden>
        <Image
          src={`${ASSETS}/eyebrow-star.svg`}
          alt=""
          width={11.4127}
          height={10.8541}
          className="absolute left-[0.29px] top-0 h-[10.8541px] w-[11.4127px] max-w-none"
        />
      </span>
      <p className="font-inter text-[13px] font-semibold uppercase leading-[1.5] tracking-[1.56px] text-[#8e6339]">
        {children}
      </p>
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <li className="flex min-w-0 flex-col overflow-hidden rounded-[24px] border border-[#e9e0d5] bg-white">
      <div className="relative flex h-[220px] w-full shrink-0 flex-col items-start overflow-hidden p-5 sm:h-[250px]">
        <Image
          src={project.image}
          alt=""
          aria-hidden
          fill
          sizes="(min-width: 1280px) 384px, (min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="pointer-events-none object-cover"
        />
        <span className="relative rounded-full bg-white px-3 py-[6px] font-inter text-[12px] font-semibold leading-[1.5] text-[#1c1714]">
          {project.tag}
        </span>
      </div>

      <div className="flex w-full flex-1 flex-col items-start gap-4 p-6 sm:p-7">
        <h3 className="font-jakarta text-[22px] font-bold leading-[1.5] tracking-[-0.33px] text-[#1c1714]">
          {project.title}
        </h3>
        <p className="w-full max-w-[330px] font-inter text-[15px] font-normal leading-[1.58] text-[#5e544c]">
          {project.description}
        </p>

        <ul className="flex w-full items-start gap-[10px]">
          {project.results.map((result) => (
            <li
              key={result.value}
              className="flex min-w-0 flex-1 flex-col items-start gap-[2px] rounded-[14px] bg-[#f3e9dd] px-[14px] py-3 leading-[1.5]"
            >
              <span className="font-jakarta text-[22px] font-bold tracking-[-0.22px] text-[#8e6339]">
                {result.value}
              </span>
              <span className="w-full max-w-[120px] font-inter text-[12px] font-normal text-[#5e544c]">
                {result.label}
              </span>
            </li>
          ))}
        </ul>

        <ul className="flex flex-wrap items-start gap-[6px]">
          {project.tech.map((chip) => (
            <li
              key={chip}
              className="rounded-full border border-[#e9e0d5] px-[10px] py-[5px] font-inter text-[12px] font-medium leading-[1.5] text-[#5e544c]"
            >
              {chip}
            </li>
          ))}
        </ul>

        <div className="mt-auto h-px w-full shrink-0 bg-[#e9e0d5]" aria-hidden />

        <a
          href="#contact"
          className="-my-[11px] flex min-h-[44px] items-center gap-2 rounded-[6px] font-jakarta text-[15px] font-semibold leading-[1.5] text-[#8e6339] transition-colors hover:text-[#1c1714] focus-visible:text-[#1c1714] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8e6339]"
        >
          <span>View case study</span>
          <span aria-hidden>→</span>
        </a>
      </div>
    </li>
  );
}

export default function PortfolioSection() {
  const [filter, setFilter] = useState<Filter>("all");

  const visibleProjects =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  return (
    <section id="portfolio" className="relative w-full overflow-hidden bg-[#faf6f0]">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-[120px]">
        <div className="flex flex-col gap-10 py-16 md:gap-12 md:py-20 xl:gap-16 xl:py-[120px]">
          {/* Header row */}
          <div className="flex flex-col gap-8 xl:flex-row xl:items-end xl:justify-between">
            <div className="flex w-full max-w-[600px] flex-col items-start gap-5">
              <Eyebrow>Portfolio</Eyebrow>
              <h2 className="font-jakarta text-[34px] font-bold leading-[1.08] tracking-[-0.85px] text-[#1c1714] md:text-[44px] md:tracking-[-1.1px] xl:text-[52px] xl:tracking-[-1.3px]">
                Work{" "}
                <span className="font-instrument text-[40px] font-normal italic leading-[1.08] text-[#8e6339] md:text-[52px] xl:text-[62px]">
                  we&apos;re proud
                </span>{" "}
                to show
              </h2>
              <p className="w-full max-w-[520px] font-inter text-[16px] font-normal leading-[1.6] text-[#5e544c] xl:text-[17px]">
                A selection of websites, mobile apps and business software we
                have designed and built for clients across industries.
              </p>
            </div>

            {/* Filter tabs */}
            <div className="max-w-full self-start overflow-x-auto rounded-full border border-[#e9e0d5] bg-white [scrollbar-width:none] xl:shrink-0 xl:self-auto [&::-webkit-scrollbar]:hidden">
              <div
                role="group"
                aria-label="Filter projects by category"
                className="flex w-max items-start gap-[6px] p-[6px]"
              >
                {FILTERS.map((tab) => {
                  const active = tab.id === filter;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      aria-pressed={active}
                      aria-controls="portfolio-projects"
                      onClick={() => setFilter(tab.id)}
                      className={`flex min-h-[44px] shrink-0 cursor-pointer items-center whitespace-nowrap rounded-full px-[18px] py-[11px] font-inter text-[14px] font-medium leading-[1.5] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8e6339] ${
                        active
                          ? "bg-[#15110d] text-white"
                          : "text-[#5e544c] hover:bg-[#f3e9dd] hover:text-[#1c1714]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Project cards */}
          <div id="portfolio-projects" aria-live="polite">
            {visibleProjects.length > 0 ? (
              <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {visibleProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </ul>
            ) : (
              <p className="font-inter text-[15px] font-normal leading-[1.58] text-[#5e544c]">
                No projects to show in this category yet.
              </p>
            )}
          </div>

          {/* Section CTA */}
          <div className="flex w-full items-start justify-center">
            <a
              href="#contact"
              className="inline-flex items-center gap-[10px] rounded-full border border-[#1c1714] px-7 py-[17px] font-jakarta text-[16px] font-semibold leading-[1.5] text-[#1c1714] transition-colors hover:bg-[#1c1714] hover:text-white focus-visible:bg-[#1c1714] focus-visible:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8e6339]"
            >
              <span>View full portfolio</span>
              <span aria-hidden>→</span>
            </a>
          </div>

          {/* Mid-page CTA banner */}
          <div className="relative flex w-full flex-col items-start gap-8 overflow-hidden rounded-[24px] bg-linear-to-r from-[#8e6339] to-[#c49a6c] px-6 py-10 sm:px-10 sm:py-12 lg:flex-row lg:items-center lg:gap-10 xl:rounded-[32px] xl:px-16 xl:py-14">
            <div
              className="pointer-events-none absolute right-[-87px] top-[-155px] flex size-[427px] items-center justify-center"
              aria-hidden
            >
              <div className="flex-none -rotate-12">
                <div className="relative size-[360px]">
                  <Image
                    src={`${ASSETS}/star-motif-large.svg`}
                    alt=""
                    width={299.898}
                    height={286.635}
                    className="absolute left-[30.06px] top-[23.11px] h-[286.635px] w-[299.898px] max-w-none"
                  />
                </div>
              </div>
            </div>
            <div
              className="pointer-events-none absolute bottom-[-40px] right-[24px] size-[120px] lg:right-[340px]"
              aria-hidden
            >
              <Image
                src={`${ASSETS}/star-motif-small.svg`}
                alt=""
                width={99.9659}
                height={95.545}
                className="absolute left-[10.02px] top-[7.7px] h-[95.545px] w-[99.9659px] max-w-none"
              />
            </div>

            <div className="relative flex min-w-0 flex-1 flex-col items-start gap-3">
              <h3 className="font-jakarta text-[30px] font-bold leading-[1.12] tracking-[-0.75px] text-white md:text-[36px] md:tracking-[-0.9px] xl:text-[44px] xl:tracking-[-1.1px]">
                Have a project in mind?
              </h3>
              <p className="w-full max-w-[560px] font-inter text-[16px] font-normal leading-[1.58] text-[#fbf4ec] xl:text-[18px]">
                Tell us what you want to build, and we&apos;ll come back with a
                suggested approach, a timeline and a cost estimate.
              </p>
            </div>
            <a
              href="#contact"
              className="relative inline-flex shrink-0 items-center gap-[10px] rounded-full bg-[#15110d] px-6 py-[17px] font-jakarta text-[16px] font-semibold leading-[1.5] text-white transition-colors hover:bg-[#3a2c20] focus-visible:bg-[#3a2c20] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-7"
            >
              <span>Get a free project estimate</span>
              <span aria-hidden>→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
