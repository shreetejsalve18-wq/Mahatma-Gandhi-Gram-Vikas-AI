import React, { useState } from 'react';
import { Camera, CheckCircle2, Clock, Loader2, Send, Trash2 } from 'lucide-react';
import type { TranslationDict } from '../i18n/translations';
import type { ComplaintStatus, FarmerComplaint, UserProfile } from '../types';

interface ComplaintsViewProps {
  complaints: FarmerComplaint[];
  currentUser: UserProfile | null;
  token: string | null;
  t: TranslationDict;
  onRequireLogin: () => void;
  onRefresh: () => void;
}

export const ComplaintsView: React.FC<ComplaintsViewProps> = ({
  complaints,
  currentUser,
  token,
  t,
  onRequireLogin,
  onRefresh,
}) => {
  const [filter, setFilter] = useState<'All' | ComplaintStatus>('All');
  const [title, setTitle] = useState('');
  const [village, setVillage] = useState(currentUser?.village || '');
  const [description, setDescription] = useState('');
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  React.useEffect(() => {
    if (currentUser?.village && !village) {
      setVillage(currentUser.village);
    }
  }, [currentUser, village]);

  const statusLabel = (s: ComplaintStatus) => {
    if (s === 'Pending') return t.statusPending;
    if (s === 'In Progress') return t.statusInProgress;
    return t.statusResolved;
  };

  const statusBadge = (s: ComplaintStatus) => {
    if (s === 'Resolved') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-md">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>{statusLabel(s)}</span>
        </span>
      );
    }
    if (s === 'In Progress') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-md">
          <Loader2 className="w-3.5 h-3.5" />
          <span>{statusLabel(s)}</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-800 bg-red-50 border border-red-200 px-2.5 py-1 rounded-md">
        <Clock className="w-3.5 h-3.5" />
        <span>{statusLabel(s)}</span>
      </span>
    );
  };

  async function handlePhotoUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !token) return;
    setUploadingPhoto(true);
    setError('');
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch('/api/upload', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Upload failed');
      setPhotoUrl(data.url);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Photo upload failed');
    } finally {
      setUploadingPhoto(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!token || !currentUser) {
      onRequireLogin();
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/complaints', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title, village, description, photoUrl }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to submit complaint');
      setTitle('');
      setDescription('');
      setPhotoUrl(null);
      onRefresh();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Submission failed');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id: string) {
    if (!token) return;
    await fetch(`/api/complaints/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    onRefresh();
  }

  const filtered = filter === 'All' ? complaints : complaints.filter((c) => c.status === filter);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-emerald-100 pb-6">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            {t.complaintsTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-1">{t.complaintsSubtitle}</p>
        </div>

        <div className="flex flex-wrap gap-1 p-1 bg-emerald-50 border border-emerald-200 rounded-xl">
          {(['All', 'Pending', 'In Progress', 'Resolved'] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setFilter(status)}
              className={`min-h-[40px] px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${
                filter === status
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'text-slate-700 hover:bg-emerald-100/70'
              }`}
            >
              {status === 'All'
                ? t.statusAll
                : status === 'Pending'
                ? t.statusPending
                : status === 'In Progress'
                ? t.statusInProgress
                : t.statusResolved}
            </button>
          ))}
        </div>
      </div>

      {/* Complaint Submission Form */}
      <section className="bg-white border border-emerald-200 rounded-2xl p-5 sm:p-6">
        <h3 className="text-lg font-bold text-slate-900 mb-4">{t.submitComplaintTitle}</h3>

        {!currentUser ? (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-emerald-50/70 border border-emerald-200 rounded-xl p-4">
            <p className="text-sm font-medium text-slate-700">{t.loginToComplainHint}</p>
            <button
              type="button"
              onClick={onRequireLogin}
              className="min-h-[44px] px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0"
            >
              {t.loginBtn}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm">
                {error}
              </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  {t.complaintTitleLabel}
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={t.complaintTitlePlaceholder}
                  className="w-full min-h-[46px] px-4 py-2.5 rounded-xl border border-slate-300 focus:border-emerald-600 outline-none text-base"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  {t.complaintVillageLabel}
                </label>
                <input
                  type="text"
                  required
                  value={village}
                  onChange={(e) => setVillage(e.target.value)}
                  className="w-full min-h-[46px] px-4 py-2.5 rounded-xl border border-slate-300 focus:border-emerald-600 outline-none text-base"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                {t.complaintDescLabel}
              </label>
              <textarea
                required
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={t.complaintDescPlaceholder}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-emerald-600 outline-none text-base"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <label className="min-h-[44px] px-4 py-2.5 border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 font-semibold rounded-xl text-sm inline-flex items-center gap-2 cursor-pointer transition-colors">
                  <Camera className="w-4 h-4" />
                  <span>{uploadingPhoto ? t.loadingText : t.uploadPhotoBtn}</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                </label>
                {photoUrl && (
                  <img
                    src={photoUrl}
                    alt="Complaint preview"
                    className="h-12 w-12 rounded-lg object-cover border border-emerald-200"
                  />
                )}
              </div>

              <button
                type="submit"
                disabled={submitting || uploadingPhoto}
                className="min-h-[48px] px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-xl text-base transition-colors inline-flex items-center justify-center gap-2 disabled:opacity-60"
              >
                <Send className="w-4 h-4" />
                <span>{t.submitComplaintBtn}</span>
              </button>
            </div>
          </form>
        )}
      </section>

      {/* Public Complaints List */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-emerald-200 rounded-2xl p-10 text-center text-slate-600">
          {t.noComplaints}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filtered.map((item) => {
            const canDelete =
              currentUser && (currentUser.role === 'admin' || currentUser.id === item.authorId);

            return (
              <article
                key={item.id}
                className="bg-white border border-emerald-200 rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    {statusBadge(item.status)}
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-slate-500 tabular-nums">
                        {new Date(item.createdAt).toLocaleDateString()}
                      </span>
                      {canDelete && (
                        <button
                          type="button"
                          onClick={() => handleDelete(item.id)}
                          className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg text-red-700 hover:bg-red-50"
                          aria-label={t.deleteBtn}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
                    <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-600 mt-1">
                      <span className="font-semibold text-slate-800">{item.authorName}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {item.village}, {item.district}, {item.state}
                      </span>
                    </div>
                  </div>

                  <p className="text-slate-700 text-sm sm:text-base whitespace-pre-wrap">
                    {item.description}
                  </p>

                  {item.photoUrl && (
                    <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                      <img
                        src={item.photoUrl}
                        alt={item.title}
                        className="w-full max-h-60 object-cover"
                      />
                    </div>
                  )}

                  {item.adminNote && (
                    <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-sm text-emerald-950">
                      <span className="font-semibold">{t.adminNoteLabel}: </span>
                      <span>{item.adminNote}</span>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
