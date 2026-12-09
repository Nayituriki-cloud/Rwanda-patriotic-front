import { ArrowRight, Calendar, MapPin } from 'lucide-react';
import type {
  DevelopmentProject,
  LanguageCode,
  NewsItem,
  PlatformEvent,
} from '../../types/platform.ts';
import { UI_COPY } from '../../i18n/translations.ts';
import { ResilientImage } from '../ResilientImage.tsx';

export type ActiveView =
  | 'home'
  | 'about'
  | 'development'
  | 'news'
  | 'events'
  | 'settings'
  | 'admin';

interface HomeViewProps {
  lang: LanguageCode;
  news: NewsItem[];
  developmentProjects: DevelopmentProject[];
  events: PlatformEvent[];
  onNavigate: (view: ActiveView) => void;
  onSelectArticle: (articleId: string) => void;
  onOpenEducationTab: () => void;
  onRegisterEvent: (event: PlatformEvent) => void;
}

export function HomeView({
  lang,
  news,
  developmentProjects,
  events,
  onNavigate,
  onSelectArticle,
  onOpenEducationTab,
  onRegisterEvent,
}: HomeViewProps) {
  const copy = UI_COPY[lang];
  const leadNews = news.find((n) => n.featured) || news[0];
  const secondaryNews = news.filter((n) => n.id !== leadNews?.id).slice(0, 2);
  const featuredProjects = developmentProjects.slice(0, 3);
  const upcomingEvents = events.filter((e) => e.status === 'upcoming').slice(0, 2);

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
              <div className="space-y-5">
                <p className="text-xs font-semibold tracking-widest uppercase text-[#0A4D8C]">
                  {copy.hero.eyebrow}
                </p>
                <h1 className="text-4xl sm:text-5xl font-serif font-semibold tracking-tight text-slate-900 leading-[1.12]">
                  {copy.hero.title}
                </h1>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  {copy.hero.subtitle}
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('development')}
                    className="inline-flex items-center gap-2 px-5 py-3 bg-[#0072CE] hover:bg-[#0A4D8C] text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>{copy.hero.primaryCta}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={onOpenEducationTab}
                    className="inline-flex items-center gap-2 px-5 py-3 bg-slate-100 hover:bg-slate-200 text-slate-900 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>{copy.hero.secondaryCta}</span>
                  </button>
                </div>

                <div className="pt-4 border-t border-slate-200 text-xs text-slate-500 leading-relaxed">
                  <span className="font-semibold text-[#15803D]">{copy.slogan}</span>
                  <span className="mx-2 text-slate-300" aria-hidden="true">
                    /
                  </span>
                  <span>{copy.independenceNotice}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-72 sm:h-96 lg:h-full min-h-[340px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                <ResilientImage
                  src="/src/assets/images/hero_kigali_skyline_1796851654581.jpg"
                  alt="Kigali skyline and Convention Centre at golden hour"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent p-6 text-white">
                  <p className="text-xs font-mono tracking-wider uppercase text-amber-300">
                    Kigali · Rwanda
                  </p>
                  <p className="text-sm font-medium mt-1 text-slate-100">
                    {copy.slogan}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width 4-Column Proof Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-12 pt-8 border-t border-slate-200">
            <div>
              <p className="text-xs text-slate-500">{copy.hero.proofPillar1Label}</p>
              <p className="text-xl font-semibold text-slate-900 mt-1 tabular-nums">
                {copy.hero.proofPillar1Value}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">{copy.hero.proofPillar2Label}</p>
              <p className="text-xl font-semibold text-slate-900 mt-1 tabular-nums">
                {copy.hero.proofPillar2Value}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">{copy.hero.proofPillar3Label}</p>
              <p className="text-xl font-semibold text-slate-900 mt-1 tabular-nums">
                {copy.hero.proofPillar3Value}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">{copy.hero.proofPillar4Label}</p>
              <p className="text-xl font-semibold text-slate-900 mt-1 tabular-nums">
                {copy.hero.proofPillar4Value}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Latest News & Briefings (3-Tier Editorial Salience) */}
      <section className="max-w-7xl mx-auto px-6 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-slate-900">
              {copy.sections.latestNews}
            </h2>
            <p className="text-sm text-slate-600 mt-1">{copy.sections.latestNewsSub}</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('news')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0072CE] hover:text-[#0A4D8C] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{copy.sections.viewAll}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {leadNews && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <article className="lg:col-span-7 bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
              <div className="h-64 sm:h-80 bg-slate-100 overflow-hidden">
                <ResilientImage
                  src={leadNews.imageUrl}
                  alt={leadNews.title[lang]}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold uppercase tracking-wider text-[#0A4D8C]">
                      {leadNews.category.replace('_', ' ')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{leadNews.publishedAt}</span>
                    <span aria-hidden="true">·</span>
                    <span>{leadNews.author}</span>
                  </div>
                  <h3 className="text-2xl font-serif font-semibold text-slate-900 leading-snug">
                    {leadNews.title[lang]}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {leadNews.summary[lang]}
                  </p>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => onSelectArticle(leadNews.id)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0072CE] hover:text-[#0A4D8C] cursor-pointer"
                  >
                    <span>{copy.sections.readArticle}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>

            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              {secondaryNews.map((item) => (
                <article
                  key={item.id}
                  className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-4 flex-1"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold uppercase tracking-wider text-[#15803D]">
                        {item.category.replace('_', ' ')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{item.publishedAt}</span>
                    </div>
                    <h3 className="text-lg font-serif font-semibold text-slate-900 leading-snug">
                      {item.title[lang]}
                    </h3>
                    <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">
                      {item.summary[lang]}
                    </p>
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={() => onSelectArticle(item.id)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0072CE] hover:text-[#0A4D8C] cursor-pointer"
                    >
                      <span>{copy.sections.readArticle}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Featured National Development Pillars */}
      <section className="bg-slate-100/80 border-y border-slate-200 py-14">
        <div className="max-w-7xl mx-auto px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-slate-900">
                {copy.sections.featuredDev}
              </h2>
              <p className="text-sm text-slate-600 mt-1">{copy.sections.featuredDevSub}</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('development')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0072CE] hover:text-[#0A4D8C] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{copy.sections.viewAll}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <div
                key={project.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col"
              >
                <div className="h-44 bg-slate-100 overflow-hidden">
                  <ResilientImage
                    src={project.imageUrl}
                    alt={project.title[lang]}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold uppercase tracking-wider text-[#15803D]">
                        {copy.development.sectorLabels[project.sector] || project.sector}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{project.timeframe}</span>
                    </div>
                    <h3 className="text-lg font-serif font-semibold text-slate-900">
                      {project.title[lang]}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {project.summary[lang]}
                    </p>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-slate-100">
                    {project.metrics.slice(0, 1).map((m, i) => (
                      <div key={i} className="flex items-baseline justify-between text-sm">
                        <span className="text-slate-500">{m.label[lang]}</span>
                        <span className="font-mono font-semibold text-slate-900 tabular-nums">
                          {m.value} {m.unit}
                        </span>
                      </div>
                    ))}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs text-slate-500">
                        <span>{copy.development.progressLabel}</span>
                        <span className="font-mono font-semibold text-slate-800 tabular-nums">
                          {project.progressPercent}%
                        </span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#15803D] rounded-full"
                          style={{ width: `${project.progressPercent}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Civic Events */}
      <section className="max-w-7xl mx-auto px-6 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-slate-900">
              {copy.sections.upcomingEvents}
            </h2>
            <p className="text-sm text-slate-600 mt-1">{copy.sections.upcomingEventsSub}</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('events')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0072CE] hover:text-[#0A4D8C] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{copy.sections.viewAll}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {upcomingEvents.map((evt) => {
            const seatsLeft = Math.max(0, evt.capacity - evt.registeredCount);
            return (
              <div
                key={evt.id}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold uppercase tracking-wider text-[#D97706]">
                      {evt.type.replace('_', ' ')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{evt.district}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      {seatsLeft} {copy.events.seatsLeft}
                    </span>
                  </div>
                  <h3 className="text-xl font-serif font-semibold text-slate-900">
                    {evt.title[lang]}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {evt.description[lang]}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                  <div className="space-y-1 text-xs text-slate-600">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                      <span className="font-mono tabular-nums">
                        {evt.date} · {evt.time}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                      <span>{evt.location}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRegisterEvent(evt)}
                    className="px-4 py-2 bg-[#0072CE] hover:bg-[#0A4D8C] text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copy.events.registerBtn}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
