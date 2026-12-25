"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { analytics } from "@/lib/analytics";
import type { Lead } from "@/lib/leads";
import { ContactFormError, ContactFormSuccess } from "./ContactFormStatus";

type ContactFormProps = {
  title?: string;
  subtitle?: string;
  helpLabel?: string;
};

const labelClasses = "mb-1.5 block text-sm font-semibold text-text-primary";
// 16px text: iOS Safari zooms the page when a focused field is smaller.
const inputClasses =
  "min-h-12 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-text-primary placeholder:text-slate-500 focus:border-accent-primary focus:outline-none focus:ring-2 focus:ring-accent-primary/25";

export default function ContactForm({
  title = "Tell us about your business",
  subtitle = "Sai reads every enquiry and replies on WhatsApp.",
  helpLabel = "What do you need help with?",
}: ContactFormProps) {
  const page = usePathname();
  const [fields, setFields] = useState({ name: "", whatsapp: "", business: "", help: "" });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const lead: Lead = { ...fields, page };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFields((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
      });
      const result = await response.json();
      if (!response.ok) {
        setError(result.error || "We could not send your enquiry.");
        return;
      }
      analytics.formSubmit("contact_form");
      setIsSubmitted(true);
    } catch {
      setError("We could not send your enquiry.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) return <ContactFormSuccess lead={lead} />;

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-bg-border bg-white p-5 shadow-sm sm:p-8"
    >
      <h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>
      <p className="mt-2 text-base">{subtitle}</p>

      <div className="mt-6 space-y-4">
        <div>
          <label htmlFor="lead-name" className={labelClasses}>
            Your name
          </label>
          <input
            id="lead-name"
            type="text"
            name="name"
            autoComplete="name"
            required
            maxLength={100}
            value={fields.name}
            onChange={handleChange}
            className={inputClasses}
          />
        </div>

        <div>
          <label htmlFor="lead-whatsapp" className={labelClasses}>
            WhatsApp number
          </label>
          <input
            id="lead-whatsapp"
            type="tel"
            name="whatsapp"
            autoComplete="tel"
            required
            maxLength={25}
            placeholder="98765 43210"
            value={fields.whatsapp}
            onChange={handleChange}
            className={inputClasses}
          />
        </div>

        <div>
          <label htmlFor="lead-business" className={labelClasses}>
            Business name <span className="font-normal text-text-secondary">(optional)</span>
          </label>
          <input
            id="lead-business"
            type="text"
            name="business"
            autoComplete="organization"
            maxLength={150}
            value={fields.business}
            onChange={handleChange}
            className={inputClasses}
          />
        </div>

        <div>
          <label htmlFor="lead-help" className={labelClasses}>
            {helpLabel} <span className="font-normal text-text-secondary">(optional)</span>
          </label>
          <textarea
            id="lead-help"
            name="help"
            rows={3}
            maxLength={2000}
            value={fields.help}
            onChange={handleChange}
            className={`${inputClasses} resize-none`}
          />
        </div>

        {error && <ContactFormError lead={lead} error={error} />}

        <button
          type="submit"
          id="contact-form-submit"
          disabled={isSubmitting}
          className="min-h-14 w-full cursor-pointer rounded-full bg-accent-primary px-6 text-base font-bold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {isSubmitting ? "Sending..." : "Send enquiry"}
        </button>
      </div>
    </form>
  );
}
