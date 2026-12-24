"use client";

import { imgLabel } from "@/lib/imgLabel";
import { useState, type FormEvent } from "react";
import { FOOTER_DATA } from "@/data/v2/homepage";

export default function FooterSection() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer
      id="footer"
      className="w-full bg-[#03070f] pb-[40px] pt-[64px] lg:pt-[80px]"
    >
      <div className="mv-container flex flex-col gap-[48px] lg:gap-[56px]">
        {/* Top Row: Brand & Newsletter */}
        <div className="flex flex-col items-start justify-between gap-[36px] lg:flex-row">
          {/* Brand */}
          <div className="flex max-w-[420px] flex-col items-start gap-[22px]">
            <a
              href="#hero"
              aria-label={`${FOOTER_DATA.logo.alt} Home`}
              className="relative block h-[29.826px] w-[180px]"
            >
              <img
                src={FOOTER_DATA.logo.src}
                alt={FOOTER_DATA.logo.alt} title={FOOTER_DATA.logo.alt}
                width={180}
                height={30}
                className="block size-full object-contain"
              />
            </a>

            <p className="max-w-[400px] font-sans text-[15px] font-normal leading-[1.65] text-[#9aa6bd]">
              {FOOTER_DATA.description}
            </p>

            <div className="flex items-center gap-[10px]">
              {FOOTER_DATA.socialLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  aria-label={item.name}
                  className="mv-btn flex size-[40px] items-center justify-center rounded-[999px] border border-[#ffffff24] p-[10px] hover:border-[#5c9bff] hover:bg-[#1a69fd]/15"
                >
                  <img
                    src={item.icon}
                    alt={imgLabel(item.icon)} title={imgLabel(item.icon)}
                    width={18}
                    height={18}
                    className="size-[18px] object-contain"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div className="flex w-full flex-col gap-[14px] rounded-[22px] border border-[#ffffff1a] bg-[#ffffff0a] p-[24px] sm:p-[28px] lg:w-[460px] lg:shrink-0">
            <p className="max-w-[400px] font-display text-[18px] font-bold leading-[1.4] tracking-[-0.09px] text-white">
              {FOOTER_DATA.newsletter.heading}
            </p>

            <form
              onSubmit={handleSubscribe}
              className="flex w-full items-center gap-[8px] rounded-[999px] border border-[#ffffff1f] bg-[#ffffff0f] p-[6px]"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                placeholder={FOOTER_DATA.newsletter.placeholder}
                aria-label="Email address for monthly tech insights"
                className="min-w-0 flex-1 bg-transparent px-[14px] font-sans text-[14px] font-normal leading-[1.5] text-white outline-none placeholder:text-[#64708a]"
              />
              <button
                type="submit"
                className="mv-btn shrink-0 rounded-[999px] bg-[#1a69fd] px-[20px] py-[12px] font-display text-[14px] font-semibold leading-[1.5] text-[#050b1a] whitespace-nowrap hover:bg-[#3d8bff]"
              >
                {subscribed
                  ? FOOTER_DATA.newsletter.submittedLabel
                  : FOOTER_DATA.newsletter.submitLabel}
              </button>
            </form>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px w-full bg-[#ffffff14]" />

        {/* 5 Columns */}
        <div className="grid grid-cols-2 gap-[32px] sm:grid-cols-3 lg:grid-cols-5">
          {FOOTER_DATA.columns.map((col) => (
            <div key={col.heading} className="flex flex-col gap-[14px]">
              <h4 className="font-sans text-[13px] font-semibold uppercase leading-[1.5] tracking-[1.3px] text-[#7fb0ff]">
                {col.heading}
              </h4>
              <ul className="flex flex-col gap-[14px]">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="font-sans text-[14px] font-normal leading-[1.5] text-[#b9c3d4] transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-[#ffffff14] pt-[24px] font-sans text-[13px] font-normal leading-[1.5] text-[#9aa6bd] sm:flex-row sm:items-center">
          <p>{FOOTER_DATA.copyright}</p>
          <div className="flex flex-wrap items-center gap-[24px]">
            {FOOTER_DATA.legalLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
