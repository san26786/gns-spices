const NAME_RE = /^\p{L}[\p{L}\p{M} .'-]*$/u;
const PHONE_CHARS_RE = /^\+?[0-9\s()-]+$/;

export function validatePersonName(
  raw: string | undefined,
  opts?: { required?: boolean; minLength?: number },
): string | null {
  const value = (raw ?? '').trim();
  if (!value) return opts?.required ? 'This field is required.' : null;
  if (opts?.minLength && value.length < opts.minLength) return 'Enter your full name.';
  if (!NAME_RE.test(value)) return 'Use letters only (spaces, hyphens and apostrophes are fine).';
  return null;
}

export function validatePhoneNumber(raw: string | undefined): string | null {
  const value = (raw ?? '').trim();
  if (!value) return null;
  if (!PHONE_CHARS_RE.test(value)) return 'Use digits only (a leading + is fine).';
  const digits = value.replace(/\D/g, '').length;
  return digits >= 7 && digits <= 15 ? null : 'Enter a phone number of 7 to 15 digits.';
}
