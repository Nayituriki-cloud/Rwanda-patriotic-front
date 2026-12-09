import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  BarChart3,
  Calendar,
  Check,
  Download,
  FileText,
  Image as ImageIcon,
  Inbox,
  KeyRound,
  LogOut,
  MessageSquare,
  Plus,
  Shield,
  Trash2,
  Users,
} from 'lucide-react';
import type {
  AdminRole,
  CommunitySubmission,
  EventTicket,
  MediaAsset,
  NewsCategory,
  NewsItem,
  PlatformEvent,
  PublicAdminUser,
  PublicComment,
} from '../../types/platform.ts';
import { ResilientImage } from '../ResilientImage.tsx';

type AdminTab =
  | 'analytics'
  | 'news'
  | 'events'
  | 'comments'
  | 'submissions'
  | 'media'
  | 'users'
  | 'security';

interface AdminDashboardViewProps {
  authToken: string | null;
  currentAdmin: PublicAdminUser | null;
  onAuthenticated: (token: string, user: PublicAdminUser) => void;
  onLogout: () => void;
  onDataMutated: () => void;
}

interface AnalyticsPayload {
  summary: {
    totalNews: number;
    publishedNews: number;
    totalEvents: number;
    totalTickets: number;
    capacityFillRate: number;
    totalComments: number;
    pendingComments: number;
    totalSubmissions: number;
    newSubmissions: number;
    totalMedia: number;
    activeAdmins: number;
  };
  topDistricts: { district: string; count: number }[];
  categoryBreakdown: { category: string; count: number }[];
}

export function AdminDashboardView({
  authToken,
  currentAdmin,
  onAuthenticated,
  onLogout,
  onDataMutated,
}: AdminDashboardViewProps) {
  const [authStatus, setAuthStatus] = useState<{
    loading: boolean;
    initialized: boolean;
    hasEnvPasscode: boolean;
  }>({ loading: true, initialized: true, hasEnvPasscode: false });

  // Login / First-Run Claim State
  const [claimName, setClaimName] = useState('');
  const [claimEmail, setClaimEmail] = useState('');
  const [claimPassword, setClaimPassword] = useState('');
  const [claimEnable2fa, setClaimEnable2fa] = useState(true);
  const [claimProvisioning, setClaimProvisioning] = useState<{
    secret: string;
    otpauthUrl: string;
    currentCodePreview: string;
  } | null>(null);

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginTotp, setLoginTotp] = useState('');
  const [needsTotpStep, setNeedsTotpStep] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authBusy, setAuthBusy] = useState(false);

  // Dashboard Data State
  const [activeTab, setActiveTab] = useState<AdminTab>('analytics');
  const [analytics, setAnalytics] = useState<AnalyticsPayload | null>(null);
  const [newsList, setNewsList] = useState<NewsItem[]>([]);
  const [eventsList, setEventsList] = useState<PlatformEvent[]>([]);
  const [ticketsList, setTicketsList] = useState<EventTicket[]>([]);
  const [commentsList, setCommentsList] = useState<PublicComment[]>([]);
  const [submissionsList, setSubmissionsList] = useState<CommunitySubmission[]>([]);
  const [mediaList, setMediaList] = useState<MediaAsset[]>([]);
  const [usersList, setUsersList] = useState<PublicAdminUser[]>([]);
  const [actionBanner, setActionBanner] = useState<string | null>(null);

  // Create News Form
  const [newsCategory, setNewsCategory] = useState<NewsCategory>('news');
  const [newsTitleEn, setNewsTitleEn] = useState('');
  const [newsTitleRw, setNewsTitleRw] = useState('');
  const [newsSummaryEn, setNewsSummaryEn] = useState('');
  const [newsBodyEn, setNewsBodyEn] = useState('');
  const [newsFeatured, setNewsFeatured] = useState(false);

  // Create Event Form
  const [evtTitleEn, setEvtTitleEn] = useState('');
  const [evtDescEn, setEvtDescEn] = useState('');
  const [evtDate, setEvtDate] = useState('2027-02-20');
  const [evtTime, setEvtTime] = useState('09:00 – 14:00 CAT');
  const [evtLocation, setEvtLocation] = useState('Kigali Civic Auditorium');
  const [evtDistrict, setEvtDistrict] = useState('Gasabo');
  const [evtCapacity, setEvtCapacity] = useState(300);

  // Media Upload Form
  const [mediaTitle, setMediaTitle] = useState('');
  const [mediaCaption, setMediaCaption] = useState('');
  const [mediaUrl, setMediaUrl] = useState('');

  // Create Admin User Form
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserPassword, setNewUserPassword] = useState('');
  const [newUserRole, setNewUserRole] = useState<AdminRole>('editor');

  // 2FA Setup inside Admin Security tab
  const [twoFaSetup, setTwoFaSetup] = useState<{
    secret: string;
    otpauthUrl: string;
    currentCodePreview: string;
  } | null>(null);
  const [twoFaVerifyCode, setTwoFaVerifyCode] = useState('');

  useEffect(() => {
    fetch('/api/admin/auth/status')
      .then((res) => res.json())
      .then((data) => {
        setAuthStatus({
          loading: false,
          initialized: Boolean(data.initialized),
          hasEnvPasscode: Boolean(data.hasEnvPasscode),
        });
      })
      .catch(() => {
        setAuthStatus({ loading: false, initialized: true, hasEnvPasscode: false });
      });
  }, []);

  const authFetch = async (url: string, init: RequestInit = {}) => {
    const headers = new Headers(init.headers);
    if (authToken) {
      headers.set('Authorization', `Bearer ${authToken}`);
    }
    if (typeof init.body === 'string' && !headers.has('Content-Type')) {
      headers.set('Content-Type', 'application/json');
    }
    return fetch(url, { ...init, headers });
  };

  const loadAdminWorkspace = async () => {
    if (!authToken) return;
    try {
      const [anRes, nwRes, evRes, cmRes, sbRes, mdRes] = await Promise.all([
        authFetch('/api/admin/analytics'),
        authFetch('/api/admin/news'),
        authFetch('/api/admin/events'),
        authFetch('/api/admin/comments'),
        authFetch('/api/admin/submissions'),
        authFetch('/api/admin/media'),
      ]);
      if (anRes.ok) setAnalytics(await anRes.json());
      if (nwRes.ok) setNewsList((await nwRes.json()).items || []);
      if (evRes.ok) {
        const d = await evRes.json();
        setEventsList(d.events || []);
        setTicketsList(d.tickets || []);
      }
      if (cmRes.ok) setCommentsList((await cmRes.json()).comments || []);
      if (sbRes.ok) setSubmissionsList((await sbRes.json()).submissions || []);
      if (mdRes.ok) setMediaList((await mdRes.json()).assets || []);

      if (currentAdmin?.role === 'super_admin') {
        const usRes = await authFetch('/api/admin/users');
        if (usRes.ok) setUsersList((await usRes.json()).users || []);
      }
    } catch {
      setActionBanner('Failed to refresh some dashboard records.');
    }
  };

  useEffect(() => {
    if (authToken) {
      loadAdminWorkspace();
    }
  }, [authToken, currentAdmin?.role]);

  const handleClaimAdmin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthBusy(true);
    setAuthError(null);
    try {
      const res = await fetch('/api/admin/auth/claim', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: claimName,
          email: claimEmail,
          password: claimPassword,
          enableTwoFactor: claimEnable2fa,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || 'Could not initialize administrator.');
      } else {
        if (data.twoFactorProvisioning) {
          setClaimProvisioning(data.twoFactorProvisioning);
        }
        setAuthStatus((prev) => ({ ...prev, initialized: true }));
        onAuthenticated(data.token, data.user);
      }
    } catch {
      setAuthError('Network error while initializing admin.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthBusy(true);
    setAuthError(null);
    try {
      const res = await fetch('/api/admin/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: loginEmail,
          password: loginPassword,
          totpCode: needsTotpStep ? loginTotp : undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || 'Authentication failed.');
      } else if (data.requiresTwoFactor) {
        setNeedsTotpStep(true);
      } else if (data.token && data.user) {
        onAuthenticated(data.token, data.user);
      }
    } catch {
      setAuthError('Network error while signing in.');
    } finally {
      setAuthBusy(false);
    }
  };

  // Unauthenticated View (Claim or Login)
  if (!authToken || !currentAdmin) {
    return (
      <div className="max-w-lg mx-auto px-6 py-16">
        <div className="bg-white border border-slate-200 rounded-xl p-8 space-y-6">
          <div className="space-y-2 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0072CE]">
              <Shield className="w-4 h-4" aria-hidden="true" />
              <span>Administration Console</span>
            </div>
            <h1 className="text-2xl font-serif font-semibold text-slate-900">
              {authStatus.loading
                ? 'Checking Administration Status...'
                : !authStatus.initialized
                  ? 'First-Run Administrator Setup'
                  : 'Administrator Sign-In'}
            </h1>
            <p className="text-sm text-slate-600">
              {!authStatus.initialized
                ? 'Claim the initial Super Administrator account for this workspace. Passwords are hashed on the server with scrypt.'
                : 'Sign in with your administrator credentials and two-factor authentication if enabled.'}
            </p>
          </div>

          {!authStatus.loading && !authStatus.initialized ? (
            <form onSubmit={handleClaimAdmin} className="space-y-4">
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-700">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  minLength={2}
                  value={claimName}
                  onChange={(e) => setClaimName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0072CE]"
                />
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-700">
                  Administrator Email
                </label>
                <input
                  type="email"
                  required
                  value={claimEmail}
                  onChange={(e) => setClaimEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0072CE]"
                />
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-700">
                  Password (min 8 characters)
                </label>
                <input
                  type="password"
                  required
                  minLength={8}
                  value={claimPassword}
                  onChange={(e) => setClaimPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0072CE]"
                />
              </div>
              <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={claimEnable2fa}
                  onChange={(e) => setClaimEnable2fa(e.target.checked)}
                  className="rounded border-slate-300 text-[#0072CE]"
                />
                <span>Enable Two-Factor Authentication (TOTP 2FA) on this account</span>
              </label>
              {authError && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-800">
                  {authError}
                </div>
              )}
              <button
                type="submit"
                disabled={authBusy}
                className="w-full py-2.5 bg-[#0072CE] hover:bg-[#0A4D8C] text-white text-sm font-semibold rounded-lg cursor-pointer"
              >
                Initialize Super Administrator
              </button>
            </form>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-700">
                  Administrator Email
                </label>
                <input
                  type="email"
                  required={!authStatus.hasEnvPasscode}
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0072CE]"
                />
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-700">
                  Password or Configured Passcode
                </label>
                <input
                  type="password"
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0072CE]"
                />
              </div>
              {needsTotpStep && (
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-[#0072CE]">
                    6-Digit Two-Factor Authentication Code
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    value={loginTotp}
                    onChange={(e) => setLoginTotp(e.target.value)}
                    placeholder="123456"
                    className="w-full px-3.5 py-2.5 text-sm font-mono tracking-widest border border-[#0072CE] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0072CE]"
                  />
                </div>
              )}
              {authError && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-800">
                  {authError}
                </div>
              )}
              <button
                type="submit"
                disabled={authBusy}
                className="w-full py-2.5 bg-[#0072CE] hover:bg-[#0A4D8C] text-white text-sm font-semibold rounded-lg cursor-pointer"
              >
                {needsTotpStep ? 'Verify 2FA & Sign In' : 'Sign In to Dashboard'}
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  // ---------- AUTHENTICATED ADMIN HANDLERS ----------

  const handlePublishNews = async (e: FormEvent) => {
    e.preventDefault();
    const res = await authFetch('/api/admin/news', {
      method: 'POST',
      body: JSON.stringify({
        category: newsCategory,
        title: { en: newsTitleEn, rw: newsTitleRw || newsTitleEn },
        summary: { en: newsSummaryEn },
        body: { en: newsBodyEn || newsSummaryEn },
        featured: newsFeatured,
        status: 'published',
      }),
    });
    if (res.ok) {
      setNewsTitleEn('');
      setNewsTitleRw('');
      setNewsSummaryEn('');
      setNewsBodyEn('');
      setActionBanner('News dispatch published.');
      await loadAdminWorkspace();
      onDataMutated();
    } else {
      const d = await res.json();
      setActionBanner(d.error || 'Could not publish news.');
    }
  };

  const handleToggleNewsStatus = async (item: NewsItem) => {
    const nextStatus = item.status === 'published' ? 'draft' : 'published';
    const res = await authFetch(`/api/admin/news/${item.id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status: nextStatus }),
    });
    if (res.ok) {
      await loadAdminWorkspace();
      onDataMutated();
    }
  };

  const handleDeleteNews = async (id: string) => {
    const res = await authFetch(`/api/admin/news/${id}`, { method: 'DELETE' });
    if (res.ok) {
      await loadAdminWorkspace();
      onDataMutated();
    }
  };

  const handleCreateEvent = async (e: FormEvent) => {
    e.preventDefault();
    const res = await authFetch('/api/admin/events', {
      method: 'POST',
      body: JSON.stringify({
        type: 'conference',
        title: { en: evtTitleEn },
        description: { en: evtDescEn },
        date: evtDate,
        time: evtTime,
        location: evtLocation,
        district: evtDistrict,
        capacity: evtCapacity,
      }),
    });
    if (res.ok) {
      setEvtTitleEn('');
      setEvtDescEn('');
      setActionBanner('Event created and published to calendar.');
      await loadAdminWorkspace();
      onDataMutated();
    }
  };

  const handleToggleTicketCheckin = async (ticketId: string) => {
    const res = await authFetch(`/api/admin/tickets/${ticketId}/checkin`, {
      method: 'PATCH',
    });
    if (res.ok) {
      await loadAdminWorkspace();
    }
  };

  const handleModerateComment = async (
    id: string,
    moderationStatus: 'approved' | 'flagged',
  ) => {
    const res = await authFetch(`/api/admin/comments/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ moderationStatus }),
    });
    if (res.ok) {
      await loadAdminWorkspace();
      onDataMutated();
    }
  };

  const handleDeleteComment = async (id: string) => {
    const res = await authFetch(`/api/admin/comments/${id}`, { method: 'DELETE' });
    if (res.ok) {
      await loadAdminWorkspace();
      onDataMutated();
    }
  };

  const handleUpdateSubmission = async (id: string, status: 'reviewed' | 'archived') => {
    const res = await authFetch(`/api/admin/submissions/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      await loadAdminWorkspace();
    }
  };

  const handleFileUploadChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      setActionBanner('Image upload must be under 2 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setMediaUrl(reader.result);
        if (!mediaTitle) setMediaTitle(file.name.replace(/\.[^.]+$/, ''));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddMedia = async (e: FormEvent) => {
    e.preventDefault();
    const res = await authFetch('/api/admin/media', {
      method: 'POST',
      body: JSON.stringify({
        title: mediaTitle,
        caption: mediaCaption || mediaTitle,
        type: 'photo',
        url: mediaUrl,
      }),
    });
    if (res.ok) {
      setMediaTitle('');
      setMediaCaption('');
      setMediaUrl('');
      setActionBanner('Media asset uploaded to archive.');
      await loadAdminWorkspace();
      onDataMutated();
    } else {
      const d = await res.json();
      setActionBanner(d.error || 'Media upload failed.');
    }
  };

  const handleDeleteMedia = async (id: string) => {
    const res = await authFetch(`/api/admin/media/${id}`, { method: 'DELETE' });
    if (res.ok) {
      await loadAdminWorkspace();
      onDataMutated();
    }
  };

  const handleCreateAdminUser = async (e: FormEvent) => {
    e.preventDefault();
    const res = await authFetch('/api/admin/users', {
      method: 'POST',
      body: JSON.stringify({
        fullName: newUserName,
        email: newUserEmail,
        password: newUserPassword,
        role: newUserRole,
      }),
    });
    if (res.ok) {
      setNewUserName('');
      setNewUserEmail('');
      setNewUserPassword('');
      setActionBanner('Staff account created.');
      await loadAdminWorkspace();
    } else {
      const d = await res.json();
      setActionBanner(d.error || 'Could not create user.');
    }
  };

  const handleUpdateUser = async (
    id: string,
    patch: { role?: AdminRole; active?: boolean },
  ) => {
    const res = await authFetch(`/api/admin/users/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(patch),
    });
    if (res.ok) {
      await loadAdminWorkspace();
    }
  };

  const handleDownloadBackup = async () => {
    const res = await authFetch('/api/admin/backup');
    if (!res.ok) {
      setActionBanner('Backup export requires Super Admin role.');
      return;
    }
    const text = await res.text();
    const blob = new Blob([text], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rpf-digital-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleStart2faSetup = async () => {
    const res = await authFetch('/api/admin/auth/2fa/setup', { method: 'POST' });
    if (res.ok) {
      setTwoFaSetup(await res.json());
    }
  };

  const handleVerify2faSetup = async (e: FormEvent) => {
    e.preventDefault();
    const res = await authFetch('/api/admin/auth/2fa/verify', {
      method: 'POST',
      body: JSON.stringify({ code: twoFaVerifyCode }),
    });
    if (res.ok) {
      const data = await res.json();
      onAuthenticated(authToken, data.user);
      setTwoFaSetup(null);
      setTwoFaVerifyCode('');
      setActionBanner('Two-factor authentication is now active.');
    } else {
      const d = await res.json();
      setActionBanner(d.error || 'Invalid 2FA code.');
    }
  };

  const handleDisable2fa = async () => {
    const res = await authFetch('/api/admin/auth/2fa/disable', { method: 'POST' });
    if (res.ok) {
      const data = await res.json();
      onAuthenticated(authToken, data.user);
      setActionBanner('Two-factor authentication disabled.');
    }
  };

  const canEdit =
    currentAdmin.role === 'super_admin' || currentAdmin.role === 'editor';
  const canModerate =
    currentAdmin.role === 'super_admin' || currentAdmin.role === 'moderator';
  const isSuperAdmin = currentAdmin.role === 'super_admin';

  const navTabs: { id: AdminTab; label: string; icon: typeof BarChart3 }[] = [
    { id: 'analytics', label: 'Analytics & Reports', icon: BarChart3 },
    { id: 'news', label: 'News Publishing', icon: FileText },
    { id: 'events', label: 'Events & Tickets', icon: Calendar },
    { id: 'comments', label: 'Comment Moderation', icon: MessageSquare },
    { id: 'submissions', label: 'Citizen Submissions', icon: Inbox },
    { id: 'media', label: 'Media Library', icon: ImageIcon },
    ...(isSuperAdmin
      ? [{ id: 'users' as const, label: 'Users & Roles', icon: Users }]
      : []),
    { id: 'security', label: 'Security & 2FA', icon: KeyRound },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 space-y-8">
      {/* Top Admin Context Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-0.5">
          <p className="text-xs font-mono text-slate-500 uppercase tracking-wider">
            Admin Workspace / {currentAdmin.role.replace('_', ' ')}
          </p>
          <h1 className="text-xl font-serif font-semibold text-slate-900">
            {currentAdmin.fullName} ·{' '}
            <span className="font-sans text-sm font-normal text-slate-500">
              {currentAdmin.email}
            </span>
          </h1>
        </div>
        <div className="flex items-center gap-3">
          {isSuperAdmin && (
            <button
              type="button"
              onClick={handleDownloadBackup}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Export Backup</span>
            </button>
          )}
          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {claimProvisioning && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 space-y-2 text-xs text-amber-950">
          <p className="font-semibold">
            Save your Two-Factor Authentication (2FA) Secret for your authenticator app:
          </p>
          <p className="font-mono">
            Secret: <strong>{claimProvisioning.secret}</strong> · Live code now:{' '}
            <strong>{claimProvisioning.currentCodePreview}</strong>
          </p>
          <button
            type="button"
            onClick={() => setClaimProvisioning(null)}
            className="text-xs font-semibold underline cursor-pointer"
          >
            Dismiss notice
          </button>
        </div>
      )}

      {actionBanner && (
        <div className="bg-slate-900 text-white rounded-xl px-5 py-3 text-xs font-medium flex items-center justify-between">
          <span>{actionBanner}</span>
          <button
            type="button"
            onClick={() => setActionBanner(null)}
            className="text-slate-300 hover:text-white cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Sidebar Navigation */}
        <aside className="lg:col-span-3 bg-white border border-slate-200 rounded-xl p-2 space-y-1">
          {navTabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 text-sm font-medium rounded-lg transition-colors text-left whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#0072CE] text-white'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </aside>

        {/* Main Workspace Viewport */}
        <main className="lg:col-span-9 space-y-6">
          {activeTab === 'analytics' && analytics && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <p className="text-xs text-slate-500">Published News</p>
                  <p className="text-2xl font-mono font-semibold text-slate-900 mt-1 tabular-nums">
                    {analytics.summary.publishedNews} / {analytics.summary.totalNews}
                  </p>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <p className="text-xs text-slate-500">Event Capacity Fill</p>
                  <p className="text-2xl font-mono font-semibold text-[#15803D] mt-1 tabular-nums">
                    {analytics.summary.capacityFillRate}%
                  </p>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <p className="text-xs text-slate-500">Pending Comments</p>
                  <p className="text-2xl font-mono font-semibold text-[#D97706] mt-1 tabular-nums">
                    {analytics.summary.pendingComments}
                  </p>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <p className="text-xs text-slate-500">New Submissions</p>
                  <p className="text-2xl font-mono font-semibold text-[#0072CE] mt-1 tabular-nums">
                    {analytics.summary.newSubmissions}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                  <h2 className="text-base font-semibold text-slate-900">
                    District Engagement Activity
                  </h2>
                  <div className="space-y-3">
                    {analytics.topDistricts.map((row) => (
                      <div
                        key={row.district}
                        className="flex items-center justify-between text-sm border-b border-slate-100 pb-2 last:border-none"
                      >
                        <span className="text-slate-700">{row.district}</span>
                        <span className="font-mono font-semibold text-slate-900 tabular-nums">
                          {row.count}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                  <h2 className="text-base font-semibold text-slate-900">
                    Content Category Distribution
                  </h2>
                  <div className="space-y-3">
                    {analytics.categoryBreakdown.map((row) => (
                      <div
                        key={row.category}
                        className="flex items-center justify-between text-sm border-b border-slate-100 pb-2 last:border-none"
                      >
                        <span className="text-slate-700 capitalize">
                          {row.category.replace('_', ' ')}
                        </span>
                        <span className="font-mono font-semibold text-slate-900 tabular-nums">
                          {row.count}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'news' && (
            <div className="space-y-6">
              {canEdit && (
                <form
                  onSubmit={handlePublishNews}
                  className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
                >
                  <h2 className="text-lg font-serif font-semibold text-slate-900">
                    Publish News or Announcement
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <select
                      value={newsCategory}
                      onChange={(e) => setNewsCategory(e.target.value as NewsCategory)}
                      className="px-3.5 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                    >
                      <option value="news">News Article</option>
                      <option value="announcement">Official Announcement</option>
                      <option value="press_release">Press Release</option>
                      <option value="gallery">Photo Gallery</option>
                      <option value="documentary">Documentary</option>
                    </select>
                    <label className="flex items-center gap-2 text-xs text-slate-700">
                      <input
                        type="checkbox"
                        checked={newsFeatured}
                        onChange={(e) => setNewsFeatured(e.target.checked)}
                      />
                      <span>Feature as Lead Story</span>
                    </label>
                  </div>
                  <input
                    type="text"
                    required
                    value={newsTitleEn}
                    onChange={(e) => setNewsTitleEn(e.target.value)}
                    placeholder="Headline (English)"
                    className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                  <input
                    type="text"
                    value={newsTitleRw}
                    onChange={(e) => setNewsTitleRw(e.target.value)}
                    placeholder="Headline (Kinyarwanda - optional)"
                    className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                  <textarea
                    required
                    rows={2}
                    value={newsSummaryEn}
                    onChange={(e) => setNewsSummaryEn(e.target.value)}
                    placeholder="Concise summary..."
                    className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                  <textarea
                    rows={3}
                    value={newsBodyEn}
                    onChange={(e) => setNewsBodyEn(e.target.value)}
                    placeholder="Full article prose..."
                    className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0072CE] hover:bg-[#0A4D8C] text-white text-xs font-semibold rounded-lg cursor-pointer"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                    <span>Publish Dispatch</span>
                  </button>
                </form>
              )}

              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500">
                    <tr>
                      <th className="py-3 px-4">Title</th>
                      <th className="py-3 px-4">Category</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {newsList.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-50">
                        <td className="py-3 px-4 font-medium text-slate-900">
                          {item.title.en}
                        </td>
                        <td className="py-3 px-4 text-xs text-slate-600 capitalize">
                          {item.category.replace('_', ' ')}
                        </td>
                        <td className="py-3 px-4 text-xs font-mono">
                          {item.status}
                        </td>
                        <td className="py-3 px-4 text-right space-x-2 whitespace-nowrap">
                          {canEdit && (
                            <>
                              <button
                                type="button"
                                onClick={() => handleToggleNewsStatus(item)}
                                className="text-xs font-semibold text-[#0072CE] hover:underline cursor-pointer"
                              >
                                {item.status === 'published' ? 'Unpublish' : 'Publish'}
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteNews(item.id)}
                                className="text-xs font-semibold text-red-600 hover:underline cursor-pointer"
                              >
                                Delete
                              </button>
                            </>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'events' && (
            <div className="space-y-6">
              {canEdit && (
                <form
                  onSubmit={handleCreateEvent}
                  className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
                >
                  <h2 className="text-lg font-serif font-semibold text-slate-900">
                    Schedule New Civic Event
                  </h2>
                  <input
                    type="text"
                    required
                    value={evtTitleEn}
                    onChange={(e) => setEvtTitleEn(e.target.value)}
                    placeholder="Event Title"
                    className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                  <textarea
                    required
                    rows={2}
                    value={evtDescEn}
                    onChange={(e) => setEvtDescEn(e.target.value)}
                    placeholder="Event description..."
                    className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <input
                      type="date"
                      required
                      value={evtDate}
                      onChange={(e) => setEvtDate(e.target.value)}
                      className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
                    />
                    <input
                      type="text"
                      required
                      value={evtTime}
                      onChange={(e) => setEvtTime(e.target.value)}
                      placeholder="09:00 – 14:00 CAT"
                      className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
                    />
                    <input
                      type="text"
                      required
                      value={evtDistrict}
                      onChange={(e) => setEvtDistrict(e.target.value)}
                      placeholder="District"
                      className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
                    />
                    <input
                      type="number"
                      min={10}
                      max={10000}
                      value={evtCapacity}
                      onChange={(e) => setEvtCapacity(Number(e.target.value))}
                      className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
                    />
                  </div>
                  <input
                    type="text"
                    required
                    value={evtLocation}
                    onChange={(e) => setEvtLocation(e.target.value)}
                    placeholder="Venue location"
                    className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#15803D] hover:bg-[#166534] text-white text-xs font-semibold rounded-lg cursor-pointer"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                    <span>Create Event</span>
                  </button>
                </form>
              )}

              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="p-4 border-b border-slate-200 font-semibold text-sm text-slate-900">
                  Registered Digital Event Tickets ({ticketsList.length})
                </div>
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500">
                    <tr>
                      <th className="py-3 px-4">Code</th>
                      <th className="py-3 px-4">Attendee</th>
                      <th className="py-3 px-4">District</th>
                      <th className="py-3 px-4">Check-In</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {ticketsList.map((t) => (
                      <tr key={t.id}>
                        <td className="py-3 px-4 font-mono text-xs font-semibold text-[#0072CE]">
                          {t.ticketCode}
                        </td>
                        <td className="py-3 px-4">{t.fullName}</td>
                        <td className="py-3 px-4 text-xs text-slate-600">{t.district}</td>
                        <td className="py-3 px-4">
                          <button
                            type="button"
                            onClick={() => handleToggleTicketCheckin(t.id)}
                            className={`px-2.5 py-1 text-xs font-semibold rounded cursor-pointer ${
                              t.checkedIn
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-slate-100 text-slate-700'
                            }`}
                          >
                            {t.checkedIn ? 'Checked In' : 'Mark Checked In'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'comments' && (
            <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100">
              {commentsList.map((c) => (
                <div
                  key={c.id}
                  className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-slate-900">{c.authorName}</span>
                      <span>·</span>
                      <span>{c.district}</span>
                      <span>·</span>
                      <span className="font-mono uppercase">{c.moderationStatus}</span>
                      <span>·</span>
                      <span className="font-mono tabular-nums">Spam: {c.spamScore}</span>
                    </div>
                    <p className="text-sm text-slate-700">{c.content}</p>
                  </div>
                  {canModerate && (
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleModerateComment(c.id, 'approved')}
                        className="px-3 py-1.5 text-xs font-semibold bg-emerald-50 text-emerald-800 rounded-lg cursor-pointer"
                      >
                        Approve
                      </button>
                      <button
                        type="button"
                        onClick={() => handleModerateComment(c.id, 'flagged')}
                        className="px-3 py-1.5 text-xs font-semibold bg-amber-50 text-amber-800 rounded-lg cursor-pointer"
                      >
                        Flag
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteComment(c.id)}
                        className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                        aria-label="Delete comment"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {activeTab === 'submissions' && (
            <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100">
              {submissionsList.map((s) => (
                <div key={s.id} className="p-5 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold uppercase text-[#0072CE]">
                        {s.type}
                      </span>
                      <span>·</span>
                      <span className="font-semibold text-slate-900">{s.fullName}</span>
                      <span>·</span>
                      <span>{s.district}</span>
                      <span>·</span>
                      <span className="font-mono uppercase">{s.status}</span>
                    </div>
                    {canModerate && (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleUpdateSubmission(s.id, 'reviewed')}
                          className="px-2.5 py-1 text-xs font-semibold bg-emerald-50 text-emerald-800 rounded cursor-pointer"
                        >
                          Mark Reviewed
                        </button>
                        <button
                          type="button"
                          onClick={() => handleUpdateSubmission(s.id, 'archived')}
                          className="px-2.5 py-1 text-xs font-semibold bg-slate-100 text-slate-700 rounded cursor-pointer"
                        >
                          Archive
                        </button>
                      </div>
                    )}
                  </div>
                  <p className="text-sm font-semibold text-slate-900">{s.subject}</p>
                  <p className="text-sm text-slate-600">{s.message}</p>
                  {s.skills && (
                    <p className="text-xs text-slate-500">Skills: {s.skills}</p>
                  )}
                </div>
              ))}
            </div>
          )}

          {activeTab === 'media' && (
            <div className="space-y-6">
              {canEdit && (
                <form
                  onSubmit={handleAddMedia}
                  className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
                >
                  <h2 className="text-lg font-serif font-semibold text-slate-900">
                    Upload or Register Media Asset
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      value={mediaTitle}
                      onChange={(e) => setMediaTitle(e.target.value)}
                      placeholder="Asset Title"
                      className="px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
                    />
                    <input
                      type="text"
                      value={mediaCaption}
                      onChange={(e) => setMediaCaption(e.target.value)}
                      placeholder="Caption"
                      className="px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="text"
                      required
                      value={mediaUrl}
                      onChange={(e) => setMediaUrl(e.target.value)}
                      placeholder="HTTPS URL or upload image below..."
                      className="flex-1 px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
                    />
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={handleFileUploadChange}
                      className="text-xs text-slate-600"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#0072CE] hover:bg-[#0A4D8C] text-white text-xs font-semibold rounded-lg cursor-pointer"
                  >
                    Save to Media Archive
                  </button>
                </form>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {mediaList.map((m) => (
                  <div
                    key={m.id}
                    className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col"
                  >
                    <div className="h-36 bg-slate-100">
                      <ResilientImage
                        src={m.url}
                        alt={m.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-4 flex items-center justify-between gap-2">
                      <p className="text-xs font-semibold text-slate-900 truncate">
                        {m.title}
                      </p>
                      {canEdit && (
                        <button
                          type="button"
                          onClick={() => handleDeleteMedia(m.id)}
                          className="text-xs text-red-600 hover:underline shrink-0 cursor-pointer"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'users' && isSuperAdmin && (
            <div className="space-y-6">
              <form
                onSubmit={handleCreateAdminUser}
                className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
              >
                <h2 className="text-lg font-serif font-semibold text-slate-900">
                  Add Staff User & Role Permission
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    value={newUserName}
                    onChange={(e) => setNewUserName(e.target.value)}
                    placeholder="Full Name"
                    className="px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                  <input
                    type="email"
                    required
                    value={newUserEmail}
                    onChange={(e) => setNewUserEmail(e.target.value)}
                    placeholder="Email Address"
                    className="px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                  <input
                    type="password"
                    required
                    minLength={8}
                    value={newUserPassword}
                    onChange={(e) => setNewUserPassword(e.target.value)}
                    placeholder="Initial Password (8+ chars)"
                    className="px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                  <select
                    value={newUserRole}
                    onChange={(e) => setNewUserRole(e.target.value as AdminRole)}
                    className="px-3.5 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                  >
                    <option value="editor">Editor (News, Events, Media)</option>
                    <option value="moderator">Moderator (Comments, Submissions)</option>
                    <option value="viewer">Viewer (Read-Only Analytics)</option>
                    <option value="super_admin">Super Admin (Full Control)</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#0072CE] hover:bg-[#0A4D8C] text-white text-xs font-semibold rounded-lg cursor-pointer"
                >
                  Create Staff Account
                </button>
              </form>

              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500">
                    <tr>
                      <th className="py-3 px-4">Staff Member</th>
                      <th className="py-3 px-4">Role</th>
                      <th className="py-3 px-4">2FA</th>
                      <th className="py-3 px-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {usersList.map((u) => (
                      <tr key={u.id}>
                        <td className="py-3 px-4">
                          <p className="font-medium text-slate-900">{u.fullName}</p>
                          <p className="text-xs text-slate-500">{u.email}</p>
                        </td>
                        <td className="py-3 px-4">
                          <select
                            value={u.role}
                            onChange={(e) =>
                              handleUpdateUser(u.id, { role: e.target.value as AdminRole })
                            }
                            className="px-2 py-1 text-xs border border-slate-300 rounded bg-white"
                          >
                            <option value="super_admin">super_admin</option>
                            <option value="editor">editor</option>
                            <option value="moderator">moderator</option>
                            <option value="viewer">viewer</option>
                          </select>
                        </td>
                        <td className="py-3 px-4 text-xs font-mono">
                          {u.twoFactorEnabled ? 'Enabled' : 'Off'}
                        </td>
                        <td className="py-3 px-4">
                          <button
                            type="button"
                            onClick={() => handleUpdateUser(u.id, { active: !u.active })}
                            className={`px-2.5 py-1 text-xs font-semibold rounded cursor-pointer ${
                              u.active
                                ? 'bg-emerald-50 text-emerald-800'
                                : 'bg-red-50 text-red-700'
                            }`}
                          >
                            {u.active ? 'Active' : 'Suspended'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
              <div className="space-y-2 border-b border-slate-100 pb-4">
                <h2 className="text-lg font-serif font-semibold text-slate-900">
                  Two-Factor Authentication (TOTP 2FA)
                </h2>
                <p className="text-sm text-slate-600">
                  Protect administrator accounts with standard 6-digit TOTP authenticator codes.
                </p>
              </div>

              {currentAdmin.twoFactorEnabled ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#15803D]">
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Two-Factor Authentication is currently active.</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleDisable2fa}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-lg cursor-pointer"
                  >
                    Disable 2FA
                  </button>
                </div>
              ) : twoFaSetup ? (
                <form onSubmit={handleVerify2faSetup} className="space-y-4">
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-2 text-xs">
                    <p className="font-semibold text-slate-800">
                      Add this Base32 secret to your authenticator app:
                    </p>
                    <p className="font-mono text-sm text-[#0072CE] break-all">
                      {twoFaSetup.secret}
                    </p>
                    <p className="text-slate-500 font-mono">
                      Current verification code: {twoFaSetup.currentCodePreview}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <input
                      type="text"
                      required
                      maxLength={6}
                      value={twoFaVerifyCode}
                      onChange={(e) => setTwoFaVerifyCode(e.target.value)}
                      placeholder="Enter 6-digit code"
                      className="px-3.5 py-2 text-sm font-mono border border-slate-300 rounded-lg w-44"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-[#15803D] hover:bg-[#166534] text-white text-xs font-semibold rounded-lg cursor-pointer"
                    >
                      Verify & Activate 2FA
                    </button>
                  </div>
                </form>
              ) : (
                <button
                  type="button"
                  onClick={handleStart2faSetup}
                  className="px-4 py-2.5 bg-[#0072CE] hover:bg-[#0A4D8C] text-white text-xs font-semibold rounded-lg cursor-pointer"
                >
                  Enable Two-Factor Authentication
                </button>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
