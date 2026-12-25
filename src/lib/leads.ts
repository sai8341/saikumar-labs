export type Lead = {
  name: string;
  business: string;
  whatsapp: string;
  help: string;
  /** Path of the page the enquiry came from. */
  page: string;
};

const MAX_LENGTH: Record<keyof Lead, number> = {
  name: 100,
  business: 150,
  whatsapp: 25,
  help: 2000,
  page: 200,
};

/** Digits only, with the 91 country code added to local Indian numbers. */
export function normalizePhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 10) return `91${digits}`;
  if (digits.length === 11 && digits.startsWith("0")) return `91${digits.slice(1)}`;
  return digits;
}

/** Validates untrusted input. Returns the clean lead, or a message the visitor can act on. */
export function parseLead(input: unknown): { lead: Lead } | { error: string } {
  if (!input || typeof input !== "object") return { error: "Please fill in the form." };
  const source = input as Record<string, unknown>;

  const lead = {} as Lead;
  for (const key of Object.keys(MAX_LENGTH) as (keyof Lead)[]) {
    const value = source[key];
    lead[key] = typeof value === "string" ? value.trim() : "";
    if (lead[key].length > MAX_LENGTH[key]) {
      return { error: `Please shorten the ${key} field.` };
    }
  }

  if (!lead.name) return { error: "Please enter your name." };

  const phone = normalizePhone(lead.whatsapp);
  if (phone.length < 11 || phone.length > 15) {
    return { error: "Please enter a valid WhatsApp number." };
  }

  return { lead: { ...lead, whatsapp: phone } };
}

export function formatLeadMessage(lead: Lead): string {
  return [
    "NEW WEBSITE LEAD",
    "",
    `Name: ${lead.name}`,
    `Business: ${lead.business || "Not given"}`,
    `WhatsApp: +${lead.whatsapp}`,
    `Page: ${lead.page || "Unknown"}`,
    "",
    lead.help || "No message",
  ].join("\n");
}
