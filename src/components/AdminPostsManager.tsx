import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Edit3,
  Eye,
  EyeOff,
  ImagePlus,
  Languages,
  Loader2,
  Newspaper,
  Send,
  Trash2,
  Video,
  X,
} from 'lucide-react';
import type { TranslationDict } from '../i18n/translations';
import type { AdminNewsPost, AdminPostImage, AdminPostStatus } from '../types';

interface AdminPostsManagerProps {
  token: string;
  t: TranslationDict;
  onPostsChanged: () => void;
}

export const AdminPostsManager: React.FC<AdminPostsManagerProps> = ({
  token,
  t,
  onPostsChanged,
}) => {
  const [posts, setPosts] = useState<AdminNewsPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  // Form states
  const [editingId, setEditingId] = useState<string | null>(null);
  const [authorName, setAuthorName] = useState('');
  const [title, setTitle] = useState('');
  const [label, setLabel] = useState('');
  const [theme, setTheme] = useState<'default' | 'innovation'>('default');
  const [description, setDescription] = useState('');
  const [showMultilingual, setShowMultilingual] = useState(false);
  const [descMr, setDescMr] = useState('');
  const [descHi, setDescHi] = useState('');
  const [descEn, setDescEn] = useState('');
  const [images, setImages] = useState<AdminPostImage[]>([]);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [videoTitle, setVideoTitle] = useState('');
  const [videoDescription, setVideoDescription] = useState('');
  const [uploadingMedia, setUploadingMedia] = useState(false);
  const [saving, setSaving] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const imageInputRef = useRef<HTMLInputElement | null>(null);
  const videoInputRef = useRef<HTMLInputElement | null>(null);

  const fetchManagePosts = useCallback(async () => {
    try {
      const res = await fetch('/api/admin-posts/manage', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to load posts');
      setPosts(Array.isArray(data.posts) ? data.posts : []);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unable to load admin posts');
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    void fetchManagePosts();
  }, [fetchManagePosts]);

  function resetForm() {
    setEditingId(null);
    setAuthorName('');
    setTitle('');
    setLabel('');
    setTheme('default');
    setDescription('');
    setShowMultilingual(false);
    setDescMr('');
    setDescHi('');
    setDescEn('');
    setImages([]);
    setVideoUrl(null);
    setVideoTitle('');
    setVideoDescription('');
    if (imageInputRef.current) imageInputRef.current.value = '';
    if (videoInputRef.current) videoInputRef.current.value = '';
  }

  async function uploadSingleFile(file: File): Promise<{ url: string; mediaType: string }> {
    const formData = new FormData();
    formData.append('file', file);
    const res = await fetch('/api/upload', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'File upload failed');
    return { url: String(data.url), mediaType: String(data.mediaType) };
  }

  async function handleSelectImages(fileList: FileList | null) {
    if (!fileList || fileList.length === 0) return;
    setError('');
    setNotice('');
    setUploadingMedia(true);
    try {
      const files = Array.from(fileList).slice(0, 20 - images.length);
      const uploaded: AdminPostImage[] = [];
      for (const file of files) {
        const result = await uploadSingleFile(file);
        if (result.mediaType === 'image') {
          uploaded.push({ url: result.url, caption: '' });
        }
      }
      setImages((prev) => [...prev, ...uploaded]);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Image upload error');
    } finally {
      setUploadingMedia(false);
      if (imageInputRef.current) imageInputRef.current.value = '';
    }
  }

  async function handleSelectVideo(file: File | undefined) {
    if (!file) return;
    setError('');
    setNotice('');
    setUploadingMedia(true);
    try {
      const result = await uploadSingleFile(file);
      if (result.mediaType !== 'video') {
        throw new Error('Please choose a valid MP4, WEBM, or MOV video file.');
      }
      setVideoUrl(result.url);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Video upload error');
    } finally {
      setUploadingMedia(false);
      if (videoInputRef.current) videoInputRef.current.value = '';
    }
  }

  function updateImageCaption(index: number, caption: string) {
    setImages((prev) => prev.map((img, i) => (i === index ? { ...img, caption } : img)));
  }

  function removeImage(index: number) {
    setImages((prev) => prev.filter((_, i) => i !== index));
  }

  async function handleSubmitPost(targetStatus: AdminPostStatus) {
    setError('');
    setNotice('');
    if (title.trim().length < 2) {
      setError('Post title is required (at least 2 characters).');
      return;
    }

    const translationsPayload: Partial<Record<'mr' | 'hi' | 'en', string>> = {};
    if (descMr.trim()) translationsPayload.mr = descMr.trim();
    if (descHi.trim()) translationsPayload.hi = descHi.trim();
    if (descEn.trim()) translationsPayload.en = descEn.trim();
    const hasTranslations = Object.keys(translationsPayload).length > 0;

    setSaving(true);
    try {
      const url = editingId ? `/api/admin-posts/${editingId}` : '/api/admin-posts';
      const method = editingId ? 'PATCH' : 'POST';
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          authorName: authorName.trim() || undefined,
          title: title.trim(),
          label: label.trim() || undefined,
          theme,
          description: (description.trim() || descMr.trim() || descHi.trim() || descEn.trim()),
          translations: hasTranslations ? translationsPayload : undefined,
          images,
          videoUrl,
          videoTitle: videoTitle.trim(),
          videoDescription: videoDescription.trim(),
          status: targetStatus,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not save post');

      if (editingId) {
        setNotice(t.postUpdatedSuccessMsg);
      } else {
        setNotice(targetStatus === 'published' ? t.postPublishedSuccessMsg : t.postDraftSavedMsg);
      }
      resetForm();
      await fetchManagePosts();
      onPostsChanged();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to save post');
    } finally {
      setSaving(false);
    }
  }

  async function handleToggleStatus(post: AdminNewsPost) {
    setError('');
    setNotice('');
    const nextStatus: AdminPostStatus = post.status === 'published' ? 'draft' : 'published';
    try {
      const res = await fetch(`/api/admin-posts/${post.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: nextStatus }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not update status');
      await fetchManagePosts();
      onPostsChanged();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Status update error');
    }
  }

  async function handleDeletePost(id: string) {
    setError('');
    setNotice('');
    try {
      const res = await fetch(`/api/admin-posts/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Delete failed');
      }
      if (editingId === id) {
        resetForm();
      }
      setConfirmDeleteId(null);
      await fetchManagePosts();
      onPostsChanged();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Delete error');
    }
  }

  function startEditing(post: AdminNewsPost) {
    setEditingId(post.id);
    setAuthorName(post.authorName || '');
    setTitle(post.title);
    setLabel(post.label || '');
    setTheme(post.theme === 'innovation' ? 'innovation' : 'default');
    setDescription(post.description);
    const hasT = Boolean(
      post.translations && (post.translations.mr || post.translations.hi || post.translations.en)
    );
    setShowMultilingual(hasT);
    setDescMr(post.translations?.mr || '');
    setDescHi(post.translations?.hi || '');
    setDescEn(post.translations?.en || '');
    setImages(post.images.map((i) => ({ ...i })));
    setVideoUrl(post.videoUrl);
    setVideoTitle(post.videoTitle);
    setVideoDescription(post.videoDescription);
    setError('');
    setNotice('');
    window.scrollTo({ top: 220, behavior: 'smooth' });
  }

  return (
    <div className="space-y-6">
      {/* Create / Edit Post Form */}
      <section className="bg-white border border-emerald-200 rounded-2xl p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-emerald-100 pb-4">
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
              <Newspaper className="w-5 h-5 text-emerald-700 shrink-0" />
              <span>{editingId ? t.editAdminPostTitle : t.createAdminPostTitle}</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">{t.managePostsDesc}</p>
          </div>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="min-h-[38px] px-3.5 py-1.5 rounded-xl border border-slate-300 text-slate-700 text-xs font-semibold hover:bg-slate-50 self-start sm:self-auto"
            >
              {t.cancelEditBtn}
            </button>
          )}
        </div>

        {error && (
          <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm font-medium">
            {error}
          </div>
        )}

        {notice && (
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
            <span>{notice}</span>
          </div>
        )}

        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Title */}
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.postTitleLabel} *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={t.postTitlePlaceholder}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 focus:border-emerald-600 outline-none"
              />
            </div>

            {/* Author Name (optional override, e.g. Shreetej Mangesh Salve) */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.authorNameLabel}
              </label>
              <input
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="Shreetej Mangesh Salve"
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 focus:border-emerald-600 outline-none"
              />
            </div>
          </div>

          {/* Description / Text Editor */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
              <label className="block text-xs font-semibold text-slate-700">
                {t.postDescLabel}
              </label>
              <button
                type="button"
                onClick={() => setShowMultilingual((prev) => !prev)}
                className="text-xs font-semibold text-emerald-800 hover:text-emerald-950 inline-flex items-center gap-1.5"
              >
                <Languages className="w-3.5 h-3.5" />
                <span>{t.multilingualCaptionsToggle}</span>
              </button>
            </div>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t.postDescPlaceholder}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 leading-relaxed focus:border-emerald-600 outline-none"
            />
          </div>

          {/* Optional Marathi / Hindi / English Multi-Language Captions */}
          {showMultilingual && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 p-4 rounded-xl bg-emerald-50/50 border border-emerald-200">
              <div>
                <label className="block text-xs font-bold text-emerald-900 mb-1">
                  मराठी (Default)
                </label>
                <textarea
                  rows={5}
                  value={descMr}
                  onChange={(e) => setDescMr(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm text-slate-900 leading-relaxed focus:border-emerald-600 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-emerald-900 mb-1">हिंदी</label>
                <textarea
                  rows={5}
                  value={descHi}
                  onChange={(e) => setDescHi(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm text-slate-900 leading-relaxed focus:border-emerald-600 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-emerald-900 mb-1">English</label>
                <textarea
                  rows={5}
                  value={descEn}
                  onChange={(e) => setDescEn(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm text-slate-900 leading-relaxed focus:border-emerald-600 outline-none"
                />
              </div>
            </div>
          )}

          {/* Media Upload Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              disabled={uploadingMedia}
              onClick={() => imageInputRef.current?.click()}
              className="min-h-[44px] px-4 py-2 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-900 font-semibold rounded-xl text-xs sm:text-sm inline-flex items-center gap-2 transition-colors disabled:opacity-60 whitespace-nowrap"
            >
              <ImagePlus className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>{t.uploadImagesBtn}</span>
            </button>

            <button
              type="button"
              disabled={uploadingMedia}
              onClick={() => videoInputRef.current?.click()}
              className="min-h-[44px] px-4 py-2 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-900 font-semibold rounded-xl text-xs sm:text-sm inline-flex items-center gap-2 transition-colors disabled:opacity-60 whitespace-nowrap"
            >
              <Video className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>{t.uploadVideoBtn}</span>
            </button>

            {uploadingMedia && (
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-800">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{t.uploadingMediaText}</span>
              </span>
            )}

            <input
              ref={imageInputRef}
              type="file"
              multiple
              accept="image/jpeg,image/png,image/webp"
              onChange={(e) => void handleSelectImages(e.target.files)}
              className="hidden"
            />
            <input
              ref={videoInputRef}
              type="file"
              accept="video/mp4,video/webm,video/quicktime"
              onChange={(e) => void handleSelectVideo(e.target.files?.[0])}
              className="hidden"
            />
          </div>

          {/* Uploaded Images Grid with Per-Image Caption Inputs (Uncropped Preview) */}
          {images.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
              {images.map((img, idx) => (
                <div
                  key={`${img.url}-${idx}`}
                  className="border border-emerald-200 rounded-xl overflow-hidden bg-[#FAFCF9] flex flex-col"
                >
                  <div className="relative bg-white p-2 flex items-center justify-center min-h-[180px]">
                    <img
                      src={img.url}
                      alt={img.caption || `Post image ${idx + 1}`}
                      referrerPolicy="no-referrer"
                      className="max-h-56 w-auto object-contain"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(idx)}
                      aria-label={t.deleteBtn}
                      className="absolute top-2 right-2 w-8 h-8 rounded-lg bg-slate-900/80 hover:bg-red-700 text-white flex items-center justify-center transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="p-2.5 border-t border-emerald-100 bg-white">
                    <input
                      type="text"
                      value={img.caption}
                      onChange={(e) => updateImageCaption(idx, e.target.value)}
                      placeholder={t.imageCaptionPlaceholder}
                      className="w-full min-h-[38px] px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs text-slate-900 focus:border-emerald-600 outline-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Uploaded Video Preview + Title & Description */}
          {videoUrl && (
            <div className="border border-emerald-200 rounded-2xl p-4 bg-[#FAFCF9] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-emerald-900 flex items-center gap-1.5">
                  <Video className="w-4 h-4 text-emerald-700" />
                  <span>{t.videoIncludedLabel}</span>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setVideoUrl(null);
                    setVideoTitle('');
                    setVideoDescription('');
                  }}
                  className="min-h-[34px] px-3 py-1 rounded-lg border border-red-200 hover:bg-red-50 text-red-700 text-xs font-semibold inline-flex items-center gap-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{t.removeVideoBtn}</span>
                </button>
              </div>

              <div className="rounded-xl overflow-hidden bg-black aspect-video max-w-xl">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  src={videoUrl}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    {t.videoTitleLabel}
                  </label>
                  <input
                    type="text"
                    value={videoTitle}
                    onChange={(e) => setVideoTitle(e.target.value)}
                    className="w-full min-h-[40px] px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:border-emerald-600 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    {t.videoDescLabel}
                  </label>
                  <input
                    type="text"
                    value={videoDescription}
                    onChange={(e) => setVideoDescription(e.target.value)}
                    className="w-full min-h-[40px] px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:border-emerald-600 outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons: Publish & Save as Draft */}
          <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-emerald-100">
            <button
              type="button"
              disabled={saving || uploadingMedia}
              onClick={() => void handleSubmitPost('published')}
              className="min-h-[46px] px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-xl text-sm inline-flex items-center gap-2 transition-colors disabled:opacity-60 whitespace-nowrap"
            >
              <Send className="w-4 h-4 shrink-0" />
              <span>
                {editingId
                  ? `${t.updatePostActionBtn} · ${t.publishPostActionBtn}`
                  : t.publishPostActionBtn}
              </span>
            </button>

            <button
              type="button"
              disabled={saving || uploadingMedia}
              onClick={() => void handleSubmitPost('draft')}
              className="min-h-[46px] px-5 py-2.5 bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 font-semibold rounded-xl text-sm inline-flex items-center gap-2 transition-colors disabled:opacity-60 whitespace-nowrap"
            >
              <EyeOff className="w-4 h-4 shrink-0" />
              <span>{t.saveDraftActionBtn}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Existing Posts Management List */}
      <section className="space-y-4">
        <h3 className="text-lg font-bold text-slate-900">{t.managePostsTitle}</h3>

        {loading ? (
          <div className="bg-white border border-emerald-200 rounded-2xl p-6 text-sm text-slate-600">
            {t.loadingText}
          </div>
        ) : posts.length === 0 ? (
          <div className="bg-white border border-emerald-200 rounded-2xl p-8 text-center text-sm text-slate-600">
            {t.noAdminPostsYet}
          </div>
        ) : (
          <div className="space-y-4">
            {posts.map((post) => (
              <article
                key={post.id}
                className="bg-white border border-emerald-200 rounded-2xl p-5 space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                      <span
                        className={`font-bold ${
                          post.status === 'published' ? 'text-emerald-800' : 'text-amber-800'
                        }`}
                      >
                        {post.status === 'published'
                          ? t.postPublishedStatus
                          : t.postDraftStatus}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-slate-800">{post.authorName}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {new Date(post.publishedAt || post.updatedAt).toLocaleDateString()}
                      </span>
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

                    <h4 className="text-base sm:text-lg font-bold text-slate-900">{post.title}</h4>
                    {post.description && (
                      <p className="text-sm text-slate-600 line-clamp-2 whitespace-pre-wrap">
                        {post.description}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => void handleToggleStatus(post)}
                      className="min-h-[38px] px-3 py-1.5 rounded-lg border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap"
                    >
                      {post.status === 'published' ? (
                        <>
                          <EyeOff className="w-3.5 h-3.5" />
                          <span>{t.unpublishBtn}</span>
                        </>
                      ) : (
                        <>
                          <Eye className="w-3.5 h-3.5" />
                          <span>{t.publishBtn}</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => startEditing(post)}
                      className="min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-800 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>{t.cpEditRecordBtn}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(post.id)}
                      className="min-h-[38px] px-3 py-1.5 rounded-lg border border-red-200 hover:bg-red-50 text-red-700 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>{t.deleteBtn}</span>
                    </button>
                  </div>
                </div>

                {confirmDeleteId === post.id && (
                  <div className="bg-red-50 border border-red-200 rounded-xl p-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-red-900">{t.postConfirmDeleteMsg}</span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-700 font-semibold"
                      >
                        {t.cancelBtn}
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleDeletePost(post.id)}
                        className="px-3 py-1.5 rounded-lg bg-red-700 text-white font-semibold"
                      >
                        {t.deleteBtn}
                      </button>
                    </div>
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
