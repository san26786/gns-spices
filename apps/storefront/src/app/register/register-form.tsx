'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { api } from '@/lib/admin-api';
import { validatePersonName, validatePhoneNumber } from '@/lib/validation';

type ValidatedField = 'firstName' | 'lastName' | 'phone';

function validateRegisterField(field: ValidatedField, value: string): string {
  if (field === 'phone') return validatePhoneNumber(value) ?? '';
  return validatePersonName(value, { required: true }) ?? '';
}

export function RegisterForm() {
  const router = useRouter();
  const sp = useSearchParams();
  const next = sp.get('next') ?? '/account';
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    website: '', // honeypot
  });
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<ValidatedField, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<ValidatedField, boolean>>>({});
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);
  const openedAtRef = useRef<number>(Date.now());
  useEffect(() => { openedAtRef.current = Date.now(); }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const fields: ValidatedField[] = ['firstName', 'lastName', 'phone'];
    const errors: Partial<Record<ValidatedField, string>> = {};
    for (const field of fields) {
      const msg = validateRegisterField(field, form[field]);
      if (msg) errors[field] = msg;
    }
    setFieldErrors(errors);
    setTouched({ firstName: true, lastName: true, phone: true });
    const firstBad = fields.find((f) => errors[f]);
    if (firstBad) {
      document.getElementById(`reg-${firstBad}`)?.focus();
      return;
    }

    setPending(true);
    setError(null);
    try {
      await api.post('/auth/register', { ...form, formOpenedAt: openedAtRef.current });
      setDone(true);
      setTimeout(() => {
        router.push(next);
        router.refresh();
      }, 1800);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Registration failed');
    } finally {
      setPending(false);
    }
  }

  if (done) {
    return (
      <div className="text-center space-y-3">
        <div className="text-4xl">✉️</div>
        <p className="text-lg font-bold text-white">Account created.</p>
        <p className="text-sm text-zinc-400">
          We&apos;ve sent a verification link to <b className="text-white">{form.email}</b>.
          Taking you to your account…
        </p>
      </div>
    );
  }

  const isValidated = (k: keyof typeof form): k is ValidatedField =>
    k === 'firstName' || k === 'lastName' || k === 'phone';

  const set = <K extends keyof typeof form>(k: K, v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (isValidated(k) && touched[k]) {
      setFieldErrors((s) => ({ ...s, [k]: validateRegisterField(k, v) }));
    }
  };

  const onBlurField = (k: ValidatedField) => {
    setTouched((s) => ({ ...s, [k]: true }));
    setFieldErrors((s) => ({ ...s, [k]: validateRegisterField(k, form[k]) }));
  };

  return (
    <form onSubmit={submit} className="space-y-4" autoComplete="on">
      {/* Honeypot · hidden from real users, filled by bots. Positioned
          off-screen with aria-hidden + tabIndex=-1. */}
      <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', top: 'auto', width: 1, height: 1, overflow: 'hidden' }}>
        <label>
          Website
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={(e) => set('website', e.target.value)}
          />
        </label>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Input id="reg-firstName" label="First name" value={form.firstName} onChange={(v) => set('firstName', v)} onBlur={() => onBlurField('firstName')} error={fieldErrors.firstName} maxLength={80} required autoComplete="given-name" />
        <Input id="reg-lastName" label="Last name" value={form.lastName} onChange={(v) => set('lastName', v)} onBlur={() => onBlurField('lastName')} error={fieldErrors.lastName} maxLength={80} required autoComplete="family-name" />
      </div>
      <Input label="Email" type="email" value={form.email} onChange={(v) => set('email', v)} required autoComplete="email" />
      <Input id="reg-phone" label="Phone (optional)" type="tel" inputMode="tel" value={form.phone} onChange={(v) => set('phone', v)} onBlur={() => onBlurField('phone')} error={fieldErrors.phone} maxLength={24} autoComplete="tel" />
      <Input label="Password · 8+ chars, letter + digit" type="password" value={form.password} onChange={(v) => set('password', v)} required autoComplete="new-password" />
      {error && <p className="text-sm text-rose-400">{error}</p>}
      <button type="submit" disabled={pending} className="btn-primary w-full">
        {pending ? 'Creating account…' : 'Create account'}
      </button>
      <p className="text-xs text-zinc-500 text-center leading-relaxed">
        We&apos;ll email you a link to confirm your address. You can shop straight away.
      </p>
    </form>
  );
}

function Input({
  id, label, value, onChange, onBlur, error, type, inputMode, maxLength, required, autoComplete,
}: {
  id?: string; label: string; value: string; onChange: (v: string) => void; onBlur?: () => void; error?: string;
  type?: string; inputMode?: React.HTMLAttributes<HTMLInputElement>['inputMode']; maxLength?: number; required?: boolean; autoComplete?: string;
}) {
  return (
    <label htmlFor={id} className="block">
      <span className="text-xs font-semibold tracking-wider uppercase text-zinc-400">{label}</span>
      <input
        id={id}
        className="input-dark mt-1.5 block w-full"
        type={type ?? 'text'}
        inputMode={inputMode}
        maxLength={maxLength}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        required={required}
        autoComplete={autoComplete}
        aria-invalid={error ? true : undefined}
        aria-describedby={error && id ? `${id}-error` : undefined}
      />
      {error && <span id={id ? `${id}-error` : undefined} className="mt-1 block text-xs text-red-300">{error}</span>}
    </label>
  );
}
