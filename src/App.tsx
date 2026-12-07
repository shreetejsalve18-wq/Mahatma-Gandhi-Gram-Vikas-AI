import React, { useCallback, useEffect, useState } from 'react';
import { signOut } from 'firebase/auth';
import {
  BookOpen,
  Calculator,
  FlaskConical,
  Home,
  LogIn,
  LogOut,
  MapPin,
  MessageSquare,
  MessageSquareWarning,
  ShieldCheck,
  Sprout,
  Stethoscope,
  User,
} from 'lucide-react';
import { AuthModal, ProfileCompleteModal } from './components/AuthModal';
import { CaptchaGate } from './components/CaptchaGate';
import { ComplaintsView } from './components/ComplaintsView';
import { CropProfitView } from './components/CropProfitView';
import { DiscussionsView } from './components/DiscussionsView';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LegendBiographyView } from './components/LegendBiographyView';
import { type ActiveSection, MainDashboardView } from './components/MainDashboardView';
import { AdminDashboardView } from './components/AdminDashboardView';
import { LANGUAGE_NAMES, TRANSLATIONS } from './i18n/translations';
import { auth } from './lib/firebase';
import type {
  AdminNewsPost,
  AnnouncementItem,
  DiscussionPost,
  DiscussionTotals,
  FarmerComplaint,
  FarmingMediaItem,
  FarmingVideoItem,
  Language,
  LegendProfile,
  UserProfile,
} from './types';

const LANG_STORAGE_KEY = 'gramvikas_lang';
const DEFAULT_AI_URL = 'https://gemini.google.com/';

function getInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'mr' || saved === 'hi' || saved === 'en') return saved;
  } catch {
    // Ignore storage errors
  }
  return 'mr'; // Default language: Marathi
}

function GramvikasApp() {
  const [captchaVerified, setCaptchaVerified] = useState(false);
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const [activeSection, setActiveSection] = useState<ActiveSection>('dashboard');

  // Auth token kept strictly in JS memory
  const [token, setToken] = useState<string | null>(null);
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authInitialTab, setAuthInitialTab] = useState<'login' | 'register' | 'admin'>('login');
  const [profileModalOpen, setProfileModalOpen] = useState(false);

  // Live data states
  const [posts, setPosts] = useState<DiscussionPost[]>([]);
  const [discussionTotals, setDiscussionTotals] = useState<DiscussionTotals>({
    totalPosts: 0,
    totalComments: 0,
    totalReplies: 0,
  });
  const [complaints, setComplaints] = useState<FarmerComplaint[]>([]);
  const [adminPosts, setAdminPosts] = useState<AdminNewsPost[]>([]);
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>([]);
  const [media, setMedia] = useState<FarmingMediaItem[]>([]);
  const [videos, setVideos] = useState<FarmingVideoItem[]>([]);
  const [legends, setLegends] = useState<LegendProfile[]>([]);
  const [selectedLegendId, setSelectedLegendId] = useState<string | null>(null);
  const [aiUrl, setAiUrl] = useState<string>(DEFAULT_AI_URL);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  const t = TRANSLATIONS[language];

  const fetchPosts = useCallback(async () => {
    try {
      const res = await fetch('/api/posts');
      const data = await res.json();
      if (Array.isArray(data.posts)) setPosts(data.posts);
      if (data.totals) setDiscussionTotals(data.totals);
    } catch {
      // Keep previous state
    }
  }, []);

  const fetchComplaints = useCallback(async () => {
    try {
      const res = await fetch('/api/complaints');
      const data = await res.json();
      if (Array.isArray(data.complaints)) setComplaints(data.complaints);
    } catch {
      // Keep previous state
    }
  }, []);

  const fetchAnnouncements = useCallback(async () => {
    try {
      const res = await fetch('/api/announcements');
      const data = await res.json();
      if (Array.isArray(data.announcements)) setAnnouncements(data.announcements);
    } catch {
      // Keep previous state
    }
  }, []);

  const fetchMedia = useCallback(async () => {
    try {
      const res = await fetch('/api/media');
      const data = await res.json();
      if (Array.isArray(data.media)) setMedia(data.media);
    } catch {
      // Keep previous state
    }
  }, []);

  const fetchVideos = useCallback(async () => {
    try {
      const res = await fetch('/api/videos');
      const data = await res.json();
      if (Array.isArray(data.videos)) setVideos(data.videos);
    } catch {
      // Keep previous state
    }
  }, []);

  const fetchLegends = useCallback(async () => {
    try {
      const res = await fetch('/api/legends');
      const data = await res.json();
      if (Array.isArray(data.legends)) setLegends(data.legends);
    } catch {
      // Keep previous state
    }
  }, []);

  const fetchAiLink = useCallback(async () => {
    try {
      const res = await fetch('/api/ai-link');
      const data = await res.json();
      if (typeof data.url === 'string' && /^https?:\/\//i.test(data.url)) {
        setAiUrl(data.url);
      }
    } catch {
      // Keep previous or default external AI URL
    }
  }, []);

  const fetchAdminPosts = useCallback(async () => {
    try {
      const res = await fetch('/api/admin-posts');
      const data = await res.json();
      if (Array.isArray(data.posts)) setAdminPosts(data.posts);
    } catch {
      // Keep previous state
    }
  }, []);

  const refreshAll = useCallback(() => {
    void fetchPosts();
    void fetchComplaints();
    void fetchAdminPosts();
    void fetchAnnouncements();
    void fetchMedia();
    void fetchVideos();
    void fetchLegends();
    void fetchAiLink();
  }, [
    fetchPosts,
    fetchComplaints,
    fetchAdminPosts,
    fetchAnnouncements,
    fetchMedia,
    fetchVideos,
    fetchLegends,
    fetchAiLink,
  ]);

  useEffect(() => {
    refreshAll();
    const events = new EventSource('/api/events');
    events.addEventListener('posts_updated', () => void fetchPosts());
    events.addEventListener('complaints_updated', () => void fetchComplaints());
    events.addEventListener('admin_posts_updated', () => void fetchAdminPosts());
    events.addEventListener('announcements_updated', () => void fetchAnnouncements());
    events.addEventListener('media_updated', () => void fetchMedia());
    events.addEventListener('videos_updated', () => void fetchVideos());
    events.addEventListener('legends_updated', () => void fetchLegends());
    events.addEventListener('ai_link_updated', () => void fetchAiLink());
    return () => events.close();
  }, [
    refreshAll,
    fetchPosts,
    fetchComplaints,
    fetchAdminPosts,
    fetchAnnouncements,
    fetchMedia,
    fetchVideos,
    fetchLegends,
    fetchAiLink,
  ]);

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  function handleLanguageChange(nextLang: Language) {
    setLanguage(nextLang);
    document.documentElement.lang = nextLang;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage errors
    }
    if (token && currentUser) {
      fetch('/api/auth/profile', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ preferredLanguage: nextLang }),
      })
        .then((r) => r.json())
        .then((data) => {
          if (data.user) setCurrentUser(data.user);
        })
        .catch(() => {});
    }
  }

  function handleAuthenticated(newToken: string, user: UserProfile) {
    setToken(newToken);
    setCurrentUser(user);
    if (user.preferredLanguage && user.preferredLanguage !== language) {
      handleLanguageChange(user.preferredLanguage);
    }
    if (user.role === 'admin') {
      setActiveSection('admin');
    } else if (!user.village || !user.district || !user.state) {
      setProfileModalOpen(true);
    }
  }

  async function handleLogout() {
    setToken(null);
    setCurrentUser(null);
    if (activeSection === 'admin') {
      setActiveSection('dashboard');
    }
    try {
      await signOut(auth);
    } catch {
      // Ignore if signed in with password
    }
  }

  const selectedLegend = legends.find((l) => l.id === selectedLegendId) || null;

  function handleOpenLegend(legend: LegendProfile) {
    setSelectedLegendId(legend.id);
    setActiveSection('legend-detail');
  }

  function handleJumpToLegendsSection() {
    setActiveSection('dashboard');
    setTimeout(() => {
      document.getElementById('legends-of-agriculture')?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  }

  const navItems: Array<{
    id: ActiveSection | 'soil-doctor' | 'plant-doctor' | 'google-maps' | 'legends-anchor';
    label: string;
    icon: React.ReactNode;
    externalHref?: string;
    onClickOverride?: () => void;
  }> = [
    { id: 'dashboard', label: t.navDashboard, icon: <Home className="w-4 h-4" /> },
    {
      id: 'legends-anchor',
      label: t.navLegends,
      icon: <BookOpen className="w-4 h-4" />,
      onClickOverride: handleJumpToLegendsSection,
    },
    { id: 'discussions', label: t.navDiscussions, icon: <MessageSquare className="w-4 h-4" /> },
    { id: 'complaints', label: t.navComplaints, icon: <MessageSquareWarning className="w-4 h-4" /> },
    { id: 'crop-profit', label: t.navCropProfit, icon: <Calculator className="w-4 h-4" /> },
    {
      id: 'soil-doctor',
      label: t.navSoilDoctor,
      icon: <FlaskConical className="w-4 h-4" />,
      externalHref: 'https://agromindai.lovable.app/',
    },
    {
      id: 'plant-doctor',
      label: t.navPlantDoctor,
      icon: <Stethoscope className="w-4 h-4" />,
      externalHref: aiUrl,
    },
    {
      id: 'google-maps',
      label: t.navGoogleMaps,
      icon: <MapPin className="w-4 h-4" />,
      externalHref: 'https://www.google.com/maps',
    },
  ];

  if (currentUser?.role === 'admin') {
    navItems.push({
      id: 'admin',
      label: t.navAdmin,
      icon: <ShieldCheck className="w-4 h-4" />,
    });
  }

  const needsProfileCompletion =
    Boolean(currentUser) &&
    currentUser?.role === 'farmer' &&
    (!currentUser?.village || !currentUser?.district || !currentUser?.state);

  if (!captchaVerified) {
    return (
      <CaptchaGate
        language={language}
        t={t}
        onLanguageChange={handleLanguageChange}
        onVerified={() => setCaptchaVerified(true)}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFCF9] text-slate-900 pb-20 md:pb-0 print:pb-0">
      {mapsQuotaExceeded && (
        <div className="no-print bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      {/* Top Bar (Strict 3-Zone Single-Row Contract) */}
      <header className="no-print sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-emerald-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-6">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => setActiveSection('dashboard')}
            className="flex items-center gap-2 text-left whitespace-nowrap shrink-0"
          >
            <span className="w-8 h-8 rounded-lg bg-emerald-700 text-white flex items-center justify-center shrink-0">
              <Sprout className="w-4 h-4" />
            </span>
            <span className="text-sm sm:text-base font-extrabold tracking-tight text-slate-900 truncate max-w-[170px] sm:max-w-none">
              {t.brandName}
            </span>
          </button>

          {/* Zone 2: Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-3 lg:gap-4 text-xs lg:text-sm font-semibold text-slate-600">
            {navItems.map((item) =>
              item.externalHref ? (
                <a
                  key={item.id}
                  href={item.externalHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 border-transparent hover:text-emerald-800 inline-flex items-center gap-1.5"
                >
                  {item.id === 'soil-doctor' && (
                    <span className="text-emerald-700">{item.icon}</span>
                  )}
                  <span>{item.label}</span>
                </a>
              ) : (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    item.onClickOverride
                      ? item.onClickOverride()
                      : setActiveSection(item.id as ActiveSection)
                  }
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                    activeSection === item.id ||
                    (item.id === 'legends-anchor' && activeSection === 'legend-detail')
                      ? 'text-emerald-800 border-emerald-700'
                      : 'border-transparent hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              )
            )}
          </nav>

          {/* Zone 3: Language Selector + Primary Auth Control */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div
              className="flex items-center bg-emerald-50 border border-emerald-200 rounded-lg p-0.5"
              role="group"
              aria-label="Language"
            >
              {(['mr', 'hi', 'en'] as Language[]).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => handleLanguageChange(lang)}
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

            {currentUser ? (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setProfileModalOpen(true)}
                  className="min-h-[38px] px-2.5 sm:px-3 py-1.5 rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-900 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap"
                >
                  <User className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline max-w-[110px] truncate">{currentUser.name}</span>
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="min-h-[38px] px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-semibold inline-flex items-center gap-1 whitespace-nowrap"
                  aria-label={t.logoutBtn}
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span className="hidden lg:inline">{t.logoutBtn}</span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setAuthInitialTab('login');
                  setAuthModalOpen(true);
                }}
                className="min-h-[38px] px-3 sm:px-4 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-semibold rounded-lg transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>{t.loginBtn}</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="grow max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {activeSection === 'dashboard' && (
          <MainDashboardView
            adminPosts={adminPosts}
            announcements={announcements}
            media={media}
            videos={videos}
            legends={legends}
            aiUrl={aiUrl}
            totalPosts={discussionTotals.totalPosts}
            totalComplaints={complaints.length}
            language={language}
            t={t}
            onLanguageChange={handleLanguageChange}
            onNavigate={setActiveSection}
            onSelectLegend={handleOpenLegend}
          />
        )}

        {activeSection === 'legend-detail' && selectedLegend && (
          <LegendBiographyView
            legend={selectedLegend}
            allLegends={legends}
            language={language}
            t={t}
            onLanguageChange={handleLanguageChange}
            onBack={handleJumpToLegendsSection}
            onSelectLegend={handleOpenLegend}
          />
        )}

        {activeSection === 'discussions' && (
          <DiscussionsView
            posts={posts}
            totals={discussionTotals}
            currentUser={currentUser}
            token={token}
            t={t}
            onRequireLogin={() => {
              setAuthInitialTab('login');
              setAuthModalOpen(true);
            }}
            onRefresh={() => void fetchPosts()}
          />
        )}

        {activeSection === 'complaints' && (
          <ComplaintsView
            complaints={complaints}
            currentUser={currentUser}
            token={token}
            t={t}
            onRequireLogin={() => {
              setAuthInitialTab('login');
              setAuthModalOpen(true);
            }}
            onRefresh={() => void fetchComplaints()}
          />
        )}

        {activeSection === 'crop-profit' && (
          <CropProfitView
            language={language}
            t={t}
            currentUser={currentUser}
            token={token}
            onLanguageChange={handleLanguageChange}
            onRequireLogin={() => {
              setAuthInitialTab('login');
              setAuthModalOpen(true);
            }}
          />
        )}

        {activeSection === 'admin' && currentUser?.role === 'admin' && token && (
          <AdminDashboardView
            token={token}
            complaints={complaints}
            posts={posts}
            announcements={announcements}
            media={media}
            videos={videos}
            aiUrl={aiUrl}
            language={language}
            t={t}
            onRefreshAll={refreshAll}
          />
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="no-print border-t border-emerald-100 bg-white py-5 px-4 sm:px-6 text-center text-xs text-slate-600">
        <div className="max-w-7xl mx-auto space-y-2">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
            <span className="font-semibold text-slate-800">{t.brandName}</span>
            <span>{t.tagline}</span>
            {!currentUser && (
              <button
                type="button"
                onClick={() => {
                  setAuthInitialTab('admin');
                  setAuthModalOpen(true);
                }}
                className="text-emerald-800 hover:underline font-semibold"
              >
                {t.tabAdminLogin}
              </button>
            )}
          </div>
          <div className="pt-2 border-t border-emerald-50 text-center font-medium text-slate-700">
            Powered by Shreetej Salve
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Tab Navigation (Thumb Zone, <= 15% Viewport Height) */}
      <nav
        className="no-print md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-emerald-200 grid"
        style={{ gridTemplateColumns: `repeat(${navItems.length}, minmax(0, 1fr))` }}
      >
        {navItems.map((item) => {
          const active =
            activeSection === item.id ||
            (item.id === 'legends-anchor' && activeSection === 'legend-detail');
          if (item.externalHref) {
            return (
              <a
                key={item.id}
                href={item.externalHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[56px] py-1.5 px-1 flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition-colors text-emerald-800 hover:bg-emerald-50/70"
              >
                {item.icon}
                <span className="truncate max-w-full">{item.label}</span>
              </a>
            );
          }
          return (
            <button
              key={item.id}
              type="button"
              onClick={() =>
                item.onClickOverride
                  ? item.onClickOverride()
                  : setActiveSection(item.id as ActiveSection)
              }
              className={`min-h-[56px] py-1.5 px-1 flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition-colors ${
                active ? 'text-emerald-800 bg-emerald-50/70' : 'text-slate-600'
              }`}
            >
              {item.icon}
              <span className="truncate max-w-full">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Modals */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialTab={authInitialTab}
        language={language}
        t={t}
        onAuthenticated={handleAuthenticated}
      />

      {(profileModalOpen || needsProfileCompletion) && currentUser && token && (
        <ProfileCompleteModal
          user={currentUser}
          token={token}
          language={language}
          t={t}
          onUpdated={(updated) => setCurrentUser(updated)}
          onClose={needsProfileCompletion ? undefined : () => setProfileModalOpen(false)}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <GramvikasApp />
    </ErrorBoundary>
  );
}
