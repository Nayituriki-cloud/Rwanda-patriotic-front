import { useEffect, useState, type FormEvent } from 'react';
import { ArrowLeft, Film, Image as ImageIcon, MessageSquare, Search } from 'lucide-react';
import type {
  LanguageCode,
  MediaAsset,
  NewsItem,
  PublicComment,
} from '../../types/platform.ts';
import { RWANDA_DISTRICTS, UI_COPY } from '../../i18n/translations.ts';
import { ResilientImage } from '../ResilientImage.tsx';

interface NewsMediaViewProps {
  lang: LanguageCode;
  news: NewsItem[];
  mediaAssets: MediaAsset[];
  selectedArticleId: string | null;
  onSelectArticle: (id: string | null) => void;
}

export function NewsMediaView({
  lang,
  news,
  mediaAssets,
  selectedArticleId,
  onSelectArticle,
}: NewsMediaViewProps) {
  const copy = UI_COPY[lang];
  const [category, setCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [comments, setComments] = useState<PublicComment[]>([]);
  const [loadingComments, setLoadingComments] = useState(false);

  // Comment form state
  const [authorName, setAuthorName] = useState('');
  const [district, setDistrict] = useState('Gasabo');
  const [commentText, setCommentText] = useState('');
  const [websiteHoneypot, setWebsiteHoneypot] = useState('');
  const [submittingComment, setSubmittingComment] = useState(false);
  const [commentBanner, setCommentBanner] = useState<{
    type: 'success' | 'info' | 'error';
    text: string;
  } | null>(null);

  const selectedArticle = selectedArticleId
    ? news.find((n) => n.id === selectedArticleId) || null
    : null;

  useEffect(() => {
    if (!selectedArticle) return;
    let cancelled = false;
    setLoadingComments(true);
    setCommentBanner(null);
    fetch(`/api/comments?targetType=news&targetId=${encodeURIComponent(selectedArticle.id)}`)
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled && Array.isArray(data.comments)) {
          setComments(data.comments);
        }
      })
      .catch(() => {
        if (!cancelled) setComments([]);
      })
      .finally(() => {
        if (!cancelled) setLoadingComments(false);
      });
    return () => {
      cancelled = true;
    };
  }, [selectedArticle?.id]);

  const handlePostComment = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedArticle) return;
    setSubmittingComment(true);
    setCommentBanner(null);
    try {
      const res = await fetch('/api/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetType: 'news',
          targetId: selectedArticle.id,
          authorName,
          district,
          content: commentText,
          website: websiteHoneypot,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setCommentBanner({
          type: 'error',
          text: data.error || 'Could not post comment.',
        });
      } else if (data.heldForReview) {
        setCommentBanner({ type: 'info', text: copy.news.commentHeld });
        setCommentText('');
      } else {
        setComments((prev) => [data.comment, ...prev]);
        setCommentBanner({ type: 'success', text: copy.news.commentPosted });
        setCommentText('');
      }
    } catch {
      setCommentBanner({ type: 'error', text: 'Network error while posting comment.' });
    } finally {
      setSubmittingComment(false);
    }
  };

  if (selectedArticle) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-12 space-y-10">
        <button
          type="button"
          onClick={() => onSelectArticle(null)}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0072CE] hover:text-[#0A4D8C] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{copy.sections.backToList}</span>
        </button>

        <article className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="h-72 sm:h-96 bg-slate-100">
            <ResilientImage
              src={selectedArticle.imageUrl}
              alt={selectedArticle.title[lang]}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-6 sm:p-10 space-y-6">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-semibold uppercase tracking-wider text-[#0A4D8C]">
                {selectedArticle.category.replace('_', ' ')}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{selectedArticle.publishedAt}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedArticle.author}</span>
              {selectedArticle.mediaDuration && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    {selectedArticle.mediaDuration}
                  </span>
                </>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl font-serif font-semibold text-slate-900 leading-tight">
              {selectedArticle.title[lang]}
            </h1>

            <p className="text-lg text-slate-700 leading-relaxed max-w-2xl font-medium">
              {selectedArticle.summary[lang]}
            </p>

            <div className="pt-4 border-t border-slate-100 text-base text-slate-700 leading-loose max-w-2xl space-y-4">
              <p>{selectedArticle.body[lang]}</p>
            </div>
          </div>
        </article>

        {/* Public Comment & Moderation Section */}
        <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h2 className="text-xl font-serif font-semibold text-slate-900 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-[#0072CE]" aria-hidden="true" />
              <span>{copy.news.commentsTitle}</span>
            </h2>
            <span className="text-xs font-mono text-slate-500 tabular-nums">
              {comments.length}
            </span>
          </div>

          <form onSubmit={handlePostComment} className="space-y-4">
            {/* Hidden honeypot for anti-spam */}
            <input
              type="text"
              name="website"
              value={websiteHoneypot}
              onChange={(e) => setWebsiteHoneypot(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                minLength={2}
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder={copy.events.fullName}
                className="px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0072CE]"
              />
              <select
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#0072CE]"
              >
                {RWANDA_DISTRICTS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
            <textarea
              required
              minLength={5}
              rows={3}
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder={copy.news.commentPlaceholder}
              className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0072CE]"
            />
            {commentBanner && (
              <div
                className={`p-3 rounded-lg text-xs font-medium border ${
                  commentBanner.type === 'error'
                    ? 'bg-red-50 border-red-200 text-red-800'
                    : commentBanner.type === 'info'
                      ? 'bg-amber-50 border-amber-200 text-amber-900'
                      : 'bg-emerald-50 border-emerald-200 text-emerald-800'
                }`}
              >
                {commentBanner.text}
              </div>
            )}
            <button
              type="submit"
              disabled={submittingComment}
              className="px-5 py-2.5 bg-[#0072CE] hover:bg-[#0A4D8C] disabled:opacity-60 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
            >
              {copy.news.postComment}
            </button>
          </form>

          <div className="space-y-4 pt-4 border-t border-slate-100">
            {loadingComments ? (
              <p className="text-sm text-slate-500">Loading discussion...</p>
            ) : comments.length === 0 ? (
              <p className="text-sm text-slate-500">No comments yet.</p>
            ) : (
              comments.map((c) => (
                <div
                  key={c.id}
                  className="py-3 border-b border-slate-100 last:border-none space-y-1.5"
                >
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-slate-900">{c.authorName}</span>
                    <span aria-hidden="true">·</span>
                    <span>{c.district}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{c.createdAt.slice(0, 10)}</span>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">{c.content}</p>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    );
  }

  const filteredNews = news.filter((item) => {
    if (category !== 'all' && item.category !== category) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const hay = `${item.title[lang]} ${item.summary[lang]} ${item.author}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const categories: [string, string][] = [
    ['all', copy.news.allCategories],
    ['news', copy.news.catNews],
    ['announcement', copy.news.catAnnouncement],
    ['press_release', copy.news.catPress],
    ['gallery', copy.news.catGallery],
    ['documentary', copy.news.catDocumentary],
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">
      <header className="space-y-5 border-b border-slate-200 pb-8">
        <h1 className="text-3xl sm:text-4xl font-serif font-semibold text-slate-900">
          {copy.news.title}
        </h1>
        <p className="text-base text-slate-600 max-w-3xl leading-relaxed">
          {copy.news.subtitle}
        </p>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-2">
          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200">
            {categories.map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setCategory(key)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  category === key
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-80">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={copy.news.searchPlaceholder}
              className="w-full pl-10 pr-4 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0072CE]"
            />
          </div>
        </div>
      </header>

      {filteredNews.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center text-sm text-slate-500">
          {copy.news.noResults}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNews.map((item) => (
            <article
              key={item.id}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col"
            >
              <div className="relative h-48 bg-slate-100 overflow-hidden">
                <ResilientImage
                  src={item.imageUrl}
                  alt={item.title[lang]}
                  className="w-full h-full object-cover"
                />
                {item.category === 'documentary' && item.mediaDuration && (
                  <div className="absolute bottom-3 right-3 bg-slate-950/80 text-white px-2.5 py-1 rounded text-xs font-mono flex items-center gap-1.5">
                    <Film className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="tabular-nums">{item.mediaDuration}</span>
                  </div>
                )}
                {item.category === 'gallery' && (
                  <div className="absolute bottom-3 right-3 bg-slate-950/80 text-white px-2.5 py-1 rounded text-xs font-mono flex items-center gap-1.5">
                    <ImageIcon className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Gallery</span>
                  </div>
                )}
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold uppercase tracking-wider text-[#0A4D8C]">
                      {item.category.replace('_', ' ')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{item.publishedAt}</span>
                  </div>
                  <h2 className="text-lg font-serif font-semibold text-slate-900 leading-snug">
                    {item.title[lang]}
                  </h2>
                  <p className="text-sm text-slate-600 line-clamp-3 leading-relaxed">
                    {item.summary[lang]}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-500 truncate">{item.author}</span>
                  <button
                    type="button"
                    onClick={() => onSelectArticle(item.id)}
                    className="text-xs font-semibold text-[#0072CE] hover:text-[#0A4D8C] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copy.sections.readArticle} →
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Curated Photo Archive Strip */}
      {mediaAssets.length > 0 && (
        <section className="pt-6 border-t border-slate-200 space-y-6">
          <h2 className="text-2xl font-serif font-semibold text-slate-900">
            {copy.news.catGallery}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {mediaAssets.slice(0, 8).map((asset) => (
              <figure
                key={asset.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden"
              >
                <div className="h-40 bg-slate-100">
                  <ResilientImage
                    src={asset.url}
                    alt={asset.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="p-4 space-y-1">
                  <p className="text-sm font-semibold text-slate-900 truncate">{asset.title}</p>
                  <p className="text-xs text-slate-500 line-clamp-2">{asset.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
