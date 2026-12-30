"use client";

import { imgLabel } from "@/lib/imgLabel";
import { faq as landingFaq } from "@/data/itLanding";
import AccentTitle from "./AccentTitle";
import Image from "next/image";
import { useState } from "react";

const ASSETS = "/assets/it-solutions/faq";

export type Faq = { question: string; answer: string };

/* The first answer is verbatim from the design. The remaining answers are
   draft copy and should be reviewed by the site owner before launch. */
const FAQS: Faq[] = [
  {
    question: "What services does Mediovate offer?",
    answer:
      "We build websites, web applications, iOS and Android apps, e-commerce stores and custom enterprise software such as CRM, ERP and SaaS products. We also develop AI chatbots, AI voice agents and cloud solutions on AWS.",
  },
  {
    question: "How much does custom software development cost?",
    answer:
      "The cost depends on the features you need, the platforms involved and the engagement model you choose. Once we understand your requirements, we share a detailed estimate so you know what to expect before any work begins.",
  },
  {
    question: "How long does it take to build a website or an app?",
    answer:
      "Timelines vary with scope and complexity. As a general guide, a straightforward website typically takes a few weeks, while a custom web or mobile application usually takes a few months. We confirm a delivery schedule with you once the requirements are clear.",
  },
  {
    question: "Do you work with startups or only large companies?",
    answer:
      "We work with businesses of all sizes, from early-stage startups to established companies. The engagement model and team size are matched to your stage, budget and goals.",
  },
  {
    question: "Will I own the source code?",
    answer:
      "Ownership of the source code and other deliverables is set out in your project agreement. We are happy to walk you through these terms before the project starts so there are no surprises.",
  },
  {
    question: "Do you sign an NDA?",
    answer:
      "Yes, we are happy to sign a non-disclosure agreement before you share the details of your project. Just let us know when you get in touch.",
  },
  {
    question: "Can I hire dedicated developers?",
    answer:
      "Yes. You can work with a dedicated development team that focuses only on your product, or add individual developers to your in-house team by the hour or month when you need a specific skill.",
  },
  {
    question: "Do you provide support after launch?",
    answer:
      "Yes, we can continue to support and maintain your product after it goes live. The scope of post-launch support is agreed with you based on what your product needs.",
  },
  {
    question: "Which technologies do you use?",
    answer:
      "We choose the technology stack that suits each project rather than applying one stack to everything. Our work covers web, mobile, e-commerce, AI and cloud solutions on AWS, and we recommend specific tools once we understand your requirements.",
  },
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-[10px]">
      <span className="relative block size-3 shrink-0" aria-hidden>
        <Image
          src={`${ASSETS}/eyebrow-star.svg`}
          alt={imgLabel(`${ASSETS}/eyebrow-star.svg`)} title={imgLabel(`${ASSETS}/eyebrow-star.svg`)}
          width={11.4127}
          height={10.8541}
          className="absolute left-[0.29px] top-0 max-w-none"
        />
      </span>
      <p className="font-inter text-[13px] font-semibold uppercase leading-[1.5] tracking-[1.56px] text-[#8e6339]">
        {children}
      </p>
    </div>
  );
}

function FaqItem({
  faq,
  index,
  open,
  onToggle,
}: {
  faq: Faq;
  index: number;
  open: boolean;
  onToggle: () => void;
}) {
  const buttonId = `faq-question-${index}`;
  const panelId = `faq-answer-${index}`;

  return (
    <li
      className={`rounded-[18px] border transition-colors duration-300 ${
        open
          ? "border-[#e6d3bd] bg-[#faf6f0]"
          : "border-[#e9e0d5] bg-white hover:border-[#e6d3bd]"
      }`}
    >
      <h3>
        <button
          type="button"
          id={buttonId}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-4 rounded-[18px] px-5 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8e6339] sm:px-7 sm:py-6"
        >
          <span className="font-jakarta text-[16px] font-bold leading-[1.5] tracking-[-0.09px] text-[#1c1714] sm:text-[18px]">
            {faq.question}
          </span>
          <span
            className={`relative flex size-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
              open
                ? "border-[#8e6339] bg-[#8e6339]"
                : "border-[#e9e0d5] bg-transparent"
            }`}
            aria-hidden
          >
            <Image
              src={`${ASSETS}/icon-plus.svg`}
              alt={imgLabel(`${ASSETS}/icon-plus.svg`)} title={imgLabel(`${ASSETS}/icon-plus.svg`)}
              width={16}
              height={16}
              className={`absolute transition-opacity duration-300 ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <Image
              src={`${ASSETS}/icon-minus.svg`}
              alt={imgLabel(`${ASSETS}/icon-minus.svg`)} title={imgLabel(`${ASSETS}/icon-minus.svg`)}
              width={16}
              height={16}
              className={`absolute transition-opacity duration-300 ${
                open ? "opacity-100" : "opacity-0"
              }`}
            />
          </span>
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        inert={!open}
        className={`grid transition-[grid-template-rows,margin-top] duration-300 ease-out motion-reduce:transition-none ${
          open ? "-mt-[10px] grid-rows-[1fr]" : "mt-0 grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <p className="max-w-[676px] px-5 pb-5 font-inter text-[15px] leading-[1.65] text-[#5e544c] sm:px-7 sm:pb-6">
            {faq.answer}
          </p>
        </div>
      </div>
    </li>
  );
}

export default function FaqSection({ faqs = FAQS, landing = false, heading }: { faqs?: Faq[]; landing?: boolean; heading?: { title: string; accent: string } }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white">
      <div className="its-container">
        <div className="flex flex-col gap-10 py-16 md:py-20 lg:flex-row lg:items-start lg:gap-12 xl:gap-20 xl:py-[120px]">
          <div className="flex flex-col items-start gap-6 lg:sticky lg:top-28 lg:w-[340px] lg:shrink-0 xl:w-[400px]">
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="font-jakarta text-[34px] font-bold leading-[1.08] tracking-[-1.3px] text-[#1c1714] md:text-[44px] xl:text-[52px]">
              {heading ? <AccentTitle title={heading.title} accent={heading.accent} className="font-instrument text-[1.18em] font-normal italic text-[#8e6339]" /> : landing ? <AccentTitle title={landingFaq.title} accent="Software Development" className="font-instrument text-[1.18em] font-normal italic text-[#8e6339]" /> : <>Frequently asked{" "}
              <span className="font-instrument text-[40px] font-normal italic text-[#8e6339] md:text-[52px] xl:text-[62px]">
                questions
              </span>
            </>}
            </h2>
            <p className="max-w-[380px] font-inter text-[16px] leading-[1.6] text-[#5e544c] xl:text-[17px]">
              Can&apos;t find the answer you need? Our team is happy to help.
            </p>
            <a title="Ask us a question"
              href="#contact"
              className="inline-flex min-h-11 items-center gap-[10px] rounded-full bg-[#8e6339] px-7 py-[17px] font-jakarta text-[16px] font-semibold leading-[1.5] text-white transition-colors hover:bg-[#15110d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8e6339]"
            >
              <span>Ask us a question</span>
              <span aria-hidden>→</span>
            </a>
          </div>

          <ul className="flex min-w-0 flex-1 flex-col gap-3">
            {faqs.map((faq, index) => (
              <FaqItem
                key={faq.question}
                faq={faq}
                index={index}
                open={openIndex === index}
                onToggle={() =>
                  setOpenIndex((current) => (current === index ? null : index))
                }
              />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
