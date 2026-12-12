// Shared helpers for the public enquiry forms: field validation and the
// "Enquire" link that carries the chosen product into the contact form.

export interface EnquiryProduct {
  product: string;
  tier?: string | null;
  pack?: string | null;
}

/** /contact link that pre-fills the form with the product the customer was looking at. */
export function enquiryHref({ product, tier, pack }: EnquiryProduct): string {
  const q = new URLSearchParams({ product });
  if (tier) q.set('tier', tier);
  if (pack) q.set('pack', pack);
  return `/contact?${q.toString()}`;
}

/** Message text the contact form starts with for a product enquiry. */
export function productEnquiryMessage({ product, tier, pack }: EnquiryProduct): string {
  const lines = [`Product: ${product}`];
  if (tier) lines.push(`Tier: ${tier}`);
  if (pack) lines.push(`Pack size: ${pack}`);
  return `${lines.join('\n')}\n\n`;
}

const NAME_RE = /^\p{L}[\p{L}\p{M} .'-]*$/u;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;
const PHONE_CHARS_RE = /^\+?[0-9\s()-]+$/;
const TAX_ID_RE = /^[A-Za-z0-9][A-Za-z0-9 ./-]{3,29}$/;

/** Returns an error message for the field, or null when the value is fine. Empty values are left to `required`. */
export function validateEnquiryField(name: string, raw: string | undefined): string | null {
  const value = (raw ?? '').trim();
  if (!value) return null;
  switch (name) {
    case 'name':
      if (value.length < 2) return 'Enter your full name.';
      if (!NAME_RE.test(value)) return 'Use letters only (spaces, hyphens and apostrophes are fine).';
      return null;
    case 'email':
      return EMAIL_RE.test(value) ? null : 'Enter a valid email address, like name@example.com.';
    case 'phone': {
      if (!PHONE_CHARS_RE.test(value)) return 'Use digits only (a leading + is fine).';
      const digits = value.replace(/\D/g, '').length;
      return digits >= 7 && digits <= 15 ? null : 'Enter a phone number of 7 to 15 digits.';
    }
    case 'taxId':
      return TAX_ID_RE.test(value) && /\d/.test(value) ? null : 'Enter a valid tax ID: 4 to 30 letters and digits.';
    default:
      return null;
  }
}
