import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import type {
  DevelopmentProject,
  EducationalModule,
  EventTicket,
  LanguageCode,
  MediaAsset,
  NewsItem,
  PlatformEvent,
  PublicAdminUser,
} from './types/platform.ts';
import { LANGUAGE_LABELS, UI_COPY } from './i18n/translations.ts';
import { HomeView, type ActiveView } from './components/views/HomeView.tsx';
import {
  AboutEducationView,
  type AboutTab,
} from './components/views/AboutEducationView.tsx';
import { DevelopmentView } from './components/views/DevelopmentView.tsx';
import { NewsMediaView } from './components/views/NewsMediaView.tsx';
import { EventsCommunityView } from './components/views/EventsCommunityView.tsx';
import { SettingsView } from './components/views/SettingsView.tsx';
import { AdminDashboardView } from './components/views/AdminDashboardView.tsx';
import { EventRegistrationModal } from './components/EventRegistrationModal.tsx';

function getInitialLanguage(): LanguageCode {
  try {
    const stored = localStorage.getItem('rpf_digital_lang');
    if (stored === 'rw' || stored === 'en' || stored === 'fr' || stored === 'sw') {
      return stored;
    }
  } catch {
    // ignore storage access issues
  }
  return 'en';
}

function getInitialTickets(): EventTicket[] {
  try {
    const raw = localStorage.getItem('rpf_digital_tickets');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore
  }
  return [];
}

export default function App() {
  const [lang, setLang] = useState<LanguageCode>(getInitialLanguage);
  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [aboutTab, setAboutTab] = useState<AboutTab>('overview');
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Public content loaded from backend API
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [news, setNews] = useState<NewsItem[]>([]);
  const [developmentProjects, setDevelopmentProjects] = useState<DevelopmentProject[]>([]);
  const [events, setEvents] = useState<PlatformEvent[]>([]);
  const [educationalModules, setEducationalModules] = useState<EducationalModule[]>([]);
  const [mediaAssets, setMediaAssets] = useState<MediaAsset[]>([]);

  // Registration & ticket wallet state
  const [registeringEvent, setRegisteringEvent] = useState<PlatformEvent | null>(null);
  const [savedTickets, setSavedTickets] = useState<EventTicket[]>(getInitialTickets);

  // Admin session held strictly in React memory (never localStorage)
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [currentAdmin, setCurrentAdmin] = useState<PublicAdminUser | null>(null);

  const copy = UI_COPY[lang];

  const fetchOverview = async () => {
    try {
      setLoadError(null);
      const res = await fetch('/api/overview');
      if (!res.ok) throw new Error('Unable to load platform data.');
      const data = await res.json();
      setNews(Array.isArray(data.news) ? data.news : []);
      setDevelopmentProjects(
        Array.isArray(data.developmentProjects) ? data.developmentProjects : [],
      );
      setEvents(Array.isArray(data.events) ? data.events : []);
      setEducationalModules(
        Array.isArray(data.educationalModules) ? data.educationalModules : [],
      );
      setMediaAssets(Array.isArray(data.mediaAssets) ? data.mediaAssets : []);
    } catch {
      setLoadError('Could not connect to platform services. Please refresh.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOverview();
  }, []);

  const handleChangeLanguage = (nextLang: LanguageCode) => {
    setLang(nextLang);
    try {
      localStorage.setItem('rpf_digital_lang', nextLang);
    } catch {
      // ignore
    }
  };

  const navigateTo = (view: ActiveView) => {
    setActiveView(view);
    if (view !== 'news') {
      setSelectedArticleId(null);
    }
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectArticle = (articleId: string) => {
    setSelectedArticleId(articleId);
    setActiveView('news');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenEducationTab = () => {
    setAboutTab('education');
    setActiveView('about');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTicketIssued = (ticket: EventTicket) => {
    setSavedTickets((prev) => {
      const filtered = prev.filter((t) => t.ticketCode !== ticket.ticketCode);
      const updated = [ticket, ...filtered];
      try {
        localStorage.setItem('rpf_digital_tickets', JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
    fetchOverview();
  };

  const navItems: { view: ActiveView; label: string }[] = [
    { view: 'home', label: copy.nav.home },
    { view: 'about', label: copy.nav.about },
    { view: 'development', label: copy.nav.development },
    { view: 'news', label: copy.nav.news },
    { view: 'events', label: copy.nav.events },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      {/* Subtle 3px Rwanda National Flag Accent Hairline */}
      <div className="h-1 w-full grid grid-cols-12" aria-hidden="true">
        <div className="col-span-6 bg-[#0072CE]" />
        <div className="col-span-3 bg-[#EAB308]" />
        <div className="col-span-3 bg-[#15803D]" />
      </div>

      {/* Top Navigation Bar (Strict 3-Zone Contract) */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="font-serif text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copy.brandTitle}
          </button>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            {navItems.map((item) => {
              const isActive = activeView === item.view;
              return (
                <button
                  key={item.view}
                  type="button"
                  onClick={() => {
                    if (item.view === 'about') setAboutTab('overview');
                    navigateTo(item.view);
                  }}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 cursor-pointer ${
                    isActive
                      ? 'text-slate-900 border-[#0072CE]'
                      : 'border-transparent hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action + mobile menu button */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigateTo('settings')}
              className="hidden md:inline-flex px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copy.nav.settings}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="md:hidden p-2 text-slate-700 hover:bg-slate-100 rounded-lg cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-6 py-4 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.view}
                type="button"
                onClick={() => {
                  if (item.view === 'about') setAboutTab('overview');
                  navigateTo(item.view);
                }}
                className={`block w-full text-left py-2 text-sm font-medium ${
                  activeView === item.view ? 'text-[#0072CE]' : 'text-slate-700'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => navigateTo('settings')}
              className="block w-full text-left py-2 text-sm font-semibold text-slate-900 border-t border-slate-100 mt-2 pt-3"
            >
              {copy.nav.settings}
            </button>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {loadError && (
          <div className="max-w-7xl mx-auto px-6 pt-6">
            <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-sm text-red-800 flex items-center justify-between">
              <span>{loadError}</span>
              <button
                type="button"
                onClick={fetchOverview}
                className="text-xs font-semibold underline cursor-pointer"
              >
                Retry
              </button>
            </div>
          </div>
        )}

        {loading ? (
          <div className="max-w-7xl mx-auto px-6 py-16 space-y-8">
            <div className="h-80 bg-slate-200/70 rounded-xl animate-pulse" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="h-48 bg-slate-200/70 rounded-xl animate-pulse" />
              <div className="h-48 bg-slate-200/70 rounded-xl animate-pulse" />
              <div className="h-48 bg-slate-200/70 rounded-xl animate-pulse" />
            </div>
          </div>
        ) : (
          <>
            {activeView === 'home' && (
              <HomeView
                lang={lang}
                news={news}
                developmentProjects={developmentProjects}
                events={events}
                onNavigate={navigateTo}
                onSelectArticle={handleSelectArticle}
                onOpenEducationTab={handleOpenEducationTab}
                onRegisterEvent={setRegisteringEvent}
              />
            )}

            {activeView === 'about' && (
              <AboutEducationView
                lang={lang}
                modules={educationalModules}
                initialTab={aboutTab}
              />
            )}

            {activeView === 'development' && (
              <DevelopmentView lang={lang} projects={developmentProjects} />
            )}

            {activeView === 'news' && (
              <NewsMediaView
                lang={lang}
                news={news}
                mediaAssets={mediaAssets}
                selectedArticleId={selectedArticleId}
                onSelectArticle={setSelectedArticleId}
              />
            )}

            {activeView === 'events' && (
              <EventsCommunityView
                lang={lang}
                events={events}
                onRegisterEvent={setRegisteringEvent}
              />
            )}

            {activeView === 'settings' && (
              <SettingsView
                lang={lang}
                onChangeLang={handleChangeLanguage}
                savedTickets={savedTickets}
                onOpenAdmin={() => navigateTo('admin')}
              />
            )}

            {activeView === 'admin' && (
              <AdminDashboardView
                authToken={adminToken}
                currentAdmin={currentAdmin}
                onAuthenticated={(token, user) => {
                  setAdminToken(token);
                  setCurrentAdmin(user);
                }}
                onLogout={() => {
                  setAdminToken(null);
                  setCurrentAdmin(null);
                }}
                onDataMutated={fetchOverview}
              />
            )}
          </>
        )}
      </main>

      {/* Event Registration & Digital Ticketing Modal */}
      <EventRegistrationModal
        lang={lang}
        event={registeringEvent}
        onClose={() => setRegisteringEvent(null)}
        onTicketIssued={handleTicketIssued}
      />

      {/* Institutional & Transparency Footer */}
      <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 mt-auto">
        <div className="max-w-7xl mx-auto px-6 py-12 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-6 space-y-3">
              <p className="font-serif text-lg font-semibold text-white">
                {copy.brandTitle}
              </p>
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-300">
                {copy.footer.disclaimerTitle}
              </p>
              <p className="text-sm text-slate-400 leading-relaxed max-w-xl">
                {copy.footer.disclaimerBody}
              </p>
            </div>

            <div className="md:col-span-3 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                {copy.footer.quickLinks}
              </p>
              <ul className="space-y-2 text-sm">
                {navItems.map((item) => (
                  <li key={item.view}>
                    <button
                      type="button"
                      onClick={() => navigateTo(item.view)}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('admin')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {copy.settings.openAdminBtn}
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                {copy.footer.civicPillars}
              </p>
              <p className="text-sm text-white font-serif">{copy.slogan}</p>
              <div className="flex flex-wrap gap-2 pt-2">
                {(['rw', 'en', 'fr', 'sw'] as LanguageCode[]).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => handleChangeLanguage(code)}
                    className={`px-2.5 py-1 text-xs font-mono rounded border transition-colors cursor-pointer ${
                      lang === code
                        ? 'bg-[#0072CE] border-[#0072CE] text-white'
                        : 'border-slate-700 text-slate-400 hover:text-white'
                    }`}
                  >
                    {LANGUAGE_LABELS[code].code}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-800 text-xs text-slate-500">
            {copy.footer.copyright}
          </div>
        </div>
      </footer>
    </div>
  );
}
