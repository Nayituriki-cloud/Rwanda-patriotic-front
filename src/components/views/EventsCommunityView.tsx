import { useState, type FormEvent } from 'react';
import { Calendar, CheckCircle2, MapPin, Ticket } from 'lucide-react';
import type {
  EventTicket,
  LanguageCode,
  PlatformEvent,
  SubmissionType,
} from '../../types/platform.ts';
import { RWANDA_DISTRICTS, UI_COPY } from '../../i18n/translations.ts';
import { ResilientImage } from '../ResilientImage.tsx';
import { QrMatrix } from '../QrMatrix.tsx';

interface EventsCommunityViewProps {
  lang: LanguageCode;
  events: PlatformEvent[];
  onRegisterEvent: (event: PlatformEvent) => void;
}

export function EventsCommunityView({
  lang,
  events,
  onRegisterEvent,
}: EventsCommunityViewProps) {
  const copy = UI_COPY[lang];
  const [eventFilter, setEventFilter] = useState<string>('all');

  // Ticket Verification Lookup
  const [verifyCode, setVerifyCode] = useState('');
  const [verifiedTicket, setVerifiedTicket] = useState<EventTicket | null>(null);
  const [verifyError, setVerifyError] = useState<string | null>(null);

  // Community Submission Form
  const [subType, setSubType] = useState<SubmissionType>('feedback');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [district, setDistrict] = useState('Gasabo');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [skills, setSkills] = useState('');
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [websiteHoneypot, setWebsiteHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{ ok: boolean; text: string } | null>(
    null,
  );

  const filteredEvents = events.filter((e) =>
    eventFilter === 'all' ? true : e.type === eventFilter,
  );

  const handleVerifyTicket = async (e: FormEvent) => {
    e.preventDefault();
    setVerifyError(null);
    setVerifiedTicket(null);
    if (!verifyCode.trim()) return;
    try {
      const res = await fetch(
        `/api/tickets/verify/${encodeURIComponent(verifyCode.trim())}`,
      );
      const data = await res.json();
      if (!res.ok) {
        setVerifyError(data.error || 'Ticket not found.');
      } else {
        setVerifiedTicket(data.ticket);
      }
    } catch {
      setVerifyError('Could not verify ticket code.');
    }
  };

  const handleCommunitySubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitResult(null);
    try {
      const res = await fetch('/api/community/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: subType,
          fullName,
          email,
          district,
          subject,
          message,
          skills: subType === 'volunteer' ? skills : undefined,
          consentAccepted,
          website: websiteHoneypot,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSubmitResult({ ok: false, text: data.error || 'Submission failed.' });
      } else {
        setSubmitResult({ ok: true, text: copy.events.submissionSuccess });
        setSubject('');
        setMessage('');
        setSkills('');
      }
    } catch {
      setSubmitResult({ ok: false, text: 'Network error while submitting.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-16">
      {/* Events Section */}
      <section className="space-y-8">
        <header className="space-y-4 border-b border-slate-200 pb-8">
          <h1 className="text-3xl sm:text-4xl font-serif font-semibold text-slate-900">
            {copy.events.title}
          </h1>
          <p className="text-base text-slate-600 max-w-3xl leading-relaxed">
            {copy.events.subtitle}
          </p>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-2">
            <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200">
              {(
                [
                  ['all', copy.news.allCategories],
                  ['conference', 'Conferences'],
                  ['community', 'Umuganda & Community'],
                  ['youth_forum', 'Youth Forums'],
                  ['public_meeting', 'Public Assemblies'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setEventFilter(key)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    eventFilter === key
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Ticket Code Verifier */}
            <form onSubmit={handleVerifyTicket} className="flex items-center gap-2">
              <input
                type="text"
                value={verifyCode}
                onChange={(e) => setVerifyCode(e.target.value)}
                placeholder={copy.events.verifyTicketPlaceholder}
                className="px-3 py-2 text-xs font-mono bg-white border border-slate-300 rounded-lg w-60 focus:outline-none focus:ring-2 focus:ring-[#0072CE]"
              />
              <button
                type="submit"
                className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copy.events.verifyTicketBtn}
              </button>
            </form>
          </div>

          {verifyError && (
            <p className="text-xs text-red-700 font-medium">{verifyError}</p>
          )}
          {verifiedTicket && (
            <div className="bg-white border border-emerald-200 rounded-xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#15803D]">
                  Verified Digital Ticket · {verifiedTicket.ticketCode}
                </p>
                <p className="text-sm font-semibold text-slate-900">
                  {verifiedTicket.fullName} — {verifiedTicket.eventTitle[lang]}
                </p>
                <p className="text-xs text-slate-600 font-mono tabular-nums">
                  {verifiedTicket.eventDate} · {verifiedTicket.eventTime} ·{' '}
                  {verifiedTicket.eventLocation}
                </p>
              </div>
              <QrMatrix value={verifiedTicket.ticketCode} size={72} />
            </div>
          )}
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredEvents.map((evt) => {
            const seatsLeft = Math.max(0, evt.capacity - evt.registeredCount);
            return (
              <article
                key={evt.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col"
              >
                <div className="h-48 bg-slate-100 overflow-hidden">
                  <ResilientImage
                    src={evt.imageUrl}
                    alt={evt.title[lang]}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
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
                    <h2 className="text-xl font-serif font-semibold text-slate-900">
                      {evt.title[lang]}
                    </h2>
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
                      disabled={seatsLeft === 0 || evt.status !== 'upcoming'}
                      onClick={() => onRegisterEvent(evt)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0072CE] hover:bg-[#0A4D8C] disabled:bg-slate-300 text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Ticket className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{copy.events.registerBtn}</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Community Engagement & Civic Desk */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-10 space-y-8">
        <div className="space-y-2 border-b border-slate-100 pb-6">
          <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-slate-900">
            {copy.events.communityTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-3xl">
            {copy.events.communitySub}
          </p>
        </div>

        <form onSubmit={handleCommunitySubmit} className="space-y-6 max-w-3xl">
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

          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200">
            {(
              [
                ['feedback', copy.events.submitTypeFeedback],
                ['initiative', copy.events.submitTypeInitiative],
                ['volunteer', copy.events.submitTypeVolunteer],
                ['support', copy.events.submitTypeSupport],
              ] as [SubmissionType, string][]
            ).map(([tKey, label]) => (
              <button
                key={tKey}
                type="button"
                onClick={() => setSubType(tKey)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  subType === tKey
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700">
                {copy.events.fullName}
              </label>
              <input
                type="text"
                required
                minLength={2}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0072CE]"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700">
                {copy.events.email}
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0072CE]"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700">
                {copy.events.district}
              </label>
              <select
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#0072CE]"
              >
                {RWANDA_DISTRICTS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700">
              {copy.events.subjectLabel}
            </label>
            <input
              type="text"
              required
              minLength={3}
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0072CE]"
            />
          </div>

          {subType === 'volunteer' && (
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700">
                {copy.events.skillsLabel}
              </label>
              <input
                type="text"
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                placeholder="e.g. Community facilitation, Kinyarwanda/English translation, Youth mentoring"
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0072CE]"
              />
            </div>
          )}

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700">
              {copy.events.messageLabel}
            </label>
            <textarea
              required
              minLength={10}
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0072CE]"
            />
          </div>

          <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
            <input
              type="checkbox"
              required
              checked={consentAccepted}
              onChange={(e) => setConsentAccepted(e.target.checked)}
              className="mt-0.5 rounded border-slate-300 text-[#0072CE] focus:ring-[#0072CE]"
            />
            <span>{copy.events.privacyConsent}</span>
          </label>

          {submitResult && (
            <div
              className={`p-3.5 rounded-lg text-xs font-medium flex items-center gap-2 border ${
                submitResult.ok
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-red-50 border-red-200 text-red-800'
              }`}
            >
              {submitResult.ok && (
                <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0" aria-hidden="true" />
              )}
              <span>{submitResult.text}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="px-6 py-3 bg-[#15803D] hover:bg-[#166534] disabled:opacity-60 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
          >
            {copy.events.sendSubmission}
          </button>
        </form>
      </section>
    </div>
  );
}
