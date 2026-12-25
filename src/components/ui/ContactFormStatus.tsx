"use client";

import { CheckCircle } from "lucide-react";
import type { Lead } from "@/lib/leads";
import { siteConfig } from "@/lib/config";

function whatsappUrl(message: string) {
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function ContactFormSuccess({ lead }: { lead: Lead }) {
  const message = `Hi Sai Kumar, I just submitted an enquiry for ${lead.business || lead.name}. Looking forward to discussing next steps.`;

  return (
    <div
      role="status"
      className="bg-white rounded-3xl p-10 sm:p-14 border border-slate-200 shadow-sm text-center flex flex-col items-center justify-center space-y-6 min-h-[380px]"
    >
      <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200/80 flex items-center justify-center shadow-xs">
        <CheckCircle className="w-8 h-8" />
      </div>

      <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
        Enquiry received
      </h3>
      <p className="text-base">Sai will reply to you on WhatsApp.</p>

      <div className="pt-2">
        <a
          href={whatsappUrl(message)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold transition-all shadow-sm hover:shadow-md cursor-pointer"
        >
          <span>Open WhatsApp Chat →</span>
        </a>
      </div>
    </div>
  );
}

export function ContactFormError({ lead, error }: { lead: Lead; error: string }) {
  const message = [
    `Hi Sai Kumar, I'm ${lead.name}${lead.business ? ` from ${lead.business}` : ""}.`,
    lead.help,
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
      <p className="font-semibold">{error}</p>
      <a
        href={whatsappUrl(message)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-1 inline-block py-2 font-bold text-emerald-700 underline underline-offset-2"
      >
        Send it on WhatsApp instead
      </a>
    </div>
  );
}
