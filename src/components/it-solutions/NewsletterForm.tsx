"use client";

import { useId, useState, type FormEvent } from "react";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/*
 * Newsletter signup. There is no backend for this yet: a valid address only
 * switches the form to a local confirmation state and is not sent anywhere.
 */
export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const id = useId();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const value = email.trim();

    if (!value) {
      setError("Please enter your email address");
      return;
    }

    if (!EMAIL_PATTERN.test(value)) {
      setError("Please enter a valid email address");
      return;
    }

    setError("");
    setIsSubscribed(true);
  };

  if (isSubscribed) {
    return (
      <p
        role="status"
        className="flex min-h-[60px] w-full items-center rounded-[999px] border border-[#ffffff1f] bg-[#ffffff0f] px-[20px] py-[6px] font-inter text-[14px] font-medium leading-[1.5] text-[#d9b88e]"
      >
        Thanks, you&apos;re subscribed
      </p>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="flex w-full flex-col gap-[8px]"
    >
      <div
        className={`flex w-full items-center gap-[8px] rounded-[999px] border bg-[#ffffff0f] p-[6px] transition-colors focus-within:border-[#c49a6c] ${
          error ? "border-[#f0a79a]" : "border-[#ffffff1f]"
        }`}
      >
        <label htmlFor={`${id}-email`} className="sr-only">
          Email address
        </label>
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (error) setError("");
          }}
          placeholder="you@company.com"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className="h-[44px] min-w-0 flex-1 bg-transparent px-[14px] font-inter text-[16px] font-normal leading-[1.5] text-white outline-none placeholder:text-[#7a6a5c] sm:text-[14px]"
        />
        <button
          type="submit"
          className="flex min-h-[44px] shrink-0 cursor-pointer items-center rounded-[999px] bg-[#c49a6c] px-[20px] py-[12px] font-jakarta text-[14px] font-semibold leading-[1.5] text-[#15110d] transition-colors hover:bg-[#d9b88e] focus-visible:bg-[#d9b88e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d9b88e]"
        >
          Subscribe
        </button>
      </div>
      {error ? (
        <p
          id={`${id}-error`}
          className="px-[20px] font-inter text-[13px] font-normal leading-[1.5] text-[#f0a79a]"
        >
          {error}
        </p>
      ) : null}
    </form>
  );
}
