import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  CloudRain,
  Edit3,
  ExternalLink,
  FileText,
  Film,
  Link2,
  MapPin,
  Megaphone,
  MessageSquareWarning,
  Newspaper,
  ShieldCheck,
  Trash2,
  Upload,
  Users,
  Video,
} from 'lucide-react';
import type { TranslationDict } from '../i18n/translations';
import type {
  AdminOverviewStats,
  AnnouncementCategory,
  AnnouncementItem,
  ComplaintStatus,
  DiscussionPost,
  FarmerComplaint,
  FarmingMediaItem,
  FarmingVideoItem,
  Language,
  UserProfile,
  VideoCategory,
} from '../types';
import { AdminLegendsManager } from './AdminLegendsManager';
import { AdminPostsManager } from './AdminPostsManager';
import { AdminUserLocationsMap } from './AdminUserLocationsMap';

interface AdminDashboardViewProps {
  token: string;
  complaints: FarmerComplaint[];
  posts: DiscussionPost[];
  announcements: AnnouncementItem[];
  media: FarmingMediaItem[];
  videos: FarmingVideoItem[];
  aiUrl: string;
  language: Language;
  t: TranslationDict;
  onRefreshAll: () => void;
}

const VIDEO_CATEGORIES: VideoCategory[] = [
  'Crop Care',
  'Organic Farming',
  'Irrigation',
  'Fertilizers',
  'Pest Control',
  'Modern Farming',
];

export const AdminDashboardView: React.FC<AdminDashboardViewProps> = ({
  token,
  complaints,
  posts,
  announcements,
  media,
  videos,
  aiUrl,
  language,
  t,
  onRefreshAll,
}) => {
  const [activeTab, setActiveTab] = useState<
    | 'complaints'
    | 'manage-posts'
    | 'announcements'
    | 'videos'
    | 'media'
    | 'ai-link'
    | 'discussions'
    | 'users'
    | 'user-locations'
    | 'legends'
  >('complaints');
  const [stats, setStats] = useState<AdminOverviewStats | null>(null);
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [error, setError] = useState('');

  // Complaint status edits
  const [statusEdits, setStatusEdits] = useState<Record<string, ComplaintStatus>>({});
  const [noteEdits, setNoteEdits] = useState<Record<string, string>>({});

  // Announcement form (create or edit)
  const [editingAnnId, setEditingAnnId] = useState<string | null>(null);
  const [annCategory, setAnnCategory] = useState<AnnouncementCategory>('announcement');
  const [annTitle, setAnnTitle] = useState('');
  const [annBody, setAnnBody] = useState('');

  // Farming MP4 Video form (create or edit)
  const [editingVideoId, setEditingVideoId] = useState<string | null>(null);
  const [videoTitle, setVideoTitle] = useState('');
  const [videoDesc, setVideoDesc] = useState('');
  const [videoCropName, setVideoCropName] = useState('');
  const [videoCategory, setVideoCategory] = useState<VideoCategory>('Crop Care');
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [videoInputKey, setVideoInputKey] = useState(0);
  const [savingVideo, setSavingVideo] = useState(false);

  // Media upload form
  const [mediaTitle, setMediaTitle] = useState('');
  const [mediaDesc, setMediaDesc] = useState('');
  const [mediaFile, setMediaFile] = useState<File | null>(null);
  const [uploadingMedia, setUploadingMedia] = useState(false);

  // External AI link form
  const [aiLinkInput, setAiLinkInput] = useState(aiUrl);
  const [aiLinkUpdatedAt, setAiLinkUpdatedAt] = useState<string | null>(null);
  const [savingAiLink, setSavingAiLink] = useState(false);
  const [aiLinkStatus, setAiLinkStatus] = useState('');

  useEffect(() => {
    setAiLinkInput(aiUrl);
  }, [aiUrl]);

  async function loadAdminOverview() {
    try {
      const [overviewRes, aiRes] = await Promise.all([
        fetch('/api/admin/overview', {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch('/api/ai-link'),
      ]);
      const data = await overviewRes.json();
      if (!overviewRes.ok) throw new Error(data.error || 'Failed to load admin overview');
      setStats(data.stats);
      setUsers(data.users || []);

      if (aiRes.ok) {
        const aiData = await aiRes.json();
        if (typeof aiData.url === 'string') setAiLinkInput(aiData.url);
        if (aiData.updatedAt) setAiLinkUpdatedAt(aiData.updatedAt);
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Admin load error');
    }
  }

  useEffect(() => {
    void loadAdminOverview();
  }, [token, complaints.length, posts.length, announcements.length, media.length]);

  async function handleUpdateComplaint(complaint: FarmerComplaint) {
    setError('');
    const nextStatus = statusEdits[complaint.id] || complaint.status;
    const nextNote = noteEdits[complaint.id] ?? complaint.adminNote ?? '';
    const res = await fetch(`/api/complaints/${complaint.id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status: nextStatus, adminNote: nextNote }),
    });
    if (!res.ok) {
      const data = await res.json();
      setError(data.error || 'Update failed');
      return;
    }
    onRefreshAll();
  }

  async function handleDeleteComplaint(id: string) {
    await fetch(`/api/complaints/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    onRefreshAll();
  }

  async function handleSaveAnnouncement(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    const url = editingAnnId ? `/api/announcements/${editingAnnId}` : '/api/announcements';
    const method = editingAnnId ? 'PATCH' : 'POST';
    const res = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ category: annCategory, title: annTitle, body: annBody }),
    });
    if (!res.ok) {
      const data = await res.json();
      setError(data.error || 'Failed to save announcement');
      return;
    }
    setEditingAnnId(null);
    setAnnTitle('');
    setAnnBody('');
    setAnnCategory('announcement');
    onRefreshAll();
  }

  async function handleDeleteAnnouncement(id: string) {
    await fetch(`/api/announcements/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    onRefreshAll();
  }

  async function handleUploadMedia(e: React.FormEvent) {
    e.preventDefault();
    if (!mediaFile) return;
    setError('');
    setUploadingMedia(true);
    try {
      const formData = new FormData();
      formData.append('file', mediaFile);
      const upRes = await fetch('/api/upload', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      const upData = await upRes.json();
      if (!upRes.ok) throw new Error(upData.error || 'Upload failed');

      const medRes = await fetch('/api/media', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: mediaTitle,
          description: mediaDesc,
          mediaType: upData.mediaType,
          mediaUrl: upData.url,
        }),
      });
      const medData = await medRes.json();
      if (!medRes.ok) throw new Error(medData.error || 'Failed to publish media');

      setMediaTitle('');
      setMediaDesc('');
      setMediaFile(null);
      onRefreshAll();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Media upload error');
    } finally {
      setUploadingMedia(false);
    }
  }

  async function handleDeleteMedia(id: string) {
    await fetch(`/api/media/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    onRefreshAll();
  }

  async function handleDeletePost(id: string) {
    await fetch(`/api/posts/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    onRefreshAll();
  }

  async function handleDeleteComment(id: string) {
    await fetch(`/api/comments/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    onRefreshAll();
  }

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

  function resetVideoForm() {
    setEditingVideoId(null);
    setVideoTitle('');
    setVideoDesc('');
    setVideoCropName('');
    setVideoCategory('Crop Care');
    setVideoFile(null);
    setVideoInputKey((k) => k + 1);
  }

  async function handleSaveVideo(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSavingVideo(true);
    try {
      if (editingVideoId) {
        const res = await fetch(`/api/videos/${editingVideoId}`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            title: videoTitle,
            description: videoDesc,
            cropName: videoCropName,
            category: videoCategory,
          }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to update video');
      } else {
        if (!videoFile) {
          throw new Error('Please choose an MP4 video file.');
        }
        const formData = new FormData();
        formData.append('video', videoFile);
        const upRes = await fetch('/api/upload-video', {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` },
          body: formData,
        });
        const upData = await upRes.json();
        if (!upRes.ok) throw new Error(upData.error || 'MP4 upload failed');

        const vidRes = await fetch('/api/videos', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            title: videoTitle,
            description: videoDesc,
            cropName: videoCropName,
            category: videoCategory,
            videoUrl: upData.url,
          }),
        });
        const vidData = await vidRes.json();
        if (!vidRes.ok) throw new Error(vidData.error || 'Failed to publish farming video');
      }

      resetVideoForm();
      onRefreshAll();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Video save error');
    } finally {
      setSavingVideo(false);
    }
  }

  async function handleDeleteVideo(id: string) {
    setError('');
    const res = await fetch(`/api/videos/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error || 'Failed to delete video');
      return;
    }
    if (editingVideoId === id) {
      resetVideoForm();
    }
    onRefreshAll();
  }

  async function handleSaveOrUpdateAiLink(mode: 'save' | 'update') {
    setError('');
    setAiLinkStatus('');
    setSavingAiLink(true);
    try {
      const res = await fetch('/api/ai-link', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ url: aiLinkInput.trim() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save AI link');
      setAiLinkInput(data.url);
      if (data.updatedAt) setAiLinkUpdatedAt(data.updatedAt);
      setAiLinkStatus(mode === 'save' ? t.aiLinkSavedMsg : t.aiLinkUpdatedMsg);
      onRefreshAll();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unable to update AI link');
    } finally {
      setSavingAiLink(false);
    }
  }

  return (
    <div className="space-y-8">
      {/* Admin Header */}
      <div className="border-b border-emerald-100 pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-emerald-800 text-sm font-semibold mb-1">
            <ShieldCheck className="w-5 h-5" />
            <span>{t.roleAdminLabel}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">{t.adminTitle}</h2>
          <p className="text-sm sm:text-base text-slate-600 mt-1">{t.adminSubtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <a
            href="https://www.google.com/maps"
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] px-4 py-2 bg-white hover:bg-emerald-50 text-emerald-900 border border-emerald-300 font-semibold rounded-xl text-sm transition-colors inline-flex items-center gap-2 whitespace-nowrap"
          >
            <MapPin className="w-4 h-4 text-emerald-700" />
            <span>{t.navGoogleMaps}</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-80" />
          </a>
        </div>
      </div>

      {/* Live Weather Radar (Zoom Earth) Section in Admin Dashboard */}
      <section className="bg-white border border-emerald-200 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-sky-100 text-sky-800 flex items-center justify-center shrink-0">
            <CloudRain className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900">{t.liveWeatherRadarTitle}</h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">{t.liveWeatherRadarDesc}</p>
          </div>
        </div>
        <a
          href="https://zoom.earth/maps/radar/#view=20.686,77.038,6z/place=21.902995,98.10791"
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[44px] px-5 py-2 bg-sky-700 hover:bg-sky-800 text-white font-semibold rounded-xl text-sm transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
        >
          <CloudRain className="w-4 h-4" />
          <span>{t.openWeatherRadarBtn}</span>
          <ExternalLink className="w-4 h-4 opacity-90" />
        </a>
      </section>

      {error && (
        <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm font-medium">
          {error}
        </div>
      )}

      {/* Overview KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-emerald-200 rounded-2xl p-5">
          <div className="text-xs font-semibold text-slate-500">{t.statFarmers}</div>
          <div className="text-3xl font-bold text-emerald-800 mt-1 font-mono-nums tabular-nums">
            {stats?.totalUsers ?? users.length}
          </div>
        </div>
        <div className="bg-white border border-emerald-200 rounded-2xl p-5">
          <div className="text-xs font-semibold text-slate-500">{t.statPosts}</div>
          <div className="text-3xl font-bold text-emerald-800 mt-1 font-mono-nums tabular-nums">
            {stats?.totalPosts ?? posts.length}
          </div>
        </div>
        <div className="bg-white border border-emerald-200 rounded-2xl p-5">
          <div className="text-xs font-semibold text-slate-500">{t.statComplaints}</div>
          <div className="text-3xl font-bold text-emerald-800 mt-1 font-mono-nums tabular-nums">
            {stats?.totalComplaints ?? complaints.length}
          </div>
        </div>
        <div className="bg-white border border-emerald-200 rounded-2xl p-5">
          <div className="text-xs font-semibold text-slate-500">{t.statAnnouncements}</div>
          <div className="text-3xl font-bold text-emerald-800 mt-1 font-mono-nums tabular-nums">
            {(stats?.totalAnnouncements ?? announcements.length) + (stats?.totalMedia ?? media.length)}
          </div>
        </div>
      </div>

      {/* Admin Section Tabs */}
      <div className="flex flex-wrap gap-1.5 p-1.5 bg-emerald-50 border border-emerald-200 rounded-2xl">
        {(
          [
            ['complaints', t.adminTabComplaints, MessageSquareWarning],
            ['manage-posts', t.adminTabManagePosts, Newspaper],
            ['announcements', t.adminTabAnnouncements, Megaphone],
            ['videos', t.adminTabVideos, Video],
            ['media', t.adminTabMedia, Film],
            ['ai-link', t.adminTabAiLink, Link2],
            ['discussions', t.adminTabDiscussions, FileText],
            ['users', t.adminTabUsers, Users],
            ['user-locations', t.adminTabUserLocations, MapPin],
            ['legends', t.adminTabLegends, BookOpen],
          ] as const
        ).map(([key, label, Icon]) => (
          <button
            key={key}
            type="button"
            onClick={() => setActiveTab(key)}
            className={`min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap ${
              activeTab === key
                ? 'bg-emerald-700 text-white shadow-xs'
                : 'text-slate-700 hover:bg-emerald-100/70'
            }`}
          >
            <Icon className="w-4 h-4 shrink-0" />
            <span>{label}</span>
          </button>
        ))}
      </div>

      {/* Tab 1: Manage Complaints */}
      {activeTab === 'complaints' && (
        <div className="space-y-4">
          {complaints.length === 0 ? (
            <div className="bg-white border border-emerald-200 rounded-2xl p-8 text-center text-slate-600">
              {t.noComplaints}
            </div>
          ) : (
            complaints.map((c) => (
              <div
                key={c.id}
                className="bg-white border border-emerald-200 rounded-2xl p-5 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div>
                    <div className="text-xs text-slate-600 flex flex-wrap gap-2">
                      <span className="font-semibold text-slate-900">{c.authorName}</span>
                      <span>·</span>
                      <span>
                        {c.village}, {c.district}, {c.state}
                      </span>
                      <span>·</span>
                      <span className="tabular-nums">{new Date(c.createdAt).toLocaleDateString()}</span>
                    </div>
                    <h4 className="text-lg font-bold text-slate-900 mt-1">{c.title}</h4>
                    <p className="text-sm text-slate-700 mt-1 whitespace-pre-wrap">{c.description}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteComplaint(c.id)}
                    className="min-h-[40px] px-3 py-2 text-red-700 hover:bg-red-50 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 self-start shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>{t.deleteBtn}</span>
                  </button>
                </div>

                {c.photoUrl && (
                  <img
                    src={c.photoUrl}
                    alt={c.title}
                    className="max-h-48 rounded-xl border border-slate-200 object-cover"
                  />
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-3 border-t border-slate-100">
                  <select
                    value={statusEdits[c.id] || c.status}
                    onChange={(e) =>
                      setStatusEdits((prev) => ({
                        ...prev,
                        [c.id]: e.target.value as ComplaintStatus,
                      }))
                    }
                    className="min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-sm font-semibold"
                  >
                    <option value="Pending">{t.statusPending}</option>
                    <option value="In Progress">{t.statusInProgress}</option>
                    <option value="Resolved">{t.statusResolved}</option>
                  </select>
                  <input
                    type="text"
                    value={noteEdits[c.id] ?? c.adminNote ?? ''}
                    onChange={(e) =>
                      setNoteEdits((prev) => ({ ...prev, [c.id]: e.target.value }))
                    }
                    placeholder={t.adminNoteLabel}
                    className="min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => handleUpdateComplaint(c)}
                    className="min-h-[44px] px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold rounded-xl transition-colors"
                  >
                    {t.updateStatusBtn}
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Tab 2: Announcements, Education & Government Schemes */}
      {activeTab === 'announcements' && (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <form
            onSubmit={handleSaveAnnouncement}
            className="lg:col-span-2 bg-white border border-emerald-200 rounded-2xl p-5 space-y-4 h-fit"
          >
            <h3 className="text-lg font-bold text-slate-900">
              {editingAnnId ? t.editAnnouncementTitle : t.publishAnnouncementTitle}
            </h3>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                {t.announcementCategoryLabel}
              </label>
              <select
                value={annCategory}
                onChange={(e) => setAnnCategory(e.target.value as AnnouncementCategory)}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-sm font-medium"
              >
                <option value="announcement">{t.categoryAnnouncement}</option>
                <option value="education">{t.categoryEducation}</option>
                <option value="scheme">{t.categoryScheme}</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                {t.announcementTitleLabel}
              </label>
              <input
                type="text"
                required
                value={annTitle}
                onChange={(e) => setAnnTitle(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                {t.announcementBodyLabel}
              </label>
              <textarea
                required
                rows={4}
                value={annBody}
                onChange={(e) => setAnnBody(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <div className="flex gap-2">
              <button
                type="submit"
                className="grow min-h-[46px] px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-xl text-sm"
              >
                {t.saveAnnouncementBtn}
              </button>
              {editingAnnId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingAnnId(null);
                    setAnnTitle('');
                    setAnnBody('');
                  }}
                  className="min-h-[46px] px-4 py-2.5 border border-slate-300 rounded-xl text-sm font-semibold"
                >
                  {t.cancelBtn}
                </button>
              )}
            </div>
          </form>

          <div className="lg:col-span-3 space-y-4">
            {announcements.map((a) => (
              <div
                key={a.id}
                className="bg-white border border-emerald-200 rounded-2xl p-5 space-y-2"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="text-xs text-emerald-800 font-semibold">
                    {a.category === 'scheme'
                      ? t.categoryScheme
                      : a.category === 'education'
                      ? t.categoryEducation
                      : t.categoryAnnouncement}
                    <span className="text-slate-400 mx-2">·</span>
                    <span className="text-slate-500 tabular-nums">
                      {new Date(a.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingAnnId(a.id);
                        setAnnCategory(a.category);
                        setAnnTitle(a.title);
                        setAnnBody(a.body);
                      }}
                      className="min-h-[36px] px-2.5 py-1 rounded-lg text-emerald-800 hover:bg-emerald-50 text-xs font-semibold inline-flex items-center gap-1"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteAnnouncement(a.id)}
                      className="min-h-[36px] px-2.5 py-1 rounded-lg text-red-700 hover:bg-red-50 text-xs font-semibold inline-flex items-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>{t.deleteBtn}</span>
                    </button>
                  </div>
                </div>
                <h4 className="text-base font-bold text-slate-900">{a.title}</h4>
                <p className="text-sm text-slate-700 whitespace-pre-wrap">{a.body}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Farming Videos (MP4 Upload, Edit, Delete) */}
      {activeTab === 'videos' && (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <form
            onSubmit={handleSaveVideo}
            className="lg:col-span-2 bg-white border border-emerald-200 rounded-2xl p-5 space-y-4 h-fit"
          >
            <h3 className="text-lg font-bold text-slate-900">
              {editingVideoId ? t.editVideoTitle : t.uploadMp4Title}
            </h3>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                {t.videoTitleLabel}
              </label>
              <input
                type="text"
                required
                minLength={2}
                value={videoTitle}
                onChange={(e) => setVideoTitle(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  {t.videoCropNameLabel}
                </label>
                <input
                  type="text"
                  required
                  minLength={2}
                  value={videoCropName}
                  onChange={(e) => setVideoCropName(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  {t.videoCategoryLabel}
                </label>
                <select
                  value={videoCategory}
                  onChange={(e) => setVideoCategory(e.target.value as VideoCategory)}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-sm font-medium"
                >
                  {VIDEO_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {videoCategoryText(cat)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                {t.videoDescLabel}
              </label>
              <textarea
                rows={3}
                value={videoDesc}
                onChange={(e) => setVideoDesc(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            {!editingVideoId && (
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  {t.selectMp4Label} (.mp4)
                </label>
                <label className="min-h-[48px] w-full px-4 py-3 border border-dashed border-emerald-400 bg-emerald-50/50 hover:bg-emerald-50 rounded-xl flex items-center justify-center gap-2 text-sm font-semibold text-emerald-900 cursor-pointer">
                  <Upload className="w-4 h-4 shrink-0" />
                  <span className="truncate">{videoFile ? videoFile.name : t.selectMp4Label}</span>
                  <input
                    key={videoInputKey}
                    type="file"
                    required
                    accept="video/mp4,.mp4"
                    onChange={(e) => setVideoFile(e.target.files?.[0] || null)}
                    className="hidden"
                  />
                </label>
              </div>
            )}

            <div className="flex gap-2">
              <button
                type="submit"
                disabled={savingVideo || (!editingVideoId && !videoFile)}
                className="grow min-h-[48px] px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-xl text-sm disabled:opacity-60"
              >
                {savingVideo
                  ? t.loadingText
                  : editingVideoId
                  ? t.saveVideoChangesBtn
                  : t.publishVideoBtn}
              </button>
              {editingVideoId && (
                <button
                  type="button"
                  onClick={resetVideoForm}
                  className="min-h-[48px] px-4 py-2.5 border border-slate-300 rounded-xl text-sm font-semibold"
                >
                  {t.cancelBtn}
                </button>
              )}
            </div>
          </form>

          <div className="lg:col-span-3 space-y-4">
            {videos.length === 0 ? (
              <div className="bg-white border border-emerald-200 rounded-2xl p-8 text-center text-slate-600">
                {t.noVideosYet}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {videos.map((v) => (
                  <div
                    key={v.id}
                    className="bg-white border border-emerald-200 rounded-2xl overflow-hidden flex flex-col justify-between"
                  >
                    <video
                      controls
                      playsInline
                      preload="metadata"
                      src={v.videoUrl}
                      className="w-full aspect-video bg-black object-contain"
                    />
                    <div className="p-4 space-y-3">
                      <div className="space-y-1">
                        <div className="text-xs text-slate-600 flex flex-wrap items-center gap-1.5">
                          <span className="font-semibold text-emerald-800">
                            {videoCategoryText(v.category)}
                          </span>
                          <span className="text-slate-400" aria-hidden="true">
                            ·
                          </span>
                          <span>{v.cropName}</span>
                          <span className="text-slate-400" aria-hidden="true">
                            ·
                          </span>
                          <span className="tabular-nums text-slate-500">
                            {new Date(v.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <h4 className="text-sm font-bold text-slate-900">{v.title}</h4>
                        {v.description && (
                          <p className="text-xs text-slate-600 line-clamp-2">{v.description}</p>
                        )}
                      </div>

                      <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingVideoId(v.id);
                            setVideoTitle(v.title);
                            setVideoDesc(v.description);
                            setVideoCropName(v.cropName);
                            setVideoCategory(v.category);
                            setVideoFile(null);
                          }}
                          className="min-h-[36px] px-2.5 py-1 rounded-lg text-emerald-800 hover:bg-emerald-50 text-xs font-semibold inline-flex items-center gap-1"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteVideo(v.id)}
                          className="min-h-[36px] px-2.5 py-1 rounded-lg text-red-700 hover:bg-red-50 text-xs font-semibold inline-flex items-center gap-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>{t.deleteBtn}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 4: Farming Videos & Images */}
      {activeTab === 'media' && (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <form
            onSubmit={handleUploadMedia}
            className="lg:col-span-2 bg-white border border-emerald-200 rounded-2xl p-5 space-y-4 h-fit"
          >
            <h3 className="text-lg font-bold text-slate-900">{t.uploadMediaTitle}</h3>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                {t.mediaTitleLabel}
              </label>
              <input
                type="text"
                required
                value={mediaTitle}
                onChange={(e) => setMediaTitle(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                {t.mediaDescLabel}
              </label>
              <textarea
                rows={3}
                value={mediaDesc}
                onChange={(e) => setMediaDesc(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                {t.mediaFileLabel} (JPG, PNG, MP4, WEBM)
              </label>
              <label className="min-h-[48px] w-full px-4 py-3 border border-dashed border-emerald-400 bg-emerald-50/50 hover:bg-emerald-50 rounded-xl flex items-center justify-center gap-2 text-sm font-semibold text-emerald-900 cursor-pointer">
                <Upload className="w-4 h-4" />
                <span className="truncate">{mediaFile ? mediaFile.name : t.mediaFileLabel}</span>
                <input
                  type="file"
                  required
                  accept="image/jpeg,image/png,image/webp,video/mp4,video/webm,video/quicktime"
                  onChange={(e) => setMediaFile(e.target.files?.[0] || null)}
                  className="hidden"
                />
              </label>
            </div>
            <button
              type="submit"
              disabled={uploadingMedia || !mediaFile}
              className="w-full min-h-[48px] bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-xl text-sm disabled:opacity-60"
            >
              {uploadingMedia ? t.loadingText : t.publishMediaBtn}
            </button>
          </form>

          <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {media.map((m) => (
              <div
                key={m.id}
                className="bg-white border border-emerald-200 rounded-2xl overflow-hidden flex flex-col justify-between"
              >
                {m.mediaType === 'video' ? (
                  <video controls src={m.mediaUrl} className="w-full aspect-[4/3] bg-black object-cover" />
                ) : (
                  <img src={m.mediaUrl} alt={m.title} className="w-full aspect-[4/3] object-cover" />
                )}
                <div className="p-4 flex items-start justify-between gap-3">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{m.title}</h4>
                    {m.description && (
                      <p className="text-xs text-slate-600 mt-1 line-clamp-2">{m.description}</p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteMedia(m.id)}
                    className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg text-red-700 hover:bg-red-50 shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Discussion Moderation */}
      {activeTab === 'discussions' && (
        <div className="space-y-4">
          {posts.map((post) => (
            <div key={post.id} className="bg-white border border-emerald-200 rounded-2xl p-5 space-y-3">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs text-slate-600">
                    <span className="font-semibold text-slate-900">{post.authorName}</span> ·{' '}
                    {post.district}, {post.state}
                  </div>
                  <h4 className="text-base font-bold text-slate-900 mt-0.5">{post.title}</h4>
                  <p className="text-sm text-slate-700 mt-1">{post.body}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDeletePost(post.id)}
                  className="min-h-[36px] px-3 py-1.5 rounded-lg text-red-700 hover:bg-red-50 text-xs font-semibold inline-flex items-center gap-1 shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>{t.deleteBtn}</span>
                </button>
              </div>
              {post.comments.length > 0 && (
                <div className="pt-3 border-t border-slate-100 space-y-2">
                  {post.comments.map((c) => (
                    <div
                      key={c.id}
                      className="flex items-start justify-between gap-3 bg-slate-50 rounded-xl p-3 text-sm"
                    >
                      <div>
                        <span className="font-semibold text-slate-900">{c.authorName}</span>{' '}
                        <span className="text-xs text-slate-500">
                          ({c.district}, {c.state})
                        </span>
                        <p className="text-slate-700 mt-0.5">{c.body}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteComment(c.id)}
                        className="text-red-700 hover:text-red-900 text-xs font-semibold shrink-0"
                      >
                        {t.deleteBtn}
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Tab 5: Manage AI Link */}
      {activeTab === 'ai-link' && (
        <div className="max-w-3xl bg-white border border-emerald-200 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="space-y-1.5">
            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Link2 className="w-5 h-5 text-emerald-700" />
              <span>{t.manageAiLinkTitle}</span>
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">{t.manageAiLinkDesc}</p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void handleSaveOrUpdateAiLink('save');
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                {t.aiUrlInputLabel}
              </label>
              <input
                type="url"
                required
                value={aiLinkInput}
                onChange={(e) => setAiLinkInput(e.target.value)}
                placeholder="https://gemini.google.com/"
                className="w-full min-h-[48px] px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-mono focus:border-emerald-600 outline-none"
              />
            </div>

            {aiLinkStatus && (
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm font-medium">
                {aiLinkStatus}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                disabled={savingAiLink}
                className="min-h-[48px] px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-xl text-sm transition-colors disabled:opacity-60"
              >
                {savingAiLink ? t.loadingText : t.saveAiLinkBtn}
              </button>
              <button
                type="button"
                disabled={savingAiLink}
                onClick={() => void handleSaveOrUpdateAiLink('update')}
                className="min-h-[48px] px-6 py-2.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-300 font-semibold rounded-xl text-sm transition-colors disabled:opacity-60"
              >
                {savingAiLink ? t.loadingText : t.updateAiLinkBtn}
              </button>
            </div>
          </form>

          <div className="pt-5 border-t border-emerald-100 space-y-2">
            <div className="text-xs font-semibold text-slate-500">{t.currentSavedAiUrlLabel}</div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-emerald-50/60 border border-emerald-200 rounded-xl p-4">
              <div className="min-w-0">
                <div className="text-sm font-mono font-semibold text-slate-900 break-all">
                  {aiUrl}
                </div>
                {aiLinkUpdatedAt && (
                  <div className="text-xs text-slate-500 mt-1 tabular-nums">
                    {new Date(aiLinkUpdatedAt).toLocaleString()}
                  </div>
                )}
              </div>
              <a
                href={aiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] px-4 py-2 bg-white border border-emerald-300 hover:bg-emerald-50 text-emerald-900 text-xs font-semibold rounded-xl inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <span>{t.openExternalAiLabel}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Tab 7: Registered Farmers */}
      {activeTab === 'users' && (
        <div className="bg-white border border-emerald-200 rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-emerald-100">
            <h3 className="text-lg font-bold text-slate-900">{t.registeredFarmersTitle}</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-emerald-50/70 text-slate-700 font-semibold border-b border-emerald-100">
                <tr>
                  <th className="px-5 py-3">{t.fullNameLabel}</th>
                  <th className="px-5 py-3">{t.mobileLabel}</th>
                  <th className="px-5 py-3">{t.villageLabel}</th>
                  <th className="px-5 py-3">{t.districtLabel}</th>
                  <th className="px-5 py-3">{t.stateLabel}</th>
                  <th className="px-5 py-3 text-right">{t.joinedLabel}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {users.map((u) => (
                  <tr key={u.id} className="hover:bg-emerald-50/30">
                    <td className="px-5 py-3 font-semibold text-slate-900">{u.name}</td>
                    <td className="px-5 py-3 font-mono-nums text-slate-700">{u.mobile}</td>
                    <td className="px-5 py-3 text-slate-700">{u.village || '—'}</td>
                    <td className="px-5 py-3 text-slate-700">{u.district || '—'}</td>
                    <td className="px-5 py-3 text-slate-700">{u.state || '—'}</td>
                    <td className="px-5 py-3 text-right tabular-nums text-slate-500">
                      {new Date(u.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 8: All Registered Users' Locations */}
      {activeTab === 'user-locations' && (
        <AdminUserLocationsMap users={users} language={language} t={t} />
      )}

      {/* Tab 9: Manage Legends of Agriculture & Rural Development */}
      {activeTab === 'legends' && (
        <AdminLegendsManager token={token} t={t} onRefreshAll={onRefreshAll} />
      )}

      {/* Tab 10: Manage Posts (Admin News & Updates) */}
      {activeTab === 'manage-posts' && (
        <AdminPostsManager token={token} t={t} onPostsChanged={onRefreshAll} />
      )}
    </div>
  );
};
