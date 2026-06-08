/**
 * Centralized site configuration.
 *
 * IMPORTANT: This is the single source of truth for all business contact
 * and company information used across the website (emails, phone numbers,
 * WhatsApp, social links, addresses, domain, booking URL, etc.).
 *
 * Any future updates to phone numbers, emails, WhatsApp, social links and
 * addresses MUST be made only in this file. Do not hardcode these values
 * anywhere else in the codebase — import from `@/config/site-config` instead.
 */

export const SITE_CONFIG = {
  companyName: "LOQORA®",
  domain: "https://loqora.es",

  contact: {
    email: "info@loqora.es",
    phone: "+34 685 610 601",
    whatsapp: "+34685610601",
  },

  address: {
    street: "",
    city: "Barcelona",
    country: "Spain",
  },

  social: {
    linkedin: "",
    instagram: "",
    facebook: "",
    youtube: "",
    tiktok: "",
    x: "",
  },

  booking: {
    calendarUrl: "",
  },
} as const;

/** Phone number formatted for `tel:` links (digits + leading +, no spaces). */
export const TEL_HREF = `tel:${SITE_CONFIG.contact.phone.replace(/\s+/g, "")}`;

/** Email `mailto:` href. */
export const MAILTO_HREF = `mailto:${SITE_CONFIG.contact.email}`;

/** WhatsApp digits-only (no +, no spaces) — required by wa.me URLs. */
const WA_DIGITS = SITE_CONFIG.contact.whatsapp.replace(/\D/g, "");

/** WhatsApp contact URL used by all WhatsApp CTAs (desktop-safe WhatsApp Web). */
export const WHATSAPP_HREF = `https://web.whatsapp.com/send?phone=${WA_DIGITS}`;

/** Build a WhatsApp Web URL with an optional prefilled message. */
export function whatsappUrl(message?: string): string {
  const base = WHATSAPP_HREF;
  return message ? `${base}&text=${encodeURIComponent(message)}` : base;
}
