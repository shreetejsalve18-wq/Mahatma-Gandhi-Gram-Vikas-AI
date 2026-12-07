import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Newspaper, Video, X } from 'lucide-react';
import { LANGUAGE_NAMES, type TranslationDict } from '../i18n/translations';
import type { AdminNewsPost, AdminPostImage, Language } from '../types';

interface LatestUpdatesFeedProps {
  posts: AdminNewsPost[];
  t: TranslationDict;
}

const POST_LANG_ORDER: Language[] = ['mr', 'hi', 'en'];

function renderInlineBold(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-bold text-slate-900">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function renderArticleBody(rawText: string, accent: 'emerald' | 'sky' = 'emerald') {
  const paragraphs = rawText
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  return paragraphs.map((para, idx) => {
    const trimmed = para.trim();
    const isStandaloneQuote =
      (trimmed.startsWith('**"') && trimmed.endsWith('"**')) ||
      (trimmed.startsWith('"') && trimmed.endsWith('"'));

    if (isStandaloneQuote) {
      const cleanQuote = trimmed.replace(/^\*\*/, '').replace(/\*\*$/, '');
      return (
        <blockquote
          key={idx}
          className={`my-5 py-4 px-2 sm:px-6 border-y text-center text-base sm:text-lg font-semibold italic leading-relaxed ${
            accent === 'sky'
              ? 'border-sky-200/80 text-sky-950'
              : 'border-emerald-200/80 text-emerald-950'
          }`}
        >
          {cleanQuote}
        </blockquote>
      );
    }

    const lines = para.split('\n');
    return (
      <p key={idx} className="text-[15px] sm:text-base text-slate-800 leading-[1.8]">
        {lines.map((line, lIdx) => (
          <React.Fragment key={lIdx}>
            {renderInlineBold(line)}
            {lIdx < lines.length - 1 && <br />}
          </React.Fragment>
        ))}
      </p>
    );
  });
}

export const LatestUpdatesFeed: React.FC<LatestUpdatesFeedProps> = ({ posts, t }) => {
  const [postLangMap, setPostLangMap] = useState<Record<string, Language>>({});
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const [lightboxState, setLightboxState] = useState<{
    images: AdminPostImage[];
    index: number;
    postTitle: string;
  } | null>(null);

  useEffect(() => {
    if (!lightboxState) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setLightboxState(null);
      } else if (e.key === 'ArrowLeft') {
        setLightboxState((prev) =>
          prev && prev.images.length > 1
            ? { ...prev, index: (prev.index - 1 + prev.images.length) % prev.images.length }
            : prev
        );
      } else if (e.key === 'ArrowRight') {
        setLightboxState((prev) =>
          prev && prev.images.length > 1
            ? { ...prev, index: (prev.index + 1) % prev.images.length }
            : prev
        );
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxState]);

  function getSelectedLang(post: AdminNewsPost): Language {
    const chosen = postLangMap[post.id] || 'mr';
    if (post.translations?.[chosen]) return chosen;
    if (post.translations?.mr) return 'mr';
    if (post.translations?.hi) return 'hi';
    if (post.translations?.en) return 'en';
    return 'mr';
  }

  return (
    <section id="latest-updates" className="space-y-5">
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Newspaper className="w-5 h-5 text-emerald-700 shrink-0" />
          <span>{t.latestUpdatesHeading}</span>
        </h2>
        <p className="text-sm text-slate-600 mt-0.5">{t.latestUpdatesSub}</p>
      </div>

      {posts.length === 0 ? (
        <div className="bg-white border border-emerald-200 rounded-2xl p-8 text-center text-slate-600 text-sm">
          {t.noLatestUpdatesYet}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {posts.map((post) => {
            const publishDate = post.publishedAt || post.createdAt;
            const availableLangs = post.translations
              ? POST_LANG_ORDER.filter((lang) => Boolean(post.translations?.[lang]?.trim()))
              : [];
            const hasMultilingual = availableLangs.length > 0;
            const activeLang = getSelectedLang(post);
            const activeBodyText = hasMultilingual
              ? post.translations?.[activeLang] || post.description
              : post.description;
            const isInnovation = post.theme === 'innovation';
            const isFeatureArticle =
              hasMultilingual || isInnovation || activeBodyText.length > 420;
            const useSplitDocLayout =
              isInnovation && post.images.length === 1 && !post.videoUrl;

            return (
              <article
                key={post.id}
                className={`bg-white rounded-2xl overflow-hidden flex flex-col border ${
                  isInnovation ? 'border-sky-200' : 'border-emerald-200'
                } ${isFeatureArticle ? 'lg:col-span-2' : ''}`}
              >
                {/* News / Article Header */}
                <header
                  className={`px-5 sm:px-8 pt-6 pb-4 border-b space-y-3 ${
                    isInnovation
                      ? 'border-sky-100 bg-gradient-to-r from-sky-50/75 via-white to-emerald-50/40'
                      : 'border-emerald-100 bg-white'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500">
                      {post.label && (
                        <>
                          <span
                            className={`font-bold tracking-widest uppercase ${
                              isInnovation ? 'text-sky-900' : 'text-emerald-900'
                            }`}
                          >
                            {post.label}
                          </span>
                          <span aria-hidden="true">·</span>
                        </>
                      )}
                      <span
                        className={`font-semibold ${
                          isInnovation ? 'text-slate-900' : 'text-emerald-800'
                        }`}
                      >
                        {post.authorName}
                      </span>
                      <span aria-hidden="true">·</span>
                      <time dateTime={publishDate} className="tabular-nums">
                        {new Date(publishDate).toLocaleDateString(undefined, {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </time>
                      {post.images.length > 0 && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">
                            {post.images.length} {t.imagesCountLabel}
                          </span>
                        </>
                      )}
                      {post.videoUrl && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{t.videoIncludedLabel}</span>
                        </>
                      )}
                    </div>

                    {availableLangs.length > 1 && (
                      <div
                        className={`inline-flex items-center gap-1 p-1 rounded-xl self-start sm:self-auto border ${
                          isInnovation
                            ? 'bg-sky-50/80 border-sky-200'
                            : 'bg-emerald-50 border-emerald-200'
                        }`}
                        role="tablist"
                        aria-label="Article language"
                      >
                        {availableLangs.map((lang) => (
                          <button
                            key={lang}
                            type="button"
                            role="tab"
                            aria-selected={activeLang === lang}
                            onClick={() =>
                              setPostLangMap((prev) => ({ ...prev, [post.id]: lang }))
                            }
                            className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                              activeLang === lang
                                ? isInnovation
                                  ? 'bg-sky-900 text-white'
                                  : 'bg-emerald-700 text-white'
                                : 'text-slate-700 hover:bg-white/80'
                            }`}
                          >
                            {LANGUAGE_NAMES[lang]}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <h3
                    className={`font-bold text-slate-900 leading-snug text-balance ${
                      isFeatureArticle ? 'text-xl sm:text-2xl lg:text-[26px]' : 'text-lg sm:text-xl'
                    }`}
                  >
                    {post.title}
                  </h3>
                </header>

                {/* Split Archival Showcase for Single Portrait Innovation / Patent Document */}
                {useSplitDocLayout ? (
                  <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                    <div className="lg:col-span-5 bg-slate-50/80 border-b lg:border-b-0 lg:border-r border-sky-100 p-4 sm:p-6 flex flex-col justify-center">
                      {brokenImages[`${post.id}-0`] ? (
                        <div className="w-full py-12 px-6 rounded-xl border border-sky-200 bg-white text-center text-sm text-slate-600">
                          {post.title}
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            setLightboxState({
                              images: post.images,
                              index: 0,
                              postTitle: post.title,
                            })
                          }
                          className="group block w-full rounded-xl overflow-hidden border border-slate-200 bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 cursor-zoom-in"
                          aria-label={t.viewFullImageBtn}
                        >
                          <img
                            src={post.images[0].url}
                            alt={post.images[0].caption || post.title}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setBrokenImages((prev) => ({ ...prev, [`${post.id}-0`]: true }))
                            }
                            className="w-full h-auto max-h-[640px] object-contain mx-auto block bg-white"
                          />
                          <span className="w-full px-4 py-2.5 bg-[#FAFCF9] border-t border-slate-200 flex items-center justify-end gap-1.5 text-xs font-semibold text-sky-900 group-hover:text-sky-950 transition-colors">
                            <Maximize2 className="w-3.5 h-3.5 shrink-0" />
                            <span>{t.viewFullImageBtn}</span>
                          </span>
                        </button>
                      )}
                      {post.images[0].caption && (
                        <div className="mt-3 text-xs sm:text-sm font-medium text-slate-700 leading-snug">
                          {post.images[0].caption}
                        </div>
                      )}
                    </div>

                    <div
                      lang={hasMultilingual ? activeLang : undefined}
                      className="lg:col-span-7 px-5 sm:px-8 py-6 sm:py-8 flex flex-col justify-center"
                    >
                      <div className="max-w-prose space-y-4">
                        {renderArticleBody(activeBodyText, 'sky')}
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    {/* Single Image — Full Natural Proportions (Zero Cropping) + Lightbox */}
                    {post.images.length === 1 && (
                      <div className="bg-slate-50/80 border-b border-emerald-100">
                        <div className="p-3 sm:p-6 flex flex-col items-center">
                          {brokenImages[`${post.id}-0`] ? (
                            <div className="w-full max-w-3xl py-12 px-6 rounded-xl border border-emerald-200 bg-white text-center text-sm text-slate-600">
                              {post.title}
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() =>
                                setLightboxState({
                                  images: post.images,
                                  index: 0,
                                  postTitle: post.title,
                                })
                              }
                              className="group relative block w-full max-w-5xl rounded-xl overflow-hidden border border-slate-200 bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 cursor-zoom-in"
                              aria-label={t.viewFullImageBtn}
                            >
                              <img
                                src={post.images[0].url}
                                alt={post.images[0].caption || post.title}
                                referrerPolicy="no-referrer"
                                onError={() =>
                                  setBrokenImages((prev) => ({
                                    ...prev,
                                    [`${post.id}-0`]: true,
                                  }))
                                }
                                className="w-full h-auto max-h-[680px] object-contain mx-auto block bg-white"
                              />
                              <span className="mt-0 w-full px-4 py-2.5 bg-[#FAFCF9] border-t border-slate-200 flex items-center justify-end gap-1.5 text-xs font-semibold text-emerald-800 group-hover:text-emerald-950 transition-colors">
                                <Maximize2 className="w-3.5 h-3.5 shrink-0" />
                                <span>{t.viewFullImageBtn}</span>
                              </span>
                            </button>
                          )}
                        </div>
                        {post.images[0].caption && (
                          <div className="px-5 sm:px-8 py-2.5 text-xs sm:text-sm font-medium text-slate-700 bg-[#FAFCF9] border-t border-emerald-100">
                            {post.images[0].caption}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Multi-Image Gallery with Captions Below Each Image + Lightbox */}
                    {post.images.length > 1 && (
                      <div
                        className={`p-4 sm:p-6 border-b ${
                          isInnovation
                            ? 'bg-slate-50/70 border-sky-100'
                            : 'bg-[#FAFCF9] border-emerald-100'
                        }`}
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {post.images.map((img, idx) => (
                            <div
                              key={`${img.url}-${idx}`}
                              className={`border rounded-xl overflow-hidden bg-white flex flex-col ${
                                isInnovation ? 'border-sky-200' : 'border-emerald-200'
                              }`}
                            >
                              <button
                                type="button"
                                onClick={() =>
                                  setLightboxState({
                                    images: post.images,
                                    index: idx,
                                    postTitle: post.title,
                                  })
                                }
                                className="relative group block w-full bg-slate-50 overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 cursor-zoom-in"
                              >
                                <img
                                  src={img.url}
                                  alt={img.caption || `${post.title} - ${idx + 1}`}
                                  referrerPolicy="no-referrer"
                                  className="w-full h-72 sm:h-80 object-contain mx-auto block bg-white p-1"
                                />
                                <span
                                  className={`w-full px-3 py-2 bg-[#FAFCF9] border-t border-slate-200 flex items-center justify-end gap-1.5 text-xs font-semibold transition-colors ${
                                    isInnovation
                                      ? 'text-sky-900 group-hover:text-sky-950'
                                      : 'text-emerald-800 group-hover:text-emerald-950'
                                  }`}
                                >
                                  <Maximize2 className="w-3.5 h-3.5" />
                                  <span>{t.viewFullImageBtn}</span>
                                </span>
                              </button>
                              {img.caption && (
                                <div className="px-3.5 py-2.5 text-xs sm:text-sm text-slate-700 border-t border-slate-100 leading-snug">
                                  {img.caption}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Integrated Video Player with Video Title & Description */}
                    {post.videoUrl && (
                      <div className="bg-slate-950 border-b border-emerald-100">
                        <video
                          controls
                          playsInline
                          preload="metadata"
                          src={post.videoUrl}
                          className="w-full aspect-video object-contain bg-black"
                        />
                        {(post.videoTitle || post.videoDescription) && (
                          <div className="px-5 sm:px-8 py-3 bg-[#FAFCF9] border-t border-emerald-100 space-y-1">
                            {post.videoTitle && (
                              <div className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                                <Video className="w-4 h-4 text-emerald-700 shrink-0" />
                                <span>{post.videoTitle}</span>
                              </div>
                            )}
                            {post.videoDescription && (
                              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed whitespace-pre-wrap">
                                {post.videoDescription}
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    )}

                    {/* News / Article Body Text Below Media */}
                    {activeBodyText && (
                      <div
                        lang={hasMultilingual ? activeLang : undefined}
                        className={`px-5 sm:px-8 py-6 ${
                          isFeatureArticle
                            ? 'max-w-3xl mx-auto w-full space-y-4 sm:py-7'
                            : 'space-y-3'
                        }`}
                      >
                        {renderArticleBody(activeBodyText, isInnovation ? 'sky' : 'emerald')}
                      </div>
                    )}
                  </>
                )}
              </article>
            );
          })}
        </div>
      )}

      {/* Professional Full-Resolution Image Gallery / Lightbox Viewer */}
      {lightboxState && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 flex items-center justify-center p-3 sm:p-6"
          onClick={() => setLightboxState(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxState.postTitle}
        >
          <div
            className="max-w-6xl w-full bg-white rounded-2xl overflow-hidden border border-emerald-200 shadow-2xl flex flex-col max-h-[94vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 sm:px-6 py-3 border-b border-emerald-100 flex items-center justify-between gap-4 shrink-0">
              <div className="min-w-0">
                <div className="text-sm sm:text-base font-bold text-slate-900 truncate">
                  {lightboxState.postTitle}
                </div>
                <div className="text-xs text-slate-500 tabular-nums">
                  {lightboxState.index + 1} / {lightboxState.images.length}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setLightboxState(null)}
                aria-label={t.closeLightboxBtn}
                className="min-h-[38px] px-3.5 py-1.5 rounded-lg border border-slate-300 text-slate-700 text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-slate-50 shrink-0"
              >
                <X className="w-4 h-4" />
                <span>{t.closeLightboxBtn}</span>
              </button>
            </div>

            <div className="relative bg-slate-950 flex items-center justify-center overflow-auto p-2 sm:p-4 grow">
              <img
                src={lightboxState.images[lightboxState.index].url}
                alt={
                  lightboxState.images[lightboxState.index].caption || lightboxState.postTitle
                }
                referrerPolicy="no-referrer"
                className="max-h-[78vh] max-w-full w-auto h-auto object-contain rounded"
              />
              {lightboxState.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxState((prev) =>
                        prev
                          ? {
                              ...prev,
                              index:
                                (prev.index - 1 + prev.images.length) % prev.images.length,
                            }
                          : null
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 hover:bg-black/90 text-white flex items-center justify-center"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxState((prev) =>
                        prev
                          ? {
                              ...prev,
                              index: (prev.index + 1) % prev.images.length,
                            }
                          : null
                      )
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 hover:bg-black/90 text-white flex items-center justify-center"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {lightboxState.images.length > 1 && (
              <div className="px-4 py-2.5 bg-slate-50 border-t border-emerald-100 flex items-center gap-2 overflow-x-auto shrink-0">
                {lightboxState.images.map((thumb, idx) => (
                  <button
                    key={`${thumb.url}-thumb-${idx}`}
                    type="button"
                    onClick={() =>
                      setLightboxState((prev) => (prev ? { ...prev, index: idx } : null))
                    }
                    className={`w-16 h-12 rounded-lg overflow-hidden border-2 shrink-0 bg-white ${
                      idx === lightboxState.index
                        ? 'border-emerald-700'
                        : 'border-slate-200 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={thumb.url}
                      alt={thumb.caption || `${idx + 1}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                  </button>
                ))}
              </div>
            )}

            {lightboxState.images[lightboxState.index].caption && (
              <div className="px-5 py-3.5 bg-white border-t border-emerald-100 text-sm text-slate-800 shrink-0">
                {lightboxState.images[lightboxState.index].caption}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
