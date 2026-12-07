import React, { useState } from 'react';
import { ShieldCheck, Sprout } from 'lucide-react';
import { LANGUAGE_NAMES, type TranslationDict } from '../i18n/translations';
import type { Language } from '../types';

export const FIXED_CAPTCHA_CODE = 'GRAMVIKAS2026';

interface CaptchaGateProps {
  language: Language;
  t: TranslationDict;
  onLanguageChange: (lang: Language) => void;
  onVerified: () => void;
}

export const CaptchaGate: React.FC<CaptchaGateProps> = ({
  language,
  t,
  onLanguageChange,
  onVerified,
}) => {
  const [captchaInput, setCaptchaInput] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (captchaInput.trim() === FIXED_CAPTCHA_CODE) {
      setError('');
      onVerified();
      return;
    }
    setError(`Invalid CAPTCHA. Please enter exact code: ${FIXED_CAPTCHA_CODE}`);
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFCF9] text-slate-900">
      <header className="bg-white/95 border-b border-emerald-200 px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="w-8 h-8 rounded-lg bg-emerald-700 text-white flex items-center justify-center shrink-0">
            <Sprout className="w-4 h-4" />
          </span>
          <span className="text-sm sm:text-base font-extrabold tracking-tight text-slate-900 truncate">
            {t.brandName}
          </span>
        </div>

        <div
          className="flex items-center bg-emerald-50 border border-emerald-200 rounded-lg p-0.5 shrink-0"
          role="group"
          aria-label="Language"
        >
          {(['mr', 'hi', 'en'] as Language[]).map((lang) => (
            <button
              key={lang}
              type="button"
              onClick={() => onLanguageChange(lang)}
              className={`px-2 sm:px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                language === lang
                  ? 'bg-emerald-700 text-white'
                  : 'text-slate-700 hover:bg-emerald-100'
              }`}
            >
              {LANGUAGE_NAMES[lang]}
            </button>
          ))}
        </div>
      </header>

      <main className="grow flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md bg-white border border-emerald-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="space-y-2 text-center">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center mx-auto">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              {t.brandName}
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              {t.tagline}
            </p>
          </div>

          <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl py-4 px-5 text-center space-y-1.5">
            <span className="block text-xs font-semibold text-emerald-800 tracking-wide">
              CAPTCHA
            </span>
            <div
              data-testid="fixed-captcha-text"
              className="font-mono text-2xl sm:text-3xl font-extrabold tracking-[0.18em] text-emerald-950 select-all"
            >
              {FIXED_CAPTCHA_CODE}
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm font-medium text-center"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="gramvikas-captcha-input"
                className="block text-sm font-semibold text-slate-700"
              >
                Enter CAPTCHA
              </label>
              <input
                id="gramvikas-captcha-input"
                type="text"
                required
                autoComplete="off"
                autoFocus
                value={captchaInput}
                onChange={(e) => {
                  setCaptchaInput(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Enter CAPTCHA"
                className="w-full min-h-[48px] px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 font-mono text-base tracking-wider focus:border-emerald-600 focus:ring-2 focus:ring-emerald-200 outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full min-h-[48px] px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-xl text-base transition-colors cursor-pointer"
            >
              Verify & Enter App
            </button>
          </form>
        </div>
      </main>
    </div>
  );
};
