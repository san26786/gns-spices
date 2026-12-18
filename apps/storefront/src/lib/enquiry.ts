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
const EMAIL_RE = /^[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,}$/;
const PHONE_CHARS_RE = /^\+?[0-9\s()-]+$/;
const TAX_ID_RE = /^[A-Za-z0-9][A-Za-z0-9 ./-]{3,29}$/;

const NON_COUNTRY_CODES = new Set(['EU', 'EZ', 'QO', 'UN', 'XA', 'XB', 'ZZ']);
const COUNTRY_ALIASES = [
  'uk', 'great britain', 'britain', 'england', 'scotland', 'wales', 'northern ireland',
  'us', 'usa', 'united states of america', 'uae',
  'turkey', 'czech republic', 'ivory coast', 'russia', 'russian federation',
  'republic of korea', 'korea', 'democratic republic of the congo', 'republic of the congo',
  'swaziland', 'burma', 'holland', 'the netherlands', 'cape verde', 'east timor',
  'macedonia', 'brunei darussalam', 'viet nam', 'iran', 'syria', 'laos',
  'bolivia', 'venezuela', 'tanzania', 'taiwan', 'palestine', 'vatican', 'holy see',
  'macau', 'hong kong', 'micronesia', 'moldova', 'south sudan', 'north macedonia',
];

function normalizeCountry(raw: string): string {
  return raw
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[.'’]/g, '')
    .replace(/\bst\b/g, 'saint')
    .replace(/\s+/g, ' ')
    .trim();
}

let validCountries: Set<string> | null = null;
function getValidCountries(): Set<string> {
  if (validCountries) return validCountries;
  const set = new Set<string>(COUNTRY_ALIASES);
  try {
    const dn = new Intl.DisplayNames(['en'], { type: 'region' });
    for (let a = 65; a <= 90; a++) {
      for (let b = 65; b <= 90; b++) {
        const code = String.fromCharCode(a, b);
        if (NON_COUNTRY_CODES.has(code)) continue;
        const name = dn.of(code);
        if (name && name !== code && !/unknown region/i.test(name)) {
          set.add(normalizeCountry(name));
        }
      }
    }
  } catch {
    /* Intl.DisplayNames unavailable — fall back to alias set */
  }
  validCountries = set;
  return set;
}

export function isValidCountry(raw: string): boolean {
  const norm = normalizeCountry(raw);
  return norm.length >= 2 && getValidCountries().has(norm);
}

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
    case 'country':
      return isValidCountry(value) ? null : 'Enter a valid country name.';
    case 'taxId':
      return TAX_ID_RE.test(value) && /\d/.test(value) ? null : 'Enter a valid tax ID: 4 to 30 letters and digits.';
    default:
      return null;
  }
}
