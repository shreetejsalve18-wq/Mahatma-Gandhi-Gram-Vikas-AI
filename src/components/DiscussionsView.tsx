import React, { useState } from 'react';
import { CornerDownRight, MapPin, MessageSquare, Send, Trash2, User } from 'lucide-react';
import type { TranslationDict } from '../i18n/translations';
import type { DiscussionComment, DiscussionPost, DiscussionTotals, UserProfile } from '../types';

interface DiscussionsViewProps {
  posts: DiscussionPost[];
  totals: DiscussionTotals;
  currentUser: UserProfile | null;
  token: string | null;
  t: TranslationDict;
  onRequireLogin: () => void;
  onRefresh: () => void;
}

export const DiscussionsView: React.FC<DiscussionsViewProps> = ({
  posts,
  totals,
  currentUser,
  token,
  t,
  onRequireLogin,
  onRefresh,
}) => {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [cropCategory, setCropCategory] = useState('general');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({});
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});

  const cropLabel = (cat: string) => {
    const map: Record<string, string> = {
      general: t.cropGeneral,
      cotton: t.cropCotton,
      soybean: t.cropSoybean,
      sugarcane: t.cropSugarcane,
      wheat: t.cropWheat,
      vegetables: t.cropVegetables,
      rice: t.cropRice,
    };
    return map[cat] || cat;
  };

  async function handlePublishPost(e: React.FormEvent) {
    e.preventDefault();
    if (!token || !currentUser) {
      onRequireLogin();
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title, body, cropCategory }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not publish post');
      setTitle('');
      setBody('');
      onRefresh();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to publish');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleAddComment(postId: string, parentCommentId: string | null = null) {
    if (!token || !currentUser) {
      onRequireLogin();
      return;
    }
    const text = parentCommentId ? (replyDrafts[parentCommentId] || '') : (commentDrafts[postId] || '');
    if (!text.trim()) return;

    try {
      const res = await fetch(`/api/posts/${postId}/comments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ body: text.trim(), parentCommentId }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to add comment');

      if (parentCommentId) {
        setReplyDrafts((prev) => ({ ...prev, [parentCommentId]: '' }));
        setReplyingTo(null);
      } else {
        setCommentDrafts((prev) => ({ ...prev, [postId]: '' }));
      }
      onRefresh();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Comment failed');
    }
  }

  async function handleDeletePost(postId: string) {
    if (!token) return;
    await fetch(`/api/posts/${postId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    onRefresh();
  }

  async function handleDeleteComment(commentId: string) {
    if (!token) return;
    await fetch(`/api/comments/${commentId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    onRefresh();
  }

  return (
    <div className="space-y-8">
      {/* Header + Counters */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-emerald-100 pb-6">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            {t.discussionsTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-1">{t.discussionsSubtitle}</p>
        </div>

        <div className="grid grid-cols-3 gap-3 shrink-0">
          <div className="bg-white border border-emerald-200 rounded-xl px-4 py-2.5 text-center">
            <div className="text-xl font-bold text-emerald-800 font-mono-nums tabular-nums">
              {totals.totalPosts}
            </div>
            <div className="text-xs text-slate-600 font-medium">{t.totalPosts}</div>
          </div>
          <div className="bg-white border border-emerald-200 rounded-xl px-4 py-2.5 text-center">
            <div className="text-xl font-bold text-emerald-800 font-mono-nums tabular-nums">
              {totals.totalComments}
            </div>
            <div className="text-xs text-slate-600 font-medium">{t.totalComments}</div>
          </div>
          <div className="bg-white border border-emerald-200 rounded-xl px-4 py-2.5 text-center">
            <div className="text-xl font-bold text-emerald-800 font-mono-nums tabular-nums">
              {totals.totalReplies}
            </div>
            <div className="text-xs text-slate-600 font-medium">{t.totalReplies}</div>
          </div>
        </div>
      </div>

      {/* Composer */}
      <section className="bg-white border border-emerald-200 rounded-2xl p-5 sm:p-6">
        <h3 className="text-lg font-bold text-slate-900 mb-4">{t.askQuestionTitle}</h3>

        {!currentUser ? (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-emerald-50/70 border border-emerald-200 rounded-xl p-4">
            <p className="text-sm font-medium text-slate-700">{t.loginToPostHint}</p>
            <button
              type="button"
              onClick={onRequireLogin}
              className="min-h-[44px] px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0"
            >
              {t.loginBtn}
            </button>
          </div>
        ) : (
          <form onSubmit={handlePublishPost} className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
              <User className="w-3.5 h-3.5 text-emerald-700" />
              <span className="font-semibold text-slate-900">{currentUser.name}</span>
              <span aria-hidden="true">·</span>
              <MapPin className="w-3.5 h-3.5 text-emerald-700" />
              <span>
                {currentUser.district}, {currentUser.state}
              </span>
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  {t.questionTitleLabel}
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={t.questionTitlePlaceholder}
                  className="w-full min-h-[46px] px-4 py-2.5 rounded-xl border border-slate-300 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-200 outline-none text-base"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  {t.cropCategoryLabel}
                </label>
                <select
                  value={cropCategory}
                  onChange={(e) => setCropCategory(e.target.value)}
                  className="w-full min-h-[46px] px-4 py-2.5 rounded-xl border border-slate-300 bg-white focus:border-emerald-600 outline-none text-base"
                >
                  <option value="general">{t.cropGeneral}</option>
                  <option value="cotton">{t.cropCotton}</option>
                  <option value="soybean">{t.cropSoybean}</option>
                  <option value="sugarcane">{t.cropSugarcane}</option>
                  <option value="wheat">{t.cropWheat}</option>
                  <option value="vegetables">{t.cropVegetables}</option>
                  <option value="rice">{t.cropRice}</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                {t.questionBodyLabel}
              </label>
              <textarea
                required
                rows={3}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder={t.questionBodyPlaceholder}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-200 outline-none text-base"
              />
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={submitting}
                className="min-h-[48px] px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-xl text-base transition-colors inline-flex items-center gap-2 disabled:opacity-60"
              >
                <Send className="w-4 h-4" />
                <span>{t.publishPostBtn}</span>
              </button>
            </div>
          </form>
        )}
      </section>

      {/* Discussion Posts Feed */}
      {posts.length === 0 ? (
        <div className="bg-white border border-emerald-200 rounded-2xl p-10 text-center text-slate-600">
          {t.noPosts}
        </div>
      ) : (
        <div className="space-y-5">
          {posts.map((post) => {
            const topComments = post.comments.filter((c) => !c.parentCommentId);
            const repliesMap = new Map<string, DiscussionComment[]>();
            for (const c of post.comments) {
              if (c.parentCommentId) {
                const list = repliesMap.get(c.parentCommentId) || [];
                list.push(c);
                repliesMap.set(c.parentCommentId, list);
              }
            }

            const canDeletePost =
              currentUser && (currentUser.role === 'admin' || currentUser.id === post.authorId);

            return (
              <article
                key={post.id}
                className="bg-white border border-emerald-200 rounded-2xl p-5 sm:p-6 space-y-4"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-600">
                      <span className="font-semibold text-slate-900">{post.authorName}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {post.district}, {post.state}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{cropLabel(post.cropCategory)}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {new Date(post.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900">{post.title}</h3>
                  </div>

                  {canDeletePost && (
                    <button
                      type="button"
                      onClick={() => handleDeletePost(post.id)}
                      className="min-h-[40px] min-w-[40px] px-3 py-2 rounded-xl text-red-700 hover:bg-red-50 text-xs font-semibold inline-flex items-center gap-1.5 shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span className="hidden sm:inline">{t.deleteBtn}</span>
                    </button>
                  )}
                </div>

                <p className="text-slate-700 text-base leading-relaxed whitespace-pre-wrap">{post.body}</p>

                {/* Comments & Replies */}
                <div className="pt-4 border-t border-slate-100 space-y-4">
                  {topComments.map((comment) => {
                    const replies = repliesMap.get(comment.id) || [];
                    const canDeleteComment =
                      currentUser &&
                      (currentUser.role === 'admin' || currentUser.id === comment.authorId);

                    return (
                      <div key={comment.id} className="space-y-3">
                        <div className="bg-[#F6FAF6] rounded-xl p-4 space-y-2">
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-600">
                              <span className="font-semibold text-slate-900">{comment.authorName}</span>
                              <span aria-hidden="true">·</span>
                              <span>
                                {comment.district}, {comment.state}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="tabular-nums">
                                {new Date(comment.createdAt).toLocaleDateString()}
                              </span>
                            </div>
                            {canDeleteComment && (
                              <button
                                type="button"
                                onClick={() => handleDeleteComment(comment.id)}
                                className="text-red-700 hover:text-red-900 text-xs font-semibold"
                              >
                                {t.deleteBtn}
                              </button>
                            )}
                          </div>
                          <p className="text-slate-800 text-sm sm:text-base whitespace-pre-wrap">
                            {comment.body}
                          </p>
                          <div className="pt-1">
                            <button
                              type="button"
                              onClick={() => {
                                if (!currentUser) {
                                  onRequireLogin();
                                  return;
                                }
                                setReplyingTo(replyingTo === comment.id ? null : comment.id);
                              }}
                              className="text-xs font-semibold text-emerald-800 hover:underline inline-flex items-center gap-1"
                            >
                              <CornerDownRight className="w-3.5 h-3.5" />
                              <span>{t.replyBtn}</span>
                            </button>
                          </div>
                        </div>

                        {/* Nested Replies */}
                        {replies.length > 0 && (
                          <div className="ml-5 sm:ml-8 pl-4 border-l border-emerald-200 space-y-2.5">
                            {replies.map((reply) => {
                              const canDeleteReply =
                                currentUser &&
                                (currentUser.role === 'admin' || currentUser.id === reply.authorId);
                              return (
                                <div key={reply.id} className="bg-slate-50 rounded-xl p-3.5 space-y-1.5">
                                  <div className="flex items-start justify-between gap-3">
                                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-600">
                                      <span className="font-semibold text-slate-900">
                                        {reply.authorName}
                                      </span>
                                      <span aria-hidden="true">·</span>
                                      <span>
                                        {reply.district}, {reply.state}
                                      </span>
                                      <span aria-hidden="true">·</span>
                                      <span className="tabular-nums">
                                        {new Date(reply.createdAt).toLocaleDateString()}
                                      </span>
                                    </div>
                                    {canDeleteReply && (
                                      <button
                                        type="button"
                                        onClick={() => handleDeleteComment(reply.id)}
                                        className="text-red-700 hover:text-red-900 text-xs font-semibold"
                                      >
                                        {t.deleteBtn}
                                      </button>
                                    )}
                                  </div>
                                  <p className="text-slate-800 text-sm whitespace-pre-wrap">{reply.body}</p>
                                </div>
                              );
                            })}
                          </div>
                        )}

                        {replyingTo === comment.id && (
                          <div className="ml-5 sm:ml-8 flex flex-col sm:flex-row gap-2">
                            <input
                              type="text"
                              value={replyDrafts[comment.id] || ''}
                              onChange={(e) =>
                                setReplyDrafts((prev) => ({ ...prev, [comment.id]: e.target.value }))
                              }
                              placeholder={t.writeReplyPlaceholder}
                              className="grow min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 focus:border-emerald-600 outline-none text-sm"
                            />
                            <div className="flex gap-2">
                              <button
                                type="button"
                                onClick={() => handleAddComment(post.id, comment.id)}
                                className="min-h-[44px] px-4 py-2 bg-emerald-700 text-white text-sm font-semibold rounded-xl hover:bg-emerald-800 whitespace-nowrap"
                              >
                                {t.sendReplyBtn}
                              </button>
                              <button
                                type="button"
                                onClick={() => setReplyingTo(null)}
                                className="min-h-[44px] px-3 py-2 border border-slate-300 text-slate-700 text-sm font-semibold rounded-xl hover:bg-slate-50 whitespace-nowrap"
                              >
                                {t.cancelBtn}
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}

                  {/* Add Top-level Comment */}
                  <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                    <input
                      type="text"
                      value={commentDrafts[post.id] || ''}
                      onChange={(e) =>
                        setCommentDrafts((prev) => ({ ...prev, [post.id]: e.target.value }))
                      }
                      onFocus={() => {
                        if (!currentUser) onRequireLogin();
                      }}
                      placeholder={t.writeCommentPlaceholder}
                      className="grow min-h-[46px] px-4 py-2.5 rounded-xl border border-slate-300 focus:border-emerald-600 outline-none text-sm sm:text-base"
                    />
                    <button
                      type="button"
                      onClick={() => handleAddComment(post.id, null)}
                      className="min-h-[46px] px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold rounded-xl transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>{t.commentBtn}</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
