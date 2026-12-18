export const NAME_RE = /^\p{L}[\p{L}\p{M} .'-]*$/u;
export const EMAIL_RE = /^[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,}$/;
export const PHONE_CHARS_RE = /^\+?[0-9\s()-]+$/;

export const NAME_ERROR = 'Name can contain letters only.';
export const EMAIL_ERROR = 'Enter a valid email address, like name@example.com.';
export const PHONE_ERROR = 'Phone must be 7 to 15 digits using numbers only.';
export const COUNTRY_ERROR = 'Enter a valid country name.';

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
    /* Intl.DisplayNames unavailable */
  }
  validCountries = set;
  return set;
}

export function isValidName(value: string): boolean {
  return NAME_RE.test(value);
}

export function isValidEmail(value: string): boolean {
  return EMAIL_RE.test(value);
}

export function isValidPhone(value: string): boolean {
  if (!PHONE_CHARS_RE.test(value)) return false;
  const digits = value.replace(/\D/g, '').length;
  return digits >= 7 && digits <= 15;
}

export function isValidCountry(value: string): boolean {
  const norm = normalizeCountry(value);
  return norm.length >= 2 && getValidCountries().has(norm);
}
