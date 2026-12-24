"use client";

import { imgLabel } from "@/lib/imgLabel";
import { useState, type FormEvent } from "react";
import { CONTACT_DATA } from "@/data/v2/homepage";
import Reveal from "./Reveal";
import { FigmaIconBox, SectionEyebrow } from "./shared";

export default function ContactCtaSection() {
  const { callOption, form } = CONTACT_DATA;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>(
    form.defaultSelectedServices,
  );
  const [budget, setBudget] = useState(form.budgetOptions[0]);
  const [details, setDetails] = useState("");
  const [nda, setNda] = useState(false);
  const [status, setStatus] = useState<"idle" | "error" | "submitted">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service],
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setStatus("error");
      setErrorMsg(form.validationErrorMessage);
      return;
    }
    setStatus("submitted");
    setErrorMsg("");
  };

  return (
    <section
      id="contact"
      className="relative w-full overflow-hidden bg-[#050b1a] py-[72px] lg:py-[120px]"
    >
      {/* Background Glow & Decorative Star */}
      <img
        src={CONTACT_DATA.glowMotif}
        alt={imgLabel(CONTACT_DATA.glowMotif)} title={imgLabel(CONTACT_DATA.glowMotif)}
        aria-hidden="true"
        className="pointer-events-none absolute left-[-350px] top-[-250px] size-[1000px] max-w-none"
      />
      <img
        src={CONTACT_DATA.starMotif}
        alt={imgLabel(CONTACT_DATA.starMotif)} title={imgLabel(CONTACT_DATA.starMotif)}
        aria-hidden="true"
        className="pointer-events-none absolute left-[1060px] top-[560px] size-[520px] max-w-none"
      />

      <div className="mv-container relative z-10 flex flex-col items-start gap-[48px] lg:flex-row lg:gap-[44px] xl:gap-[72px]">
        {/* Left Column */}
        <Reveal className="w-full lg:w-[44%] lg:shrink-0 xl:w-[500px]">
          <div className="flex flex-col items-start gap-[28px]">
            <SectionEyebrow label={CONTACT_DATA.eyebrow} dark />

            <h2 className="font-display text-[38px] font-bold leading-[1.06] tracking-[-0.025em] text-white sm:text-[46px] lg:text-[54px] lg:tracking-[-1.35px]">
              <span>{CONTACT_DATA.headingPrefix}</span>
              <span className="text-[#5c9bff]">
                {CONTACT_DATA.headingAccent}
              </span>
            </h2>

            <p className="max-w-[480px] font-sans text-[16px] font-normal leading-[1.6] text-[#9aa6bd] sm:text-[18px]">
              {CONTACT_DATA.description}
            </p>

            {/* Points */}
            <div className="flex flex-col gap-[14px]">
              {CONTACT_DATA.points.map((point) => (
                <div key={point} className="flex items-center gap-[12px]">
                  <span className="flex shrink-0 items-center justify-center rounded-[999px] bg-[#1a69fd] p-[5px]">
                    <img
                      src={CONTACT_DATA.checkIcon}
                      alt={imgLabel(CONTACT_DATA.checkIcon)} title={imgLabel(CONTACT_DATA.checkIcon)}
                      width={14}
                      height={14}
                      className="size-[14px] object-contain"
                    />
                  </span>
                  <p className="font-sans text-[16px] font-medium leading-[1.5] text-white">
                    {point}
                  </p>
                </div>
              ))}
            </div>

            <div className="h-px w-full bg-[#ffffff1a]" />

            {/* Direct Contact */}
            <div className="flex flex-col gap-[16px]">
              {CONTACT_DATA.directContact.map((item) => (
                <div key={item.label} className="flex items-center gap-[14px]">
                  <div className="shrink-0 rounded-[12px] border border-[#ffffff1a] bg-[#ffffff0f] p-[11px]">
                    <FigmaIconBox
                      src={item.icon}
                      boxSizeClass="size-[18px]"
                      insetClass={item.inset}
                    />
                  </div>
                  <div className="flex flex-col gap-px leading-[1.5]">
                    <span className="font-sans text-[12px] font-normal text-[#9aa6bd]">
                      {item.label}
                    </span>
                    <span className="font-sans text-[15px] font-semibold text-white">
                      {item.value}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Prefer to Talk Card */}
            <div className="flex w-full flex-col items-start justify-between gap-4 rounded-[18px] border border-[#ffffff1f] bg-[#ffffff0d] px-[20px] py-[18px] sm:flex-row sm:items-center">
              <div className="flex items-center gap-[16px]">
                <div className="shrink-0 rounded-[12px] bg-[#1a69fd] p-[11px]">
                  <FigmaIconBox
                    src={callOption.icon}
                    boxSizeClass="size-[20px]"
                    insetClass="inset-[8.33%_8.33%_8.33%_12.5%]"
                  />
                </div>
                <div className="flex flex-col gap-[2px] leading-[1.5]">
                  <p className="font-display text-[16px] font-bold text-white">
                    {callOption.title}
                  </p>
                  <p className="font-sans text-[13px] font-normal text-[#9aa6bd]">
                    {callOption.subtitle}
                  </p>
                </div>
              </div>

              <a
                href={callOption.ctaHref}
                className="mv-btn shrink-0 rounded-[999px] border border-[#ffffff59] px-[20px] py-[12px] font-display text-[14px] font-semibold leading-[1.5] text-white whitespace-nowrap hover:border-white hover:bg-white/10"
              >
                {callOption.ctaLabel}
              </a>
            </div>
          </div>
        </Reveal>

        {/* Right Enquiry Form */}
        <Reveal delayMs={100} className="w-full flex-1">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-[20px] rounded-[28px] bg-white p-[24px] shadow-[0_40px_40px_rgba(10,26,64,0.35)] sm:p-[32px] lg:p-[40px]"
          >
            <h3 className="font-display text-[24px] font-bold leading-[1.4] tracking-[-0.39px] text-[#0b1220] sm:text-[26px]">
              {form.heading}
            </h3>

            {/* Row 1 */}
            <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2">
              <label className="flex flex-col gap-[8px]">
                <span className="font-sans text-[13px] font-semibold leading-[1.5] text-[#0b1220]">
                  {form.fullNameLabel}
                </span>
                <input
                  id="enquiry-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={form.fullNamePlaceholder}
                  className="w-full rounded-[12px] border border-[#e3e8f2] bg-[#f5f8fd] px-[16px] py-[14px] font-sans text-[14px] leading-[1.5] text-[#0b1220] outline-none transition-colors placeholder:text-[#8a94a8] focus:border-[#1a69fd] focus:bg-white"
                />
              </label>

              <label className="flex flex-col gap-[8px]">
                <span className="font-sans text-[13px] font-semibold leading-[1.5] text-[#0b1220]">
                  {form.workEmailLabel}
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={form.workEmailPlaceholder}
                  className="w-full rounded-[12px] border border-[#e3e8f2] bg-[#f5f8fd] px-[16px] py-[14px] font-sans text-[14px] leading-[1.5] text-[#0b1220] outline-none transition-colors placeholder:text-[#8a94a8] focus:border-[#1a69fd] focus:bg-white"
                />
              </label>
            </div>

            {/* Row 2 */}
            <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2">
              <label className="flex flex-col gap-[8px]">
                <span className="font-sans text-[13px] font-semibold leading-[1.5] text-[#0b1220]">
                  {form.phoneLabel}
                </span>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={form.phonePlaceholder}
                  className="w-full rounded-[12px] border border-[#e3e8f2] bg-[#f5f8fd] px-[16px] py-[14px] font-sans text-[14px] leading-[1.5] text-[#0b1220] outline-none transition-colors placeholder:text-[#8a94a8] focus:border-[#1a69fd] focus:bg-white"
                />
              </label>

              <label className="flex flex-col gap-[8px]">
                <span className="font-sans text-[13px] font-semibold leading-[1.5] text-[#0b1220]">
                  {form.companyLabel}
                </span>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder={form.companyPlaceholder}
                  className="w-full rounded-[12px] border border-[#e3e8f2] bg-[#f5f8fd] px-[16px] py-[14px] font-sans text-[14px] leading-[1.5] text-[#0b1220] outline-none transition-colors placeholder:text-[#8a94a8] focus:border-[#1a69fd] focus:bg-white"
                />
              </label>
            </div>

            {/* Service Chips */}
            <div className="flex flex-col gap-[10px]">
              <span className="font-sans text-[13px] font-semibold leading-[1.5] text-[#0b1220]">
                {form.helpWithLabel}
              </span>
              <div className="flex flex-wrap gap-[8px]">
                {form.helpOptions.map((option) => {
                  const active = selectedServices.includes(option);
                  return (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleService(option)}
                      className={`rounded-[999px] border px-[14px] py-[9px] font-sans text-[13px] font-medium leading-[1.5] whitespace-nowrap transition-colors duration-200 ${
                        active
                          ? "border-[#050b1a] bg-[#050b1a] text-white"
                          : "border-[#e3e8f2] bg-white text-[#4a5568] hover:border-[#1a69fd] hover:text-[#0b1220]"
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Estimated Budget */}
            <label className="flex flex-col gap-[8px]">
              <span className="font-sans text-[13px] font-semibold leading-[1.5] text-[#0b1220]">
                {form.budgetLabel}
              </span>
              <div className="relative">
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className={`w-full appearance-none rounded-[12px] border border-[#e3e8f2] bg-[#f5f8fd] px-[16px] py-[14px] pr-10 font-sans text-[14px] leading-[1.5] outline-none transition-colors focus:border-[#1a69fd] focus:bg-white ${
                    budget === form.budgetOptions[0]
                      ? "text-[#8a94a8]"
                      : "text-[#0b1220]"
                  }`}
                >
                  {form.budgetOptions.map((opt) => (
                    <option key={opt} value={opt} className="text-[#0b1220]">
                      {opt}
                    </option>
                  ))}
                </select>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-[16px] top-1/2 -translate-y-1/2 font-sans text-[14px] text-[#6b7689]"
                >
                  ⌄
                </span>
              </div>
            </label>

            {/* Project Details */}
            <label className="flex flex-col gap-[8px]">
              <span className="font-sans text-[13px] font-semibold leading-[1.5] text-[#0b1220]">
                {form.detailsLabel}
              </span>
              <textarea
                rows={4}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder={form.detailsPlaceholder}
                className="h-[120px] w-full resize-none rounded-[12px] border border-[#e3e8f2] bg-[#f5f8fd] px-[16px] py-[14px] font-sans text-[14px] leading-[1.5] text-[#0b1220] outline-none transition-colors placeholder:text-[#8a94a8] focus:border-[#1a69fd] focus:bg-white"
              />
            </label>

            {/* NDA Checkbox */}
            <label className="flex cursor-pointer items-center gap-[12px]">
              <input
                type="checkbox"
                checked={nda}
                onChange={(e) => setNda(e.target.checked)}
                className="size-[20px] shrink-0 cursor-pointer rounded-[6px] border-[1.5px] border-[#b5bfd0] accent-[#1a69fd]"
              />
              <span className="font-sans text-[14px] font-normal leading-[1.5] text-[#4a5568]">
                {form.ndaLabel}
              </span>
            </label>

            {status === "error" && (
              <p className="rounded-[10px] bg-red-50 px-3.5 py-2.5 text-[13px] font-medium text-red-700">
                {errorMsg}
              </p>
            )}

            {status === "submitted" && (
              <p className="rounded-[10px] bg-[#e8f0ff] px-3.5 py-2.5 text-[13px] font-medium text-[#1556d6]">
                {form.successMessage}
              </p>
            )}

            <button
              type="submit"
              className="mv-btn group flex w-full items-center justify-center gap-[10px] rounded-[999px] bg-[#1a69fd] px-[28px] py-[17px] font-display text-[16px] font-semibold leading-[1.5] text-white hover:bg-[#1556d6]"
            >
              <span>{form.submitLabel}</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </button>

            <p className="font-sans text-[13px] font-normal leading-[1.5] text-[#6b7689]">
              {form.privacyPrefix}
              <a
                href={form.privacyLinkHref}
                className="font-semibold text-[#1556d6] hover:underline"
              >
                {form.privacyLinkLabel}
              </a>
              .
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
