"use client";

import { imgLabel } from "@/lib/imgLabel";
import Image from "next/image";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from "react";
import { submitProjectEnquiryForm } from "@/lib/submitProjectEnquiryForm";

const ASSETS = "/assets/it-solutions/contact";

/*
 * Direct contact details. The design only carries bracketed placeholders, so
 * `href` is empty for now: fill in e.g. "mailto:hello@example.com" /
 * "tel:+911234567890" together with the real label and the row becomes a link.
 */
const CONTACT_EMAIL = { label: "[hello@mediovate domain]", href: "" };
const CONTACT_PHONE = { label: "[number]", href: "" };
const CONTACT_OFFICE = { label: "[address]", href: "" };

const POINTS = [
  "Free consultation with a senior developer",
  "NDA available before you share details",
  "Clear estimate with no obligation to proceed",
];

const HELP_OPTIONS = [
  "Mobile app development",
  "Web development",
  "E-commerce and CMS",
  "Custom software",
  "AI and emerging tech",
  "Influencer marketing",
  "I'm not sure yet",
];

// Not drawn in the design (placeholder only); ranges in INR.
const BUDGET_OPTIONS = [
  "Under ₹2 lakh",
  "₹2 lakh to ₹5 lakh",
  "₹5 lakh to ₹10 lakh",
  "₹10 lakh to ₹25 lakh",
  "₹25 lakh and above",
  "Not sure yet",
];

const BUDGET_PLACEHOLDER =
  "[Budget ranges in the currency Mediovate quotes in]";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function isValidPhone(value: string) {
  if (!/^\+?[\d\s().-]+$/.test(value)) return false;
  const digits = value.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

type FormState = {
  name: string;
  email: string;
  contact: string;
  company: string;
  services: string[];
  budget: string;
  message: string;
  ndaRequested: boolean;
};

type FieldErrors = Partial<
  Record<"name" | "email" | "contact" | "services" | "message", string>
>;

const initialFormState: FormState = {
  name: "",
  email: "",
  contact: "",
  company: "",
  services: [],
  budget: "",
  message: "",
  ndaRequested: false,
};

function validate(form: FormState): FieldErrors {
  const errors: FieldErrors = {};

  if (!form.name.trim()) errors.name = "Please enter your name";

  if (!form.email.trim()) errors.email = "Please enter your work email";
  else if (!EMAIL_PATTERN.test(form.email.trim()))
    errors.email = "Please enter a valid email address";

  if (!form.contact.trim()) errors.contact = "Please enter your phone number";
  else if (!isValidPhone(form.contact.trim()))
    errors.contact = "Please enter a valid phone number with country code";

  if (form.services.length === 0)
    errors.services = "Please choose at least one option";

  if (!form.message.trim())
    errors.message = "Please tell us a little about your project";

  return errors;
}

const labelClassName =
  "font-inter text-[13px] font-semibold leading-[1.5] text-[#1c1714]";

const inputBaseClassName =
  "w-full rounded-[12px] border bg-[#faf6f0] px-[16px] py-[14px] font-inter text-[16px] font-normal leading-[1.5] text-[#1c1714] outline-none transition-colors placeholder:text-[#9c9087] focus:border-[#8e6339] sm:text-[14px]";

function inputClassName(hasError: boolean) {
  return `${inputBaseClassName} ${
    hasError ? "border-[#b3261e]" : "border-[#e9e0d5] hover:border-[#bfb2a5]"
  }`;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;

  return (
    <p
      id={id}
      className="font-inter text-[13px] font-normal leading-[1.5] text-[#b3261e]"
    >
      {message}
    </p>
  );
}

function ContactRow({
  icon,
  title,
  label,
  href,
}: {
  icon: ReactNode;
  title: string;
  label: string;
  href: string;
}) {
  return (
    <li className="flex items-center gap-[14px]">
      <span className="flex shrink-0 items-start rounded-[12px] border border-[#ffffff1a] bg-[#ffffff0f] p-[11px]">
        {icon}
      </span>
      <span className="flex min-w-0 flex-col gap-px leading-[1.5]">
        <span className="font-inter text-[12px] font-normal text-[#a8998b]">
          {title}
        </span>
        {href ? (
          <a title={label}
            href={href}
            className="break-words font-inter text-[15px] font-semibold text-white transition-colors hover:text-[#d9b88e] focus-visible:text-[#d9b88e] focus-visible:outline-none"
          >
            {label}
          </a>
        ) : (
          <span className="break-words font-inter text-[15px] font-semibold text-white">
            {label}
          </span>
        )}
      </span>
    </li>
  );
}

function BudgetDropdown({
  placeholder = BUDGET_PLACEHOLDER,
  labelId,
  value,
  onChange,
}: {
  placeholder?: string;
  labelId: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const baseId = useId();
  const listboxId = `${baseId}-listbox`;
  const valueId = `${baseId}-value`;

  useEffect(() => {
    if (!isOpen) return;

    const onPointerDown = (event: MouseEvent | TouchEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
        setHighlightedIndex(-1);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        setHighlightedIndex(-1);
      }
    };

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  const open = (index?: number) => {
    const selectedIndex = BUDGET_OPTIONS.indexOf(value);
    setIsOpen(true);
    setHighlightedIndex(index ?? (selectedIndex >= 0 ? selectedIndex : 0));
  };

  const close = () => {
    setIsOpen(false);
    setHighlightedIndex(-1);
  };

  const selectOption = (option: string) => {
    onChange(option);
    close();
  };

  const onTriggerKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    const last = BUDGET_OPTIONS.length - 1;

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        if (!isOpen) open();
        else setHighlightedIndex((index) => (index < last ? index + 1 : 0));
        break;
      case "ArrowUp":
        event.preventDefault();
        if (!isOpen) open();
        else setHighlightedIndex((index) => (index > 0 ? index - 1 : last));
        break;
      case "Home":
        if (isOpen) {
          event.preventDefault();
          setHighlightedIndex(0);
        }
        break;
      case "End":
        if (isOpen) {
          event.preventDefault();
          setHighlightedIndex(last);
        }
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        if (isOpen && highlightedIndex >= 0)
          selectOption(BUDGET_OPTIONS[highlightedIndex]);
        else if (isOpen) close();
        else open();
        break;
      case "Tab":
        if (isOpen) close();
        break;
      default:
        break;
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative w-full ${isOpen ? "z-30" : "z-0"}`}
    >
      <button
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        aria-labelledby={`${labelId} ${valueId}`}
        aria-activedescendant={
          isOpen && highlightedIndex >= 0
            ? `${baseId}-option-${highlightedIndex}`
            : undefined
        }
        onClick={() => (isOpen ? close() : open())}
        onKeyDown={onTriggerKeyDown}
        className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-[12px] border bg-[#faf6f0] px-[16px] py-[14px] text-left font-inter text-[16px] font-normal leading-[1.5] outline-none transition-colors focus-visible:border-[#8e6339] sm:text-[14px] ${
          isOpen
            ? "border-[#8e6339]"
            : "border-[#e9e0d5] hover:border-[#bfb2a5]"
        }`}
      >
        <span
          id={valueId}
          className={`min-w-0 truncate ${
            value ? "text-[#1c1714]" : "text-[#9c9087]"
          }`}
        >
          {value || placeholder}
        </span>
        <span aria-hidden="true" className="shrink-0 text-[#8a7e73]">
          ⌄
        </span>
      </button>

      {isOpen ? (
        <ul
          id={listboxId}
          role="listbox"
          aria-labelledby={labelId}
          className="absolute left-0 top-[calc(100%+8px)] z-40 max-h-[min(320px,50vh)] w-full overflow-y-auto rounded-[12px] border border-[#e9e0d5] bg-white py-[6px] shadow-[0px_16px_40px_#00000026]"
        >
          {BUDGET_OPTIONS.map((option, index) => {
            const isSelected = value === option;
            const isHighlighted = highlightedIndex === index;

            return (
              <li
                key={option}
                id={`${baseId}-option-${index}`}
                role="option"
                aria-selected={isSelected}
                onMouseEnter={() => setHighlightedIndex(index)}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => selectOption(option)}
                className={`flex min-h-[44px] cursor-pointer items-center px-[16px] py-[10px] font-inter text-[16px] leading-[1.5] transition-colors sm:text-[14px] ${
                  isHighlighted
                    ? "bg-[#15110d] text-white"
                    : isSelected
                      ? "bg-[#faf6f0] font-medium text-[#8e6339]"
                      : "text-[#5e544c]"
                }`}
              >
                {option}
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}

export default function ContactSection({
  children,
  serviceOptions = HELP_OPTIONS,
}: {
  children?: ReactNode;
  serviceOptions?: string[];
} = {}) {
  const [form, setForm] = useState<FormState>(initialFormState);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const formRef = useRef<HTMLFormElement>(null);
  const id = useId();
  const isSubmitting = status === "submitting";

  const updateField = <K extends keyof FormState>(
    field: K,
    value: FormState[K],
  ) => {
    setForm((current) => ({ ...current, [field]: value }));
    if (field in errors) {
      setErrors((current) => {
        const next = { ...current };
        delete next[field as keyof FieldErrors];
        return next;
      });
    }
    if (status === "success" || status === "error") setStatus("idle");
  };

  const toggleService = (option: string) => {
    updateField(
      "services",
      form.services.includes(option)
        ? form.services.filter((item) => item !== option)
        : [...form.services, option],
    );
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const nextErrors = validate(form);
    setErrors(nextErrors);

    const firstInvalid = (
      ["name", "email", "contact", "services", "message"] as const
    ).find((field) => nextErrors[field]);

    if (firstInvalid) {
      setStatus("idle");
      formRef.current
        ?.querySelector<HTMLElement>(`[data-field="${firstInvalid}"]`)
        ?.focus();
      return;
    }

    setStatus("submitting");

    try {
      await submitProjectEnquiryForm({
        name: form.name.trim(),
        email: form.email.trim(),
        contact: form.contact.trim(),
        company: form.company.trim(),
        services: form.services,
        budget: form.budget,
        message: form.message.trim(),
        ndaRequested: form.ndaRequested,
      });
      setForm(initialFormState);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-[#15110d]">
      {/* Glow ellipse: 1000px circle at (-350, -250) of the 1440 frame */}
      <Image
        src={`${ASSETS}/glow-ellipse.svg`}
        alt={imgLabel(`${ASSETS}/glow-ellipse.svg`)} title={imgLabel(`${ASSETS}/glow-ellipse.svg`)}
        aria-hidden
        width={1000}
        height={1000}
        className="pointer-events-none absolute left-[-350px] top-[-250px] size-[1000px] max-w-none"
      />
      {/* Star motif: 520px box at (1060, 560) of the 1440 x 1121 frame */}
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[41px] right-[-140px] size-[520px]"
      >
        <div className="absolute inset-[6.42%_8.35%_13.96%_8.35%]">
          <Image
            src={`${ASSETS}/star-motif.svg`}
            alt={imgLabel(`${ASSETS}/star-motif.svg`)} title={imgLabel(`${ASSETS}/star-motif.svg`)}
            width={433}
            height={414}
            className="block h-[414.03px] w-[433.19px] max-w-none"
          />
        </div>
      </div>

      <div className="its-container">
        <div className="relative flex flex-col gap-12 py-16 md:py-20 lg:flex-row lg:items-start lg:gap-12 xl:gap-[72px] xl:py-[120px]">
          {/* Left column */}
          <div className="flex w-full flex-col items-start gap-6 lg:w-[42%] lg:shrink-0 xl:w-[500px] xl:gap-[28px]">
            {children ?? (
              <>
                <div className="flex items-center gap-[10px]">
                  <span className="relative size-[12px] shrink-0">
                    <span className="absolute inset-[0_2.45%_9.55%_2.45%]">
                      <Image
                        src={`${ASSETS}/eyebrow-star.svg`}
                        alt={imgLabel(`${ASSETS}/eyebrow-star.svg`)} title={imgLabel(`${ASSETS}/eyebrow-star.svg`)}
                        aria-hidden
                        width={11}
                        height={11}
                        className="block h-[10.85px] w-[11.41px] max-w-none"
                      />
                    </span>
                  </span>
                  <p className="font-inter text-[13px] font-semibold uppercase leading-[1.5] tracking-[1.56px] text-[#d9b88e]">
                    Start your project
                  </p>
                </div>

                <h2 className="w-full font-jakarta text-[34px] font-bold leading-[1.06] tracking-[-1.35px] text-white md:text-[44px] xl:text-[54px]">
                  Let&apos;s turn your idea into{" "}
                  <span className="font-instrument text-[42px] font-normal italic leading-[1.06] text-[#d9b88e] md:text-[54px] xl:text-[66px]">
                    working software
                  </span>
                </h2>

                <p className="w-full max-w-[480px] font-inter text-[16px] font-normal leading-[1.6] text-[#a8998b] md:text-[18px]">
                  Share a few details about your project, and our team will
                  reply within [24 hours] with next steps and an initial
                  estimate.
                </p>

                <ul className="flex flex-col items-start gap-[14px]">
                  {POINTS.map((point) => (
                    <li key={point} className="flex items-center gap-[12px]">
                      <span className="flex shrink-0 items-start rounded-[999px] bg-[#c49a6c] p-[5px]">
                        <Image
                          src={`${ASSETS}/check.svg`}
                          alt={imgLabel(`${ASSETS}/check.svg`)} title={imgLabel(`${ASSETS}/check.svg`)}
                          aria-hidden
                          width={14}
                          height={14}
                          className="block size-[14px]"
                        />
                      </span>
                      <span className="font-inter text-[16px] font-medium leading-[1.5] text-white">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="h-px w-full bg-[#ffffff1a]" />

                <ul className="flex flex-col items-start gap-[16px]">
                  <ContactRow
                    title="Email"
                    label={CONTACT_EMAIL.label}
                    href={CONTACT_EMAIL.href}
                    icon={
                      <span className="flex size-[18px] items-center justify-center overflow-hidden">
                        <Image
                          src={`${ASSETS}/mail.svg`}
                          alt={imgLabel(`${ASSETS}/mail.svg`)} title={imgLabel(`${ASSETS}/mail.svg`)}
                          aria-hidden
                          width={17}
                          height={14}
                          className="block h-[13.5px] w-[16.5px] max-w-none"
                        />
                      </span>
                    }
                  />
                  <ContactRow
                    title="Phone"
                    label={CONTACT_PHONE.label}
                    href={CONTACT_PHONE.href}
                    icon={
                      <Image
                        src={`${ASSETS}/phone.svg`}
                        alt={imgLabel(`${ASSETS}/phone.svg`)} title={imgLabel(`${ASSETS}/phone.svg`)}
                        aria-hidden
                        width={18}
                        height={18}
                        className="block size-[18px]"
                      />
                    }
                  />
                  <ContactRow
                    title="Office"
                    label={CONTACT_OFFICE.label}
                    href={CONTACT_OFFICE.href}
                    icon={
                      <span className="flex size-[18px] items-center justify-center overflow-hidden">
                        <Image
                          src={`${ASSETS}/map-pin.svg`}
                          alt={imgLabel(`${ASSETS}/map-pin.svg`)} title={imgLabel(`${ASSETS}/map-pin.svg`)}
                          aria-hidden
                          width={14}
                          height={17}
                          className="block h-[16.5px] w-[13.5px] max-w-none"
                        />
                      </span>
                    }
                  />
                </ul>

                {/* Call option */}
                <div className="flex w-full flex-wrap items-center gap-[16px] rounded-[18px] border border-[#ffffff1f] bg-[#ffffff0d] px-[20px] py-[18px]">
                  <span className="flex shrink-0 items-start rounded-[12px] bg-[#c49a6c] p-[11px]">
                    <span className="relative size-[20px] overflow-hidden">
                      <Image
                        src={`${ASSETS}/calendar-clock.svg`}
                        alt={imgLabel(`${ASSETS}/calendar-clock.svg`)} title={imgLabel(`${ASSETS}/calendar-clock.svg`)}
                        aria-hidden
                        width={18}
                        height={18}
                        className="absolute left-[1.67px] top-[0.83px] block h-[18.33px] w-[17.5px] max-w-none"
                      />
                    </span>
                  </span>
                  <div className="flex min-w-0 flex-1 basis-[180px] flex-col gap-[2px] leading-[1.5] xl:basis-0">
                    <h3 className="font-jakarta text-[16px] font-bold text-white">
                      Prefer to talk?
                    </h3>
                    <p className="font-inter text-[14px] font-normal text-[#a8998b] xl:whitespace-nowrap xl:text-[13px]">
                      Book a free 30-minute consultation call.
                    </p>
                  </div>
                  <a title="Schedule a call"
                    href={CONTACT_PHONE.href || "#project-enquiry-form"}
                    className="flex min-h-[44px] shrink-0 items-center rounded-[999px] border border-[#ffffff59] px-[20px] py-[12px] font-jakarta text-[14px] font-semibold leading-[1.5] text-white transition-colors hover:border-white hover:bg-white hover:text-[#15110d] focus-visible:border-white focus-visible:bg-white focus-visible:text-[#15110d] focus-visible:outline-none"
                  >
                    Schedule a call
                  </a>
                </div>
              </>
            )}
          </div>

          {/* Enquiry form */}
          <form
            ref={formRef}
            id="project-enquiry-form"
            noValidate
            onSubmit={handleSubmit}
            aria-labelledby={`${id}-title`}
            className="flex w-full min-w-0 scroll-mt-24 flex-col items-start gap-[20px] rounded-[20px] bg-white p-6 drop-shadow-[0px_40px_40px_#00000066] sm:rounded-[28px] sm:p-8 lg:flex-1 xl:p-[40px]"
          >
            <h3
              id={`${id}-title`}
              className="font-jakarta text-[22px] font-bold leading-[1.5] tracking-[-0.39px] text-[#1c1714] sm:text-[26px]"
            >
              Tell us about your project
            </h3>

            <div className="flex w-full flex-col gap-[20px] sm:flex-row sm:items-start sm:gap-[16px]">
              <div className="flex w-full min-w-0 flex-1 flex-col items-start gap-[8px]">
                <label htmlFor={`${id}-name`} className={labelClassName}>
                  Full name
                </label>
                <input
                  id={`${id}-name`}
                  data-field="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={form.name}
                  onChange={(event) => updateField("name", event.target.value)}
                  placeholder="Your name"
                  aria-invalid={errors.name ? true : undefined}
                  aria-describedby={
                    errors.name ? `${id}-name-error` : undefined
                  }
                  className={inputClassName(Boolean(errors.name))}
                />
                <FieldError id={`${id}-name-error`} message={errors.name} />
              </div>
              <div className="flex w-full min-w-0 flex-1 flex-col items-start gap-[8px]">
                <label htmlFor={`${id}-email`} className={labelClassName}>
                  Work email
                </label>
                <input
                  id={`${id}-email`}
                  data-field="email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  required
                  value={form.email}
                  onChange={(event) => updateField("email", event.target.value)}
                  placeholder="you@company.com"
                  aria-invalid={errors.email ? true : undefined}
                  aria-describedby={
                    errors.email ? `${id}-email-error` : undefined
                  }
                  className={inputClassName(Boolean(errors.email))}
                />
                <FieldError id={`${id}-email-error`} message={errors.email} />
              </div>
            </div>

            <div className="flex w-full flex-col gap-[20px] sm:flex-row sm:items-start sm:gap-[16px]">
              <div className="flex w-full min-w-0 flex-1 flex-col items-start gap-[8px]">
                <label htmlFor={`${id}-contact`} className={labelClassName}>
                  Phone number
                </label>
                <input
                  id={`${id}-contact`}
                  data-field="contact"
                  name="contact"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  required
                  value={form.contact}
                  onChange={(event) =>
                    updateField("contact", event.target.value)
                  }
                  placeholder="Include your country code"
                  aria-invalid={errors.contact ? true : undefined}
                  aria-describedby={
                    errors.contact ? `${id}-contact-error` : undefined
                  }
                  className={inputClassName(Boolean(errors.contact))}
                />
                <FieldError
                  id={`${id}-contact-error`}
                  message={errors.contact}
                />
              </div>
              <div className="flex w-full min-w-0 flex-1 flex-col items-start gap-[8px]">
                <label htmlFor={`${id}-company`} className={labelClassName}>
                  Company name
                </label>
                <input
                  id={`${id}-company`}
                  name="company"
                  type="text"
                  autoComplete="organization"
                  value={form.company}
                  onChange={(event) =>
                    updateField("company", event.target.value)
                  }
                  placeholder="Your company"
                  className={inputClassName(false)}
                />
              </div>
            </div>

            <div
              role="group"
              aria-labelledby={`${id}-services-label`}
              aria-describedby={
                errors.services ? `${id}-services-error` : undefined
              }
              className="flex w-full flex-col items-start gap-[10px]"
            >
              <p id={`${id}-services-label`} className={labelClassName}>
                What do you need help with?
              </p>
              <div className="flex w-full flex-wrap content-start items-start gap-[8px]">
                {serviceOptions.map((option, index) => {
                  const isSelected = form.services.includes(option);

                  return (
                    <button
                      key={option}
                      type="button"
                      data-field={index === 0 ? "services" : undefined}
                      aria-pressed={isSelected}
                      onClick={() => toggleService(option)}
                      className={`flex min-h-[44px] cursor-pointer items-center rounded-[999px] border px-[14px] py-[9px] font-inter text-[14px] font-medium leading-[1.5] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8e6339] sm:min-h-0 sm:text-[13px] ${
                        isSelected
                          ? "border-[#15110d] bg-[#15110d] text-white"
                          : "border-[#e9e0d5] bg-white text-[#5e544c] hover:border-[#15110d] hover:text-[#15110d]"
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
              <FieldError
                id={`${id}-services-error`}
                message={errors.services}
              />
            </div>

            <div className="flex w-full flex-col items-start gap-[8px]">
              <p id={`${id}-budget-label`} className={labelClassName}>
                Estimated budget
              </p>
              <BudgetDropdown
                placeholder={
                  children ? "Select an estimated budget" : undefined
                }
                labelId={`${id}-budget-label`}
                value={form.budget}
                onChange={(value) => updateField("budget", value)}
              />
            </div>

            <div className="flex w-full flex-col items-start gap-[8px]">
              <label htmlFor={`${id}-message`} className={labelClassName}>
                Project details
              </label>
              <textarea
                id={`${id}-message`}
                data-field="message"
                name="message"
                required
                value={form.message}
                onChange={(event) => updateField("message", event.target.value)}
                placeholder="Tell us about your idea, your goals and when you'd like to launch."
                aria-invalid={errors.message ? true : undefined}
                aria-describedby={
                  errors.message ? `${id}-message-error` : undefined
                }
                className={`${inputClassName(Boolean(errors.message))} block h-[120px] resize-y`}
              />
              <FieldError id={`${id}-message-error`} message={errors.message} />
            </div>

            <label className="flex min-h-[44px] cursor-pointer items-center gap-[12px] sm:min-h-0">
              <input
                type="checkbox"
                name="ndaRequested"
                checked={form.ndaRequested}
                onChange={(event) =>
                  updateField("ndaRequested", event.target.checked)
                }
                className="peer sr-only"
              />
              <span
                aria-hidden="true"
                className={`flex size-[20px] shrink-0 items-center justify-center rounded-[6px] border-[1.5px] transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#8e6339] ${
                  form.ndaRequested
                    ? "border-[#c49a6c] bg-[#c49a6c]"
                    : "border-[#bfb2a5] bg-white"
                }`}
              >
                {form.ndaRequested ? (
                  <Image
                    src={`${ASSETS}/check.svg`}
                    alt={imgLabel(`${ASSETS}/check.svg`)} title={imgLabel(`${ASSETS}/check.svg`)}
                    width={14}
                    height={14}
                    className="block size-[14px]"
                  />
                ) : null}
              </span>
              <span className="font-inter text-[14px] font-normal leading-[1.5] text-[#5e544c]">
                I&apos;d like to sign an NDA before sharing detailed
                requirements
              </span>
            </label>

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex w-full cursor-pointer items-center justify-center gap-[10px] rounded-[999px] bg-[#8e6339] px-[28px] py-[17px] font-jakarta text-[16px] font-semibold leading-[1.5] text-white transition-colors hover:bg-[#15110d] focus-visible:bg-[#15110d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8e6339] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-[#8e6339]"
            >
              {isSubmitting ? (
                <span>Sending...</span>
              ) : (
                <>
                  <span>Send my project details</span>
                  <span aria-hidden="true">→</span>
                </>
              )}
            </button>

            <div aria-live="polite" className="w-full empty:hidden">
              {status === "success" ? (
                <p className="rounded-[12px] border border-[#e9e0d5] bg-[#faf6f0] px-[16px] py-[14px] font-inter text-[14px] font-medium leading-[1.5] text-[#1c1714]">
                  Thank you. We&apos;ve received your project details and will
                  get back to you shortly.
                </p>
              ) : null}
              {status === "error" ? (
                <p className="rounded-[12px] border border-[#b3261e] bg-[#faf6f0] px-[16px] py-[14px] font-inter text-[14px] font-medium leading-[1.5] text-[#b3261e]">
                  Something went wrong and your details were not sent. Please
                  try again.
                </p>
              ) : null}
            </div>

            <p className="font-inter text-[13px] font-normal leading-[1.5] text-[#8a7e73]">
              We use your details only to respond to your enquiry.
              {!children && (
                <>
                  {" "}
                  Read our{" "}
                  <a title="privacy policy"
                    href="#"
                    className="font-semibold text-[#8e6339] underline-offset-2 transition-colors hover:text-[#15110d] hover:underline focus-visible:text-[#15110d] focus-visible:underline focus-visible:outline-none"
                  >
                    privacy policy
                  </a>
                  .
                </>
              )}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
