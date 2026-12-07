import React, { useState } from 'react';
import { ArrowRight, BookOpen, Landmark, Sparkles } from 'lucide-react';
import { LANGUAGE_NAMES, type TranslationDict } from '../i18n/translations';
import type { Language, LegendProfile } from '../types';

interface LegendsGallerySectionProps {
  legends: LegendProfile[];
  language: Language;
  t: TranslationDict;
  onLanguageChange: (lang: Language) => void;
  onSelectLegend: (legend: LegendProfile) => void;
}

const LegendPortrait: React.FC<{
  src: string;
  alt: string;
  featured?: boolean;
}> = ({ src, alt, featured = false }) => {
  const [imgError, setImgError] = useState(false);

  if (imgError || !src) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-[#EFECE3] text-emerald-900 p-6 text-center">
        <Landmark className="w-10 h-10 mb-2 opacity-70" />
        <span className="text-xs font-semibold">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setImgError(true)}
      className={`w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03] ${
        featured ? 'min-h-[280px] sm:min-h-[340px]' : ''
      }`}
    />
  );
};

export const LegendsGallerySection: React.FC<LegendsGallerySectionProps> = ({
  legends,
  language,
  t,
  onLanguageChange,
  onSelectLegend,
}) => {
  if (legends.length === 0) {
    return null;
  }

  const featuredLegend = legends.find((l) => l.isFeatured) || null;
  const secondaryLegends = featuredLegend
    ? legends.filter((l) => l.id !== featuredLegend.id)
    : legends;

  return (
    <section
      id="legends-of-agriculture"
      className="bg-[#FBF9F5] border border-emerald-200/90 rounded-3xl p-6 sm:p-8 lg:p-10 space-y-8"
    >
      {/* Museum Exhibition Header + Inline Language Selector */}
      <div className="border-b border-stone-200 pb-6 flex flex-col lg:flex-row lg:items-end justify-between gap-5">
        <div className="space-y-2 max-w-3xl">
          <div className="text-xs font-semibold tracking-widest uppercase text-emerald-800 flex items-center gap-2">
            <BookOpen className="w-4 h-4 shrink-0" />
            <span>{t.legendsSectionTitleEn}</span>
          </div>
          <h2 className="font-editorial text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 leading-tight">
            {t.legendsSectionTitleLocal}
          </h2>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-2xl">
            {t.legendsSectionSubtitle}
          </p>
        </div>

        {/* Dedicated English | हिंदी | मराठी Language Selector */}
        <div className="flex flex-col sm:items-end gap-1.5 shrink-0">
          <div
            className="inline-flex items-center bg-white border border-emerald-200 rounded-xl p-1 shadow-xs"
            role="group"
            aria-label="Exhibition Language Selector"
          >
            {(['en', 'hi', 'mr'] as Language[]).map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => onLanguageChange(lang)}
                className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  language === lang
                    ? 'bg-emerald-800 text-white'
                    : 'text-slate-700 hover:bg-emerald-50'
                }`}
              >
                {LANGUAGE_NAMES[lang]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Prominent Personality Profile (आदरणीय श्री. शरदचंद्रजी पवार साहेब) */}
      {featuredLegend && (
        <article
          onClick={() => onSelectLegend(featuredLegend)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelectLegend(featuredLegend);
            }
          }}
          role="button"
          tabIndex={0}
          className="group cursor-pointer bg-white border border-emerald-200 hover:border-emerald-400 rounded-2xl overflow-hidden transition-all duration-200 hover:shadow-md focus-visible:outline-2 focus-visible:outline-emerald-700"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 bg-[#F5F2E8] p-5 sm:p-6 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-stone-200">
              <div className="w-full max-w-[360px] aspect-[4/3] sm:aspect-[4/4] rounded-xl overflow-hidden border border-stone-300/80 bg-white shadow-xs">
                <LegendPortrait
                  src={featuredLegend.photoUrl}
                  alt={featuredLegend.translations[language].name}
                  featured
                />
              </div>
            </div>

            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-emerald-800">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>{t.legendsFeaturedLabel}</span>
                  {featuredLegend.translations[language].eraOrLifespan && (
                    <>
                      <span className="text-stone-400" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-slate-600 font-medium">
                        {featuredLegend.translations[language].eraOrLifespan}
                      </span>
                    </>
                  )}
                </div>

                <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-slate-900 leading-snug">
                  {featuredLegend.translations[language].name}
                </h3>
                <p className="text-sm sm:text-base font-semibold text-emerald-800">
                  {featuredLegend.translations[language].title}
                </p>

                <p className="text-sm sm:text-base text-slate-700 leading-relaxed pt-1">
                  {featuredLegend.translations[language].shortIntro}
                </p>

                {featuredLegend.translations[language].majorAchievements.length > 0 && (
                  <ul className="pt-2 space-y-1.5 text-xs sm:text-sm text-slate-700 border-t border-stone-100">
                    {featuredLegend.translations[language].majorAchievements
                      .slice(0, 2)
                      .map((ach, idx) => (
                        <li key={idx} className="leading-relaxed">
                          • {ach}
                        </li>
                      ))}
                  </ul>
                )}
              </div>

              <div className="pt-3 border-t border-stone-200 flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 bg-emerald-800 group-hover:bg-emerald-900 text-white text-sm font-semibold rounded-xl transition-colors whitespace-nowrap">
                  <span>{t.readFullBiographyBtn}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </div>
          </div>
        </article>
      )}

      {/* Gallery Grid for Remaining Personalities */}
      {secondaryLegends.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {secondaryLegends.map((legend) => {
            const content = legend.translations[language];
            return (
              <article
                key={legend.id}
                onClick={() => onSelectLegend(legend)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectLegend(legend);
                  }
                }}
                role="button"
                tabIndex={0}
                className="group cursor-pointer bg-white border border-stone-200 hover:border-emerald-400 rounded-2xl overflow-hidden flex flex-col transition-all duration-200 hover:shadow-md focus-visible:outline-2 focus-visible:outline-emerald-700"
              >
                <div className="bg-[#F5F2E8] p-4 sm:p-5 border-b border-stone-200 flex items-center justify-center">
                  <div className="w-full max-w-[280px] aspect-[4/4] rounded-xl overflow-hidden border border-stone-300/70 bg-white">
                    <LegendPortrait src={legend.photoUrl} alt={content.name} />
                  </div>
                </div>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    {content.eraOrLifespan && (
                      <div className="text-xs text-slate-500 font-medium">
                        {content.eraOrLifespan}
                      </div>
                    )}
                    <h3 className="font-editorial text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
                      {content.name}
                    </h3>
                    <p className="text-sm font-semibold text-emerald-800">{content.title}</p>
                    <p className="text-sm text-slate-700 leading-relaxed pt-1 line-clamp-3">
                      {content.shortIntro}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 bg-emerald-50 group-hover:bg-emerald-800 text-emerald-900 group-hover:text-white border border-emerald-200 group-hover:border-emerald-800 text-sm font-semibold rounded-xl transition-colors whitespace-nowrap">
                      <span>{t.readFullBiographyBtn}</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
