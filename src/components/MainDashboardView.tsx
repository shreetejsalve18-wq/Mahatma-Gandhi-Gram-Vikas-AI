import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CloudRain,
  ExternalLink,
  Film,
  FlaskConical,
  Landmark,
  MapPin,
  Megaphone,
  MessageSquare,
  MessageSquareWarning,
  Stethoscope,
  Video,
} from 'lucide-react';
import type { TranslationDict } from '../i18n/translations';
import type {
  AdminNewsPost,
  AnnouncementCategory,
  AnnouncementItem,
  FarmingMediaItem,
  FarmingVideoItem,
  Language,
  LegendProfile,
  VideoCategory,
} from '../types';
import { LatestUpdatesFeed } from './LatestUpdatesFeed';
import { LegendsGallerySection } from './LegendsGallerySection';

export type ActiveSection =
  | 'dashboard'
  | 'crop-profit'
  | 'discussions'
  | 'complaints'
  | 'legend-detail'
  | 'admin';

interface MainDashboardViewProps {
  adminPosts: AdminNewsPost[];
  announcements: AnnouncementItem[];
  media: FarmingMediaItem[];
  videos: FarmingVideoItem[];
  legends: LegendProfile[];
  aiUrl: string;
  totalPosts: number;
  totalComplaints: number;
  language: Language;
  t: TranslationDict;
  onLanguageChange: (lang: Language) => void;
  onNavigate: (section: ActiveSection) => void;
  onSelectLegend: (legend: LegendProfile) => void;
}

const VIDEO_CATEGORIES: VideoCategory[] = [
  'Crop Care',
  'Organic Farming',
  'Irrigation',
  'Fertilizers',
  'Pest Control',
  'Modern Farming',
];

export const MainDashboardView: React.FC<MainDashboardViewProps> = ({
  adminPosts,
  announcements,
  media,
  videos,
  legends,
  aiUrl,
  totalPosts,
  totalComplaints,
  language,
  t,
  onLanguageChange,
  onNavigate,
  onSelectLegend,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<'all' | AnnouncementCategory>('all');
  const [videoCategoryFilter, setVideoCategoryFilter] = useState<'all' | VideoCategory>('all');

  const filteredAnnouncements =
    categoryFilter === 'all'
      ? announcements
      : announcements.filter((a) => a.category === categoryFilter);

  const filteredVideos =
    videoCategoryFilter === 'all'
      ? videos
      : videos.filter((v) => v.category === videoCategoryFilter);

  const categoryText = (cat: AnnouncementCategory) => {
    if (cat === 'scheme') return t.categoryScheme;
    if (cat === 'education') return t.categoryEducation;
    return t.categoryAnnouncement;
  };

  const videoCategoryText = (cat: VideoCategory) => {
    switch (cat) {
      case 'Crop Care':
        return t.catCropCare;
      case 'Organic Farming':
        return t.catOrganicFarming;
      case 'Irrigation':
        return t.catIrrigation;
      case 'Fertilizers':
        return t.catFertilizers;
      case 'Pest Control':
        return t.catPestControl;
      case 'Modern Farming':
        return t.catModernFarming;
    }
  };

  return (
    <div className="space-y-10">
      {/* Hero Banner with Respectful Mahatma Gandhi Ji Photograph */}
      <section className="bg-white border border-emerald-200 rounded-3xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <p className="text-xs sm:text-sm font-semibold text-emerald-800 tracking-wide">
                {t.welcomeFarmer}
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.12]">
                {t.heroTitle}
              </h1>
              <p className="text-lg sm:text-xl font-semibold text-emerald-800">{t.heroSubtitle}</p>

              <blockquote className="pt-3 border-t border-emerald-100 text-slate-700 text-sm sm:text-base italic leading-relaxed max-w-2xl">
                “{t.gandhiQuote}”
                <footer className="not-italic font-semibold text-slate-900 mt-1.5 text-xs sm:text-sm">
                  {t.gandhiAttribution}
                </footer>
              </blockquote>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={aiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] px-6 py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-xl text-base transition-colors inline-flex items-center gap-2"
              >
                <Stethoscope className="w-5 h-5" />
                <span>{t.navPlantDoctor}</span>
                <ExternalLink className="w-4 h-4 opacity-90" />
              </a>
              <button
                type="button"
                onClick={() => onNavigate('discussions')}
                className="min-h-[48px] px-6 py-3 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 font-semibold rounded-xl text-base transition-colors inline-flex items-center gap-2"
              >
                <MessageSquare className="w-5 h-5" />
                <span>{t.navDiscussions}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#F5F2E8] border-t lg:border-t-0 lg:border-l border-emerald-100 p-6 sm:p-8 flex items-center justify-center">
            <div className="w-full max-w-[290px] rounded-2xl overflow-hidden border border-amber-900/15 bg-white shadow-sm">
              <img
                src="/assets/aistudio/Screenshot_from_2026-11-21_15-44-04_9b991a36.png"
                alt="Mahatma Gandhi Ji"
                referrerPolicy="no-referrer"
                className="w-full aspect-[4/5] object-cover object-top"
              />
              <div className="px-4 py-2.5 bg-white border-t border-amber-900/10 text-center">
                <span className="text-xs font-semibold text-slate-800">{t.gandhiAttribution}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three Main Sections — Large Farmer-Friendly Cards */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900">{t.threePillarsTitle}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* A. Public Discussion */}
          <button
            type="button"
            onClick={() => onNavigate('discussions')}
            className="group text-left bg-white hover:bg-emerald-50/40 border border-emerald-200 rounded-2xl p-6 flex flex-col justify-between gap-5 transition-colors"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
                <MessageSquare className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">{t.pillarDiscussionTitle}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{t.pillarDiscussionDesc}</p>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-emerald-100 text-sm font-semibold text-emerald-800">
              <span className="tabular-nums">
                {totalPosts} {t.totalPosts}
              </span>
              <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                <span>{t.openSection}</span>
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </button>

          {/* B. Farmer Complaints */}
          <button
            type="button"
            onClick={() => onNavigate('complaints')}
            className="group text-left bg-white hover:bg-emerald-50/40 border border-emerald-200 rounded-2xl p-6 flex flex-col justify-between gap-5 transition-colors"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
                <MessageSquareWarning className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">{t.pillarComplaintTitle}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{t.pillarComplaintDesc}</p>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-emerald-100 text-sm font-semibold text-emerald-800">
              <span className="tabular-nums">
                {totalComplaints} {t.statComplaints}
              </span>
              <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                <span>{t.openSection}</span>
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </button>

          {/* C. Plant Doctor AI (External Application — New Tab) */}
          <a
            href={aiUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group text-left bg-emerald-700 hover:bg-emerald-800 text-white border border-emerald-800 rounded-2xl p-6 flex flex-col justify-between gap-5 transition-colors"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-xl bg-white/15 text-white flex items-center justify-center">
                <Stethoscope className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">{t.pillarDoctorTitle}</h3>
              <p className="text-sm text-emerald-50 leading-relaxed">{t.pillarDoctorDesc}</p>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-emerald-600 text-sm font-semibold text-white">
              <span>{t.openExternalAiLabel}</span>
              <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                <span>{t.openSection}</span>
                <ExternalLink className="w-4 h-4" />
              </span>
            </div>
          </a>
        </div>
      </section>

      {/* Soil Doctor AI Card (External Application — New Tab) */}
      <section id="ai-soil-doctor">
        <a
          href="https://agromindai.lovable.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="group block bg-white hover:bg-emerald-50/40 border border-emerald-200 rounded-2xl overflow-hidden transition-colors"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
            <div className="md:col-span-4 lg:col-span-3 bg-emerald-50 border-b md:border-b-0 md:border-r border-emerald-100">
              <img
                src="/src/assets/images/soil_doctor_banner_1795511619095.jpg"
                alt={t.soilDoctorCardTitle}
                className="w-full h-44 md:h-full object-cover"
              />
            </div>
            <div className="md:col-span-8 lg:col-span-9 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-800">
                  <FlaskConical className="w-4 h-4" />
                  <span>{t.navSoilDoctor}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                  {t.soilDoctorCardTitle}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
                  {t.soilDoctorCardDesc}
                </p>
              </div>
              <span className="min-h-[48px] px-6 py-3 bg-emerald-700 group-hover:bg-emerald-800 text-white font-semibold rounded-xl text-sm sm:text-base transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0">
                <FlaskConical className="w-4 h-4" />
                <span>{t.openSoilDoctorBtn}</span>
                <ExternalLink className="w-4 h-4 opacity-90" />
              </span>
            </div>
          </div>
        </a>
      </section>

      {/* Crop Profit Calculator Card */}
      <section
        id="crop-profit-calculator"
        className="bg-white border border-emerald-200 rounded-2xl p-6 sm:p-7"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
              <Calculator className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h2 className="text-xl font-bold text-slate-900">{t.cropProfitTitle}</h2>
              <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
                {t.cropProfitDashboardDesc}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('crop-profit')}
            className="min-h-[48px] px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-xl text-sm transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
          >
            <Calculator className="w-4 h-4" />
            <span>{t.openCropProfitBtn}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Live Weather Radar (Zoom Earth) */}
      <section id="live-weather-radar" className="bg-white border border-emerald-200 rounded-2xl p-6 sm:p-7">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-sky-100 text-sky-800 flex items-center justify-center shrink-0">
              <CloudRain className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h2 className="text-xl font-bold text-slate-900">{t.liveWeatherRadarTitle}</h2>
              <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
                {t.liveWeatherRadarDesc}
              </p>
            </div>
          </div>

          <a
            href="https://zoom.earth/maps/radar/#view=20.686,77.038,6z/place=21.902995,98.10791"
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[48px] px-5 py-2.5 bg-sky-700 hover:bg-sky-800 text-white font-semibold rounded-xl text-sm transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
          >
            <CloudRain className="w-4 h-4" />
            <span>{t.openWeatherRadarBtn}</span>
            <ExternalLink className="w-4 h-4 opacity-90" />
          </a>
        </div>
      </section>

      {/* Google Maps Dashboard Option */}
      <section id="google-maps" className="bg-white border border-emerald-200 rounded-2xl p-6 sm:p-7">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
              <MapPin className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h2 className="text-xl font-bold text-slate-900">{t.navGoogleMaps}</h2>
              <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
                {t.googleMapsCardDesc}
              </p>
            </div>
          </div>

          <a
            href="https://www.google.com/maps"
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[48px] px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-xl text-sm transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
          >
            <MapPin className="w-4 h-4" />
            <span>{t.openGoogleMapsBtn}</span>
            <ExternalLink className="w-4 h-4 opacity-90" />
          </a>
        </div>
      </section>

      {/* Latest Updates / News & Posts Feed (Public) */}
      <LatestUpdatesFeed posts={adminPosts} t={t} />

      {/* Legends of Agriculture & Rural Development (Digital Museum Exhibition) */}
      <LegendsGallerySection
        legends={legends}
        language={language}
        t={t}
        onLanguageChange={onLanguageChange}
        onSelectLegend={onSelectLegend}
      />

      {/* Agricultural Announcements, Education & Government Schemes */}
      <section className="space-y-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">{t.announcementsHeading}</h2>
            <p className="text-sm text-slate-600 mt-0.5">{t.announcementsSub}</p>
          </div>
          <div className="flex flex-wrap gap-1 p-1 bg-emerald-50 border border-emerald-200 rounded-xl">
            {(
              [
                ['all', t.categoryAll],
                ['scheme', t.categoryScheme],
                ['education', t.categoryEducation],
                ['announcement', t.categoryAnnouncement],
              ] as const
            ).map(([cat, label]) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  categoryFilter === cat
                    ? 'bg-emerald-700 text-white'
                    : 'text-slate-700 hover:bg-emerald-100/70'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {filteredAnnouncements.length === 0 ? (
          <div className="bg-white border border-emerald-200 rounded-2xl p-8 text-center text-slate-600">
            {t.noAnnouncements}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredAnnouncements.map((item) => (
              <article
                key={item.id}
                className="bg-white border border-emerald-200 rounded-2xl p-5 sm:p-6 space-y-2.5"
              >
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800">
                  {item.category === 'scheme' ? (
                    <Landmark className="w-4 h-4" />
                  ) : item.category === 'education' ? (
                    <BookOpen className="w-4 h-4" />
                  ) : (
                    <Megaphone className="w-4 h-4" />
                  )}
                  <span>{categoryText(item.category)}</span>
                  <span className="text-slate-400" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-slate-500 font-normal tabular-nums">
                    {new Date(item.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Farming Videos Corner (MP4) */}
      <section id="farming-videos" className="space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
              <Video className="w-5 h-5 text-emerald-700" />
              <span>{t.farmingVideosTitle}</span>
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">{t.farmingVideosSub}</p>
          </div>

          <div className="flex flex-wrap gap-1 p-1 bg-emerald-50 border border-emerald-200 rounded-xl">
            <button
              type="button"
              onClick={() => setVideoCategoryFilter('all')}
              className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                videoCategoryFilter === 'all'
                  ? 'bg-emerald-700 text-white'
                  : 'text-slate-700 hover:bg-emerald-100/70'
              }`}
            >
              {t.categoryAll}
            </button>
            {VIDEO_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setVideoCategoryFilter(cat)}
                className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  videoCategoryFilter === cat
                    ? 'bg-emerald-700 text-white'
                    : 'text-slate-700 hover:bg-emerald-100/70'
                }`}
              >
                {videoCategoryText(cat)}
              </button>
            ))}
          </div>
        </div>

        {filteredVideos.length === 0 ? (
          <div className="bg-white border border-emerald-200 rounded-2xl p-8 text-center text-slate-600">
            {t.noVideosYet}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredVideos.map((v) => (
              <article
                key={v.id}
                className="bg-white border border-emerald-200 rounded-2xl overflow-hidden flex flex-col"
              >
                <div className="bg-black aspect-video overflow-hidden">
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    src={v.videoUrl}
                    className="w-full h-full object-contain bg-black"
                  />
                </div>
                <div className="p-5 space-y-2 flex-1 flex flex-col">
                  <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-600">
                    <span className="font-semibold text-emerald-800">
                      {videoCategoryText(v.category)}
                    </span>
                    <span className="text-slate-400" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-medium text-slate-800">{v.cropName}</span>
                    <span className="text-slate-400" aria-hidden="true">
                      ·
                    </span>
                    <span className="tabular-nums text-slate-500">
                      {new Date(v.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                    {v.title}
                  </h3>
                  {v.description && (
                    <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-wrap">
                      {v.description}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Farming Videos & Images */}
      <section className="space-y-5">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Film className="w-5 h-5 text-emerald-700" />
            <span>{t.mediaHeading}</span>
          </h2>
          <p className="text-sm text-slate-600 mt-0.5">{t.mediaSub}</p>
        </div>

        {media.length === 0 ? (
          <div className="bg-white border border-emerald-200 rounded-2xl p-8 text-center text-slate-600">
            {t.noMedia}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {media.map((m) => (
              <article
                key={m.id}
                className="bg-white border border-emerald-200 rounded-2xl overflow-hidden flex flex-col"
              >
                <div className="bg-emerald-50 aspect-[4/3] overflow-hidden">
                  {m.mediaType === 'video' ? (
                    <video
                      controls
                      src={m.mediaUrl}
                      className="w-full h-full object-cover bg-black"
                    />
                  ) : (
                    <img
                      src={m.mediaUrl}
                      alt={m.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
                <div className="p-5 space-y-1.5">
                  <h3 className="text-base font-bold text-slate-900">{m.title}</h3>
                  {m.description && (
                    <p className="text-sm text-slate-600 leading-relaxed">{m.description}</p>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
