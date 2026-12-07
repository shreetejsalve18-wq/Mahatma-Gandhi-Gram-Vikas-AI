import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CalendarClock,
  GraduationCap,
  Home,
  Landmark,
  ScrollText,
  Sprout,
} from 'lucide-react';
import { LANGUAGE_NAMES, type TranslationDict } from '../i18n/translations';
import type { Language, LegendProfile } from '../types';

interface LegendBiographyViewProps {
  legend: LegendProfile;
  allLegends: LegendProfile[];
  language: Language;
  t: TranslationDict;
  onLanguageChange: (lang: Language) => void;
  onBack: () => void;
  onSelectLegend: (legend: LegendProfile) => void;
}

export const LegendBiographyView: React.FC<LegendBiographyViewProps> = ({
  legend,
  allLegends,
  language,
  t,
  onLanguageChange,
  onBack,
  onSelectLegend,
}) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [legend.id]);

  const content = legend.translations[language];
  const otherLegends = allLegends.filter((item) => item.id !== legend.id);

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Operational Utility Bar: Back + 3-Language Switcher */}
      <div className="bg-white border border-stone-200 rounded-2xl p-3.5 sm:px-5 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[42px] px-4 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" />
          <span>{t.backToLegendsBtn}</span>
        </button>

        <div
          className="inline-flex items-center bg-[#FBF9F5] border border-emerald-200 rounded-xl p-1"
          role="group"
          aria-label="Biography Language Selector"
        >
          {(['en', 'hi', 'mr'] as Language[]).map((lang) => (
            <button
              key={lang}
              type="button"
              onClick={() => onLanguageChange(lang)}
              className={`min-h-[36px] px-3 py-1 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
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

      {/* Museum Monograph Hero: 1. Large Authentic Photograph + Identity */}
      <section className="bg-[#FBF9F5] border border-stone-200 rounded-3xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 bg-[#F5F2E8] p-6 sm:p-8 flex flex-col items-center justify-center border-b lg:border-b-0 lg:border-r border-stone-200">
            <figure className="w-full max-w-[360px] space-y-2.5">
              <div className="w-full aspect-[4/5] rounded-2xl overflow-hidden border border-stone-300 bg-white shadow-xs">
                {imgError || !legend.photoUrl ? (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-emerald-900">
                    <Landmark className="w-12 h-12 mb-2 opacity-70" />
                    <span className="text-sm font-semibold">{content.name}</span>
                  </div>
                ) : (
                  <img
                    src={legend.photoUrl}
                    alt={content.name}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                )}
              </div>
              <figcaption className="text-xs text-slate-600 text-center italic">
                {content.name}
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center space-y-4 bg-white">
            <div className="text-xs font-semibold tracking-widest uppercase text-emerald-800">
              {t.legendsSectionTitleEn}
            </div>
            <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-slate-900 leading-[1.15]">
              {content.name}
            </h1>
            <p className="text-base sm:text-lg font-semibold text-emerald-800">{content.title}</p>
            {content.eraOrLifespan && (
              <p className="text-xs sm:text-sm text-slate-500 font-medium border-t border-stone-100 pt-3">
                {content.eraOrLifespan}
              </p>
            )}
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed pt-1 max-w-prose">
              {content.shortIntro}
            </p>
          </div>
        </div>
      </section>

      {/* Editorial Biography Article Sections (Clean Whitespace & Hairline Dividers) */}
      <article className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-10 lg:p-12 space-y-10">
        {/* 2. Full Introduction and Background */}
        {content.fullBackground && (
          <section className="space-y-3 border-b border-stone-200 pb-8">
            <h2 className="font-editorial text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2.5">
              <BookOpen className="w-5 h-5 text-emerald-800 shrink-0" />
              <span>{t.bioBackgroundTitle}</span>
            </h2>
            <p className="text-base text-slate-800 leading-[1.8] max-w-prose whitespace-pre-wrap first-letter:text-4xl first-letter:font-editorial first-letter:font-bold first-letter:text-emerald-900 first-letter:float-left first-letter:mr-2.5 first-letter:leading-none">
              {content.fullBackground}
            </p>
          </section>
        )}

        {/* 3. Education and Career */}
        {content.educationAndCareer && (
          <section className="space-y-3 border-b border-stone-200 pb-8">
            <h2 className="font-editorial text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2.5">
              <GraduationCap className="w-5 h-5 text-emerald-800 shrink-0" />
              <span>{t.bioEducationCareerTitle}</span>
            </h2>
            <p className="text-base text-slate-800 leading-[1.8] max-w-prose whitespace-pre-wrap">
              {content.educationAndCareer}
            </p>
          </section>
        )}

        {/* 4. Major Achievements */}
        {content.majorAchievements.length > 0 && (
          <section className="space-y-4 border-b border-stone-200 pb-8">
            <h2 className="font-editorial text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2.5">
              <Award className="w-5 h-5 text-emerald-800 shrink-0" />
              <span>{t.bioMajorAchievementsTitle}</span>
            </h2>
            <ol className="space-y-3 max-w-3xl">
              {content.majorAchievements.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3.5 text-sm sm:text-base text-slate-800 leading-relaxed"
                >
                  <span className="font-mono-nums text-xs font-bold text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-lg px-2 py-1 mt-0.5 shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* 5. Contributions to Agriculture & 6. Contributions to Rural Development */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-b border-stone-200 pb-8">
          {content.agricultureContributions.length > 0 && (
            <section className="space-y-3">
              <h2 className="font-editorial text-xl font-bold text-slate-900 flex items-center gap-2.5">
                <Sprout className="w-5 h-5 text-emerald-800 shrink-0" />
                <span>{t.bioAgricultureContribTitle}</span>
              </h2>
              <ul className="space-y-2.5">
                {content.agricultureContributions.map((item, idx) => (
                  <li
                    key={idx}
                    className="text-sm sm:text-base text-slate-800 leading-relaxed flex items-start gap-2.5"
                  >
                    <span className="text-emerald-700 font-bold mt-0.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {content.ruralDevelopmentContributions.length > 0 && (
            <section className="space-y-3">
              <h2 className="font-editorial text-xl font-bold text-slate-900 flex items-center gap-2.5">
                <Home className="w-5 h-5 text-emerald-800 shrink-0" />
                <span>{t.bioRuralDevContribTitle}</span>
              </h2>
              <ul className="space-y-2.5">
                {content.ruralDevelopmentContributions.map((item, idx) => (
                  <li
                    key={idx}
                    className="text-sm sm:text-base text-slate-800 leading-relaxed flex items-start gap-2.5"
                  >
                    <span className="text-emerald-700 font-bold mt-0.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {/* 7. Important Schemes and Initiatives */}
        {content.schemesAndInitiatives.length > 0 && (
          <section className="space-y-4 border-b border-stone-200 pb-8">
            <h2 className="font-editorial text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2.5">
              <Landmark className="w-5 h-5 text-emerald-800 shrink-0" />
              <span>{t.bioSchemesInitiativesTitle}</span>
            </h2>
            <div className="space-y-3">
              {content.schemesAndInitiatives.map((scheme, idx) => (
                <div
                  key={idx}
                  className="bg-[#FBF9F5] border border-stone-200 rounded-xl p-4 sm:p-5 text-sm sm:text-base text-slate-800 leading-relaxed"
                >
                  {scheme}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 8. Timeline of Major Milestones */}
        {content.timeline.length > 0 && (
          <section className="space-y-5 border-b border-stone-200 pb-8">
            <h2 className="font-editorial text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2.5">
              <CalendarClock className="w-5 h-5 text-emerald-800 shrink-0" />
              <span>{t.bioTimelineTitle}</span>
            </h2>

            <div className="space-y-4">
              {content.timeline.map((event, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-5 pb-4 border-b border-stone-100 last:border-b-0 last:pb-0"
                >
                  <div className="sm:col-span-3">
                    <span className="font-mono-nums text-sm font-bold text-emerald-800">
                      {event.year}
                    </span>
                  </div>
                  <div className="sm:col-span-9 space-y-1">
                    <h3 className="text-base font-bold text-slate-900">{event.title}</h3>
                    {event.description && (
                      <p className="text-sm text-slate-700 leading-relaxed">{event.description}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 9. Legacy and Lessons for Future Generations */}
        {content.legacyAndLessons && (
          <section className="bg-[#F5F2E8] border-y border-stone-300 py-7 px-6 sm:px-8 rounded-2xl space-y-2.5">
            <h2 className="font-editorial text-xl sm:text-2xl font-bold text-slate-900">
              {t.bioLegacyLessonsTitle}
            </h2>
            <p className="text-base sm:text-lg font-editorial italic text-slate-800 leading-relaxed max-w-prose">
              {content.legacyAndLessons}
            </p>
          </section>
        )}

        {/* Sources and References Section */}
        {content.sources.length > 0 && (
          <section className="space-y-3 pt-2">
            <h2 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
              <ScrollText className="w-4 h-4 text-emerald-800 shrink-0" />
              <span>{t.bioSourcesTitle}</span>
            </h2>
            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600">
              {content.sources.map((src, idx) => (
                <li key={idx} className="leading-relaxed">
                  {idx + 1}. {src}
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>

      {/* Explore Other Great Contributors */}
      {otherLegends.length > 0 && (
        <section className="bg-[#FBF9F5] border border-stone-200 rounded-2xl p-6 space-y-4">
          <h3 className="font-editorial text-lg sm:text-xl font-bold text-slate-900">
            {t.otherLegendsHeading}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {otherLegends.map((item) => {
              const itemContent = item.translations[language];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectLegend(item)}
                  className="text-left bg-white hover:bg-emerald-50/60 border border-stone-200 hover:border-emerald-400 rounded-xl p-3.5 flex items-center gap-3 transition-colors"
                >
                  <img
                    src={item.photoUrl}
                    alt={itemContent.name}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-lg object-cover object-top shrink-0 border border-stone-200 bg-[#F5F2E8]"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                      {itemContent.name}
                    </div>
                    <div className="text-[11px] text-emerald-800 truncate">{itemContent.title}</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-emerald-700 shrink-0" />
                </button>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
