import { useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import type { EventTicket, LanguageCode, PlatformEvent } from '../types/platform.ts';
import { RWANDA_DISTRICTS, UI_COPY } from '../i18n/translations.ts';
import { QrMatrix } from './QrMatrix.tsx';

interface EventRegistrationModalProps {
  lang: LanguageCode;
  event: PlatformEvent | null;
  onClose: () => void;
  onTicketIssued: (ticket: EventTicket) => void;
}

export function EventRegistrationModal({
  lang,
  event,
  onClose,
  onTicketIssued,
}: EventRegistrationModalProps) {
  const copy = UI_COPY[lang];
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [district, setDistrict] = useState('Gasabo');
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [issuedTicket, setIssuedTicket] = useState<EventTicket | null>(null);

  if (!event) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch(`/api/events/${encodeURIComponent(event.id)}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          district,
          language: lang,
          consentAccepted,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Registration failed.');
      } else {
        setIssuedTicket(data.ticket);
        onTicketIssued(data.ticket);
      }
    } catch {
      setError('Network error while registering.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="event-reg-title"
    >
      <div className="bg-white border border-slate-200 rounded-xl max-w-lg w-full p-6 sm:p-8 space-y-6 relative max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0072CE]">
              {copy.events.modalTitle}
            </p>
            <h2
              id="event-reg-title"
              className="text-xl font-serif font-semibold text-slate-900"
            >
              {event.title[lang]}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close registration modal"
            className="p-2 text-slate-400 hover:text-slate-700 rounded-lg cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {issuedTicket ? (
          <div className="space-y-6">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 flex items-center justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#15803D]">
                  {copy.events.ticketReadyTitle}
                </p>
                <p className="text-lg font-mono font-bold text-slate-900">
                  {issuedTicket.ticketCode}
                </p>
                <p className="text-sm font-medium text-slate-800">{issuedTicket.fullName}</p>
                <p className="text-xs text-slate-600 font-mono tabular-nums">
                  {issuedTicket.eventDate} · {issuedTicket.eventTime}
                </p>
                <p className="text-xs text-slate-500">{issuedTicket.eventLocation}</p>
              </div>
              <QrMatrix value={issuedTicket.ticketCode} size={96} />
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold rounded-lg cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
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
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-700">
                  {copy.events.phone}
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+250 78..."
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0072CE]"
                />
              </div>
            </div>

            <div className="space-y-1">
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

            <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer pt-1">
              <input
                type="checkbox"
                required
                checked={consentAccepted}
                onChange={(e) => setConsentAccepted(e.target.checked)}
                className="mt-0.5 rounded border-slate-300 text-[#0072CE]"
              />
              <span>{copy.events.privacyConsent}</span>
            </label>

            {error && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800">
                {error}
              </div>
            )}

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="px-5 py-2.5 bg-[#0072CE] hover:bg-[#0A4D8C] disabled:opacity-60 text-white text-sm font-semibold rounded-lg cursor-pointer"
              >
                {copy.events.confirmRegistration}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
