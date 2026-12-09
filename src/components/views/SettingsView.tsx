import { Globe, Lock, ShieldCheck, Ticket } from 'lucide-react';
import type { EventTicket, LanguageCode } from '../../types/platform.ts';
import { LANGUAGE_LABELS, UI_COPY } from '../../i18n/translations.ts';
import { QrMatrix } from '../QrMatrix.tsx';

interface SettingsViewProps {
  lang: LanguageCode;
  onChangeLang: (lang: LanguageCode) => void;
  savedTickets: EventTicket[];
  onOpenAdmin: () => void;
}

export function SettingsView({
  lang,
  onChangeLang,
  savedTickets,
  onOpenAdmin,
}: SettingsViewProps) {
  const copy = UI_COPY[lang];
  const languages: LanguageCode[] = ['rw', 'en', 'fr', 'sw'];

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 space-y-10">
      <header className="space-y-3 border-b border-slate-200 pb-6">
        <h1 className="text-3xl sm:text-4xl font-serif font-semibold text-slate-900">
          {copy.settings.title}
        </h1>
        <p className="text-base text-slate-600 max-w-2xl leading-relaxed">
          {copy.settings.subtitle}
        </p>
      </header>

      {/* Language Switcher */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5">
        <div className="flex items-start gap-3">
          <Globe className="w-5 h-5 text-[#0072CE] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1">
            <h2 className="text-xl font-serif font-semibold text-slate-900">
              {copy.settings.languageSection}
            </h2>
            <p className="text-sm text-slate-600">{copy.settings.languageDesc}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          {languages.map((code) => {
            const info = LANGUAGE_LABELS[code];
            const active = lang === code;
            return (
              <button
                key={code}
                type="button"
                onClick={() => onChangeLang(code)}
                className={`p-4 rounded-xl border text-left transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0072CE]/5 border-[#0072CE] text-slate-900'
                    : 'bg-white border-slate-200 hover:border-slate-300 text-slate-700'
                }`}
              >
                <span className="text-xs font-mono font-semibold text-[#0A4D8C]">
                  {info.code}
                </span>
                <p className="text-sm font-semibold mt-1">{info.native}</p>
                <p className="text-xs text-slate-500">{info.name}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Saved Digital Tickets */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5">
        <div className="flex items-start gap-3">
          <Ticket className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5" aria-hidden="true" />
          <h2 className="text-xl font-serif font-semibold text-slate-900">
            {copy.settings.savedTicketsSection}
          </h2>
        </div>

        {savedTickets.length === 0 ? (
          <p className="text-sm text-slate-500">{copy.settings.noSavedTickets}</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {savedTickets.map((t) => (
              <div
                key={t.id}
                className="border border-slate-200 rounded-xl p-5 flex items-center justify-between gap-4"
              >
                <div className="space-y-1 min-w-0">
                  <p className="text-xs font-mono font-semibold text-[#0072CE]">
                    {t.ticketCode}
                  </p>
                  <p className="text-sm font-semibold text-slate-900 truncate">
                    {t.eventTitle[lang]}
                  </p>
                  <p className="text-xs text-slate-600">{t.fullName}</p>
                  <p className="text-xs text-slate-500 font-mono tabular-nums">
                    {t.eventDate} · {t.eventLocation}
                  </p>
                </div>
                <QrMatrix value={t.ticketCode} size={72} />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Privacy & Transparency */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-3">
        <div className="flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-2">
            <h2 className="text-xl font-serif font-semibold text-slate-900">
              {copy.settings.privacySection}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {copy.settings.privacyBody}
            </p>
          </div>
        </div>
      </section>

      {/* Administration Entry */}
      <section className="bg-slate-900 text-white rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="flex items-center gap-2 text-amber-300 text-xs font-semibold uppercase tracking-wider">
            <Lock className="w-4 h-4" aria-hidden="true" />
            <span>RBAC + 2FA Protected</span>
          </div>
          <h2 className="text-xl font-serif font-semibold">
            {copy.settings.adminSection}
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            {copy.settings.adminDesc}
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenAdmin}
          className="px-5 py-3 bg-[#0072CE] hover:bg-[#0A4D8C] text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {copy.settings.openAdminBtn}
        </button>
      </section>
    </div>
  );
}
