'use client';

import { useState, type FormEvent } from 'react';
import { t, type Locale } from '@/i18n/ui';

export function ContactForm({ locale }: { locale: Locale }) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('loading');

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get('name') ?? ''),
      email: String(formData.get('email') ?? ''),
      subject: String(formData.get('subject') ?? ''),
      message: String(formData.get('message') ?? ''),
      website: String(formData.get('website') ?? ''),
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        setStatus('error');
        return;
      }

      form.reset();
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-4 max-w-xl">
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div>
        <label htmlFor="name" className="block text-sm font-medium text-slate-200">
          {t(locale, 'contact.name')}
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          minLength={2}
          maxLength={100}
          className="mt-1 w-full min-h-[44px] rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-base text-slate-50 focus:border-[#e95420] focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-slate-200">
          {t(locale, 'contact.email')}
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          maxLength={150}
          className="mt-1 w-full min-h-[44px] rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-base text-slate-50 focus:border-[#e95420] focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="subject" className="block text-sm font-medium text-slate-200">
          {t(locale, 'contact.subject')}
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          required
          minLength={3}
          maxLength={150}
          className="mt-1 w-full min-h-[44px] rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-base text-slate-50 focus:border-[#e95420] focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-slate-200">
          {t(locale, 'contact.message')}
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          minLength={10}
          maxLength={3000}
          className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-base text-slate-50 focus:border-[#e95420] focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={status === 'loading'}
        className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#e95420] px-6 py-3 text-base font-bold text-[#0f172a] transition-colors hover:bg-[#f06a3b] disabled:opacity-60"
      >
        {status === 'loading' ? t(locale, 'contact.sending') : t(locale, 'contact.submit')}
      </button>

      {status === 'success' && (
        <p role="status" className="text-sm font-medium text-emerald-400">
          {t(locale, 'contact.success')}
        </p>
      )}
      {status === 'error' && (
        <p role="alert" className="text-sm font-medium text-rose-400">
          {t(locale, 'contact.error')}
        </p>
      )}
    </form>
  );
}
