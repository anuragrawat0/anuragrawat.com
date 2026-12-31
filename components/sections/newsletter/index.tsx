import { FullWidthLine } from "@/components/sections/projects";

import { NewsletterForm } from "./newsletter-form";

export function Newsletter() {
  return (
    <section id="newsletter" className="relative w-full font-sans">
      <header className="relative px-4">
        <h2 className="py-2 text-3xl font-medium tracking-tight">Newsletter</h2>
        <FullWidthLine className="bottom-0" />
      </header>

      <div className="relative px-4 py-6">
        <NewsletterForm />
        <FullWidthLine className="bottom-0" />
      </div>
    </section>
  );
}
