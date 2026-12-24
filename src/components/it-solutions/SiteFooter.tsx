import { imgLabel } from "@/lib/imgLabel";
import { SERVICES_BASE } from "@/data/itServices";
import { footer, services } from "@/data/itLanding";
import Image from "next/image";
import Link from "next/link";
import NewsletterForm from "./NewsletterForm";

const ASSETS = "/assets/it-solutions/footer";

type FooterLink = { label: string; href: string };

const SOCIAL_LINKS = [
  { label: "LinkedIn", icon: "linkedin.svg", href: "#" },
  { label: "Instagram", icon: "instagram.svg", href: "#" },
  { label: "Facebook", icon: "facebook.svg", href: "#" },
  { label: "X (Twitter)", icon: "twitter-x.svg", href: "#" },
  { label: "Reviews", icon: "star.svg", href: "#" },
];

const CONTACT_ITEMS: FooterLink[] = [
  { label: "info@mediovate.in", href: "mailto:info@mediovate.in" },
  { label: "+91 8920024793", href: "tel:+918920024793" },
];

const COLUMNS: { title: string; links: FooterLink[] }[] = [
  {
    title: "Our Services",
    links: services.items.map((category) => ({
      label: category.short,
      href: SERVICES_BASE + "/" + category.slug,
    })),
  },
  {
    title: "Solutions",
    links: [
      "Startup IT Solutions",
      "Enterprise IT Solutions",
      "Digital Transformation",
      "Business Process Automation",
      "Custom Software Solutions",
      "SaaS Solutions",
    ].map((label) => ({ label, href: "/#solutions" })),
  },
  {
    title: "Industries",
    links: [
      "Healthcare",
      "Education",
      "Real Estate",
      "E-commerce and Retail",
      "Finance and Banking",
      "Travel and Hospitality",
      "Manufacturing",
    ].map((label) => ({ label, href: "/#industries" })),
  },
  {
    title: "Quick Links",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/#about-mediovate" },
      { label: "Our Services", href: "/#services" },
      { label: "Our Portfolio", href: "/#portfolio" },
      { label: "Contact Us", href: "#contact" },
    ],
  },
  { title: "Contact Information", links: CONTACT_ITEMS },
];

const LEGAL_LINKS: FooterLink[] = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
  { label: "Sitemap", href: "#" },
];

const columnItemClassName =
  "block max-w-[200px] py-[11.5px] font-inter text-[14px] font-normal leading-[1.5] text-[#c9bdb1] md:py-0";

export default function SiteFooter() {
  return (
    <footer className="bg-[#0e0b09]">
      <div className="its-container">
        <div className="flex flex-col items-start gap-10 pb-8 pt-14 md:gap-12 xl:gap-[56px] xl:pb-[40px] xl:pt-[80px]">
          {/* Top */}
          <div className="flex w-full flex-col items-start gap-10 lg:flex-row lg:justify-between">
            <div className="flex w-full max-w-[420px] flex-col items-start gap-[22px]">
              <Image
                src={`${ASSETS}/mediovate-logo.svg`}
                alt="Mediovate"
                title="Mediovate"
                width={180}
                height={30}
                className="block h-[29.83px] w-[180px] max-w-none"
              />
              <p className="w-full max-w-[400px] font-inter text-[15px] font-normal leading-[1.65] text-[#a8998b]">
                {footer}
              </p>
              <ul className="flex flex-wrap items-start gap-[10px]">
                {SOCIAL_LINKS.map((social) => (
                  <li key={social.label}>
                    <Link
                      href={social.href}
                      title={social.label}
                      aria-label={social.label}
                      className="flex size-[44px] items-center justify-center rounded-[999px] border border-[#ffffff24] transition-colors hover:border-[#c49a6c] hover:bg-[#ffffff14] focus-visible:border-[#c49a6c] focus-visible:bg-[#ffffff14] focus-visible:outline-none md:size-[40px]"
                    >
                      <Image
                        src={`${ASSETS}/${social.icon}`}
                        alt={imgLabel(`${ASSETS}/${social.icon}`)} title={imgLabel(`${ASSETS}/${social.icon}`)}
                        aria-hidden
                        width={18}
                        height={18}
                        className="block size-[18px]"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex w-full flex-col items-start gap-[14px] rounded-[22px] border border-[#ffffff1a] bg-[#ffffff0a] p-5 sm:p-[28px] lg:w-[460px] lg:shrink-0">
              <h2 className="w-full max-w-[400px] font-jakarta text-[18px] font-bold leading-[1.4] tracking-[-0.09px] text-white">
                Get practical tech insights in your inbox once a month.
              </h2>
              <NewsletterForm />
            </div>
          </div>

          <div className="h-px w-full bg-[#ffffff14]" />

          {/* Columns */}
          <nav
            aria-label="Footer"
            className="grid w-full grid-cols-2 items-start gap-x-6 gap-y-8 md:grid-cols-3 md:gap-x-[32px] md:gap-y-10 lg:grid-cols-5"
          >
            {COLUMNS.map((column) => (
              <div
                key={column.title} id={column.title === "Contact Information" ? "contact-information" : undefined}
                className="flex min-w-0 flex-col items-start"
              >
                <h3 className="mb-[2.5px] font-inter text-[13px] font-semibold uppercase leading-[1.5] tracking-[1.3px] text-[#d9b88e] md:mb-[14px]">
                  {column.title}
                </h3>
                <ul className="flex w-full flex-col items-start md:gap-[14px]">
                  {column.links.map((link) => (
                    <li key={link.label} className="w-full">
                      {link.href ? (
                        <Link title={link.label}
                          href={link.href}
                          className={`${columnItemClassName} break-words transition-colors hover:text-[#d9b88e] focus-visible:text-[#d9b88e] focus-visible:outline-none`}
                        >
                          {link.label}
                        </Link>
                      ) : (
                        <span className={`${columnItemClassName} break-words`}>
                          {link.label}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          {/* Bottom bar */}
          <div className="flex w-full flex-col items-start gap-2 border-t border-[#ffffff14] pt-[24px] font-inter text-[13px] font-normal leading-[1.5] text-[#a8998b] sm:flex-row sm:items-center sm:justify-between sm:gap-6">
            <p>© 2026 Mediovate. All rights reserved.</p>
            <ul className="flex flex-wrap items-start gap-x-[24px]">
              {LEGAL_LINKS.map((link) => (
                <li key={link.label}>
                  <Link title={link.label}
                    href={link.href}
                    className="flex min-h-[44px] items-center transition-colors hover:text-[#d9b88e] focus-visible:text-[#d9b88e] focus-visible:outline-none sm:min-h-0"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
