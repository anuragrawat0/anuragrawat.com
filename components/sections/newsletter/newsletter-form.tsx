"use client";

import { useState, type SubmitEvent } from "react";

export function NewsletterForm() {
  const [submitted, setSubmitted] = useState(false);

  // Nothing is sent or saved yet: connect an email service here
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex flex-col items-end gap-3 sm:flex-row sm:items-stretch">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        {/* The gap is a border, not padding, so it stays even at every zoom level */}
        <div className="w-full rounded-[10px] border border-[#d1d1d1] sm:flex-1 dark:border-[#313131]">
          <div className="border-2 border-transparent">
            <input
              id="newsletter-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="Enter your email"
              className="block w-full rounded-[8px] border border-[#d1d1d1] bg-transparent px-2.5 py-1.5 outline-none placeholder:text-muted-foreground placeholder:select-none autofill:shadow-[inset_0_0_0_100px_var(--background)] autofill:[-webkit-text-fill-color:var(--foreground)] dark:border-[#313131]"
            />
          </div>
        </div>

        <button
          type="submit"
          className="group/subscribe w-[120px] cursor-pointer rounded-[10px] border border-[#d1d1d1] outline-none select-none focus-visible:border-foreground dark:border-[#313131] dark:focus-visible:border-foreground"
        >
          <span className="block h-full border-2 border-transparent">
            <span className="flex h-full items-center justify-center rounded-[8px] border border-[#d1d1d1] bg-[#52525c] px-4 py-1 text-[0.95rem] font-medium text-background transition-colors duration-300 group-hover/subscribe:bg-[#27272a] dark:border-[#313131] dark:bg-[#c7c7c7] dark:group-hover/subscribe:bg-[#f5f5f5]">
              Subscribe
            </span>
          </span>
        </button>
      </div>

      <p role="status" className="text-sm text-muted-foreground">
        {submitted && (
          <span className="block pt-3 pl-3.5">Sign-ups are not open yet.</span>
        )}
      </p>
    </form>
  );
}
