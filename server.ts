import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express, { type Request, type Response } from 'express';
import { createServer as createViteServer } from 'vite';
import {
  generateTotpCode,
  generateTotpSecret,
  hashPassword,
  requireAdmin,
  signSessionToken,
  toPublicAdminUser,
  verifyEnvPasscode,
  verifyPassword,
  verifyTotpCode,
  type AdminAuthRequest,
} from './src/server/auth.ts';
import { platformStore } from './src/server/store.ts';
import type {
  AdminRole,
  AdminUserRecord,
  CommentStatus,
  CommunitySubmission,
  EventStatus,
  EventTicket,
  EventType,
  LanguageCode,
  LocalizedText,
  MediaAsset,
  NewsCategory,
  NewsItem,
  PlatformEvent,
  PublicComment,
  SubmissionStatus,
  SubmissionType,
} from './src/types/platform.ts';

const PORT = 3000;
const app = express();
app.set('trust proxy', 1);
app.use(express.json({ limit: '5mb' }));

// Security headers (iframe-compatible: never send X-Frame-Options)
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('Permissions-Policy', 'geolocation=(), microphone=(), camera=()');
  next();
});

// Simple sliding-window rate limiter for public mutations & login
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(key: string, maxRequests: number, windowMs: number): boolean {
  const now = Date.now();
  const entry = rateBuckets.get(key);
  if (!entry || entry.resetAt <= now) {
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= maxRequests) {
    return false;
  }
  entry.count += 1;
  return true;
}

function getClientIp(req: Request): string {
  const fwd = req.headers['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.length > 0) {
    return fwd.split(',')[0].trim();
  }
  return req.ip || 'unknown';
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u001F\u007F]/g, '').trim().slice(0, maxLen);
}

function isSafeImageUrl(url: string): boolean {
  if (!url) return false;
  if (url.startsWith('/src/assets/')) return true;
  if (/^data:image\/(png|jpeg|jpg|webp);base64,[A-Za-z0-9+/=]+$/.test(url)) {
    return url.length <= 3_500_000;
  }
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function parseLocalizedInput(
  raw: unknown,
  fallbackEn: string,
  maxLen: number,
): LocalizedText {
  if (raw && typeof raw === 'object') {
    const obj = raw as Record<string, unknown>;
    const en = sanitizeText(obj.en, maxLen) || fallbackEn;
    return {
      rw: sanitizeText(obj.rw, maxLen) || en,
      en,
      fr: sanitizeText(obj.fr, maxLen) || en,
      sw: sanitizeText(obj.sw, maxLen) || en,
    };
  }
  const single = sanitizeText(raw, maxLen) || fallbackEn;
  return { rw: single, en: single, fr: single, sw: single };
}

function computeSpamScore(text: string): number {
  let score = 0;
  const lower = text.toLowerCase();
  const urlMatches = lower.match(/https?:\/\/|www\./g);
  if (urlMatches && urlMatches.length > 0) score += 35 * urlMatches.length;
  if (/(.)\1{6,}/.test(text)) score += 25;
  const spamKeywords = ['crypto', 'casino', 'airdrop', 'whatsapp me', 'forex', 'click here'];
  for (const kw of spamKeywords) {
    if (lower.includes(kw)) score += 30;
  }
  if (text.length < 4) score += 20;
  return Math.min(100, score);
}

// ---------- PUBLIC API ROUTES ----------

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/overview', (_req, res) => {
  const store = platformStore.getSnapshot();
  const publishedNews = store.newsItems.filter((n) => n.status === 'published');
  res.json({
    news: publishedNews,
    developmentProjects: store.developmentProjects,
    events: store.events,
    educationalModules: store.educationalModules,
    mediaAssets: store.mediaAssets,
  });
});

app.get('/api/news', (req, res) => {
  const category = sanitizeText(req.query.category, 32);
  const query = sanitizeText(req.query.q, 100).toLowerCase();
  const store = platformStore.getSnapshot();
  const items = store.newsItems.filter((item) => {
    if (item.status !== 'published') return false;
    if (category && category !== 'all' && item.category !== category) return false;
    if (query) {
      const hay = `${item.title.en} ${item.title.rw} ${item.title.fr} ${item.title.sw} ${item.summary.en} ${item.summary.rw} ${item.author}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });
  res.json({ items });
});

app.get('/api/development', (_req, res) => {
  res.json({ projects: platformStore.getSnapshot().developmentProjects });
});

app.get('/api/events', (_req, res) => {
  res.json({ events: platformStore.getSnapshot().events });
});

app.get('/api/education', (_req, res) => {
  res.json({ modules: platformStore.getSnapshot().educationalModules });
});

app.get('/api/media', (_req, res) => {
  res.json({ assets: platformStore.getSnapshot().mediaAssets });
});

app.post('/api/events/:id/register', (req, res) => {
  const ip = getClientIp(req);
  if (!checkRateLimit(`evt:${ip}`, 10, 60_000)) {
    res.status(429).json({ error: 'Too many registration attempts. Please wait a minute.' });
    return;
  }

  const eventId = sanitizeText(req.params.id, 64);
  const store = platformStore.getSnapshot();
  const event = store.events.find((e) => e.id === eventId);
  if (!event) {
    res.status(404).json({ error: 'Event not found.' });
    return;
  }
  if (event.status !== 'upcoming') {
    res.status(400).json({ error: 'Registration is closed for this event.' });
    return;
  }
  if (event.registeredCount >= event.capacity) {
    res.status(409).json({ error: 'This event has reached capacity.' });
    return;
  }

  const fullName = sanitizeText(req.body?.fullName, 100);
  const email = sanitizeText(req.body?.email, 120).toLowerCase();
  const phone = sanitizeText(req.body?.phone, 32);
  const district = sanitizeText(req.body?.district, 60);
  const languageRaw = sanitizeText(req.body?.language, 4);
  const language: LanguageCode =
    languageRaw === 'rw' || languageRaw === 'fr' || languageRaw === 'sw' ? languageRaw : 'en';
  const consent = req.body?.consentAccepted === true;

  if (fullName.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !district || !consent) {
    res.status(400).json({
      error: 'Please provide your full name, valid email, district, and data privacy consent.',
    });
    return;
  }

  const existing = store.tickets.find(
    (t) => t.eventId === event.id && t.email.toLowerCase() === email,
  );
  if (existing) {
    res.status(200).json({ ticket: existing, alreadyRegistered: true });
    return;
  }

  const randomCode = crypto.randomInt(1000, 9999);
  const ticket: EventTicket = {
    id: `tkt-${crypto.randomUUID().slice(0, 8)}`,
    ticketCode: `RPF-2026-${randomCode}`,
    eventId: event.id,
    eventTitle: event.title,
    eventDate: event.date,
    eventTime: event.time,
    eventLocation: event.location,
    fullName,
    email,
    phone,
    district,
    language,
    createdAt: new Date().toISOString(),
    checkedIn: false,
  };

  event.registeredCount += 1;
  store.tickets.unshift(ticket);
  platformStore.save();

  res.status(201).json({ ticket, alreadyRegistered: false });
});

app.get('/api/tickets/verify/:code', (req, res) => {
  const code = sanitizeText(req.params.code, 32).toUpperCase();
  const ticket = platformStore
    .getSnapshot()
    .tickets.find((t) => t.ticketCode.toUpperCase() === code);
  if (!ticket) {
    res.status(404).json({ error: 'Ticket code not found.' });
    return;
  }
  res.json({ ticket });
});

app.get('/api/comments', (req, res) => {
  const targetType = sanitizeText(req.query.targetType, 20);
  const targetId = sanitizeText(req.query.targetId, 64);
  const comments = platformStore.getSnapshot().comments.filter((c) => {
    if (c.moderationStatus !== 'approved') return false;
    if (targetType && c.targetType !== targetType) return false;
    if (targetId && c.targetId !== targetId) return false;
    return true;
  });
  res.json({ comments });
});

app.post('/api/comments', (req, res) => {
  const ip = getClientIp(req);
  if (!checkRateLimit(`cmt:${ip}`, 8, 60_000)) {
    res.status(429).json({ error: 'Comment rate limit reached. Please wait briefly.' });
    return;
  }

  // Honeypot anti-spam field
  if (typeof req.body?.website === 'string' && req.body.website.trim().length > 0) {
    res.status(400).json({ error: 'Invalid submission.' });
    return;
  }

  const targetType = req.body?.targetType === 'development' ? 'development' : 'news';
  const targetId = sanitizeText(req.body?.targetId, 64);
  const authorName = sanitizeText(req.body?.authorName, 80);
  const district = sanitizeText(req.body?.district, 60) || 'Kigali';
  const content = sanitizeText(req.body?.content, 800);

  if (!targetId || authorName.length < 2 || content.length < 5) {
    res.status(400).json({ error: 'Name and a meaningful comment (at least 5 characters) are required.' });
    return;
  }

  const spamScore = computeSpamScore(content);
  const moderationStatus: CommentStatus = spamScore >= 30 ? 'flagged' : 'approved';

  const comment: PublicComment = {
    id: `cmt-${crypto.randomUUID().slice(0, 8)}`,
    targetType,
    targetId,
    authorName,
    district,
    content,
    createdAt: new Date().toISOString(),
    moderationStatus,
    spamScore,
  };

  platformStore.getSnapshot().comments.unshift(comment);
  platformStore.save();

  res.status(201).json({
    comment,
    heldForReview: moderationStatus !== 'approved',
  });
});

app.post('/api/community/submit', (req, res) => {
  const ip = getClientIp(req);
  if (!checkRateLimit(`sub:${ip}`, 8, 60_000)) {
    res.status(429).json({ error: 'Submission rate limit reached. Please wait a minute.' });
    return;
  }

  if (typeof req.body?.website === 'string' && req.body.website.trim().length > 0) {
    res.status(400).json({ error: 'Invalid submission.' });
    return;
  }

  const rawType = sanitizeText(req.body?.type, 24);
  const type: SubmissionType =
    rawType === 'initiative' || rawType === 'volunteer' || rawType === 'support'
      ? rawType
      : 'feedback';
  const fullName = sanitizeText(req.body?.fullName, 100);
  const email = sanitizeText(req.body?.email, 120).toLowerCase();
  const district = sanitizeText(req.body?.district, 60);
  const subject = sanitizeText(req.body?.subject, 140);
  const message = sanitizeText(req.body?.message, 2000);
  const skills = sanitizeText(req.body?.skills, 250);
  const consentAccepted = req.body?.consentAccepted === true;

  if (
    fullName.length < 2 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !district ||
    subject.length < 3 ||
    message.length < 10 ||
    !consentAccepted
  ) {
    res.status(400).json({
      error: 'All required fields and data privacy consent must be completed.',
    });
    return;
  }

  const submission: CommunitySubmission = {
    id: `sub-${crypto.randomUUID().slice(0, 8)}`,
    type,
    fullName,
    email,
    district,
    subject,
    message,
    skills: skills || undefined,
    consentAccepted: true,
    status: 'new',
    createdAt: new Date().toISOString(),
  };

  platformStore.getSnapshot().submissions.unshift(submission);
  platformStore.save();

  res.status(201).json({ submission });
});

// ---------- ADMIN AUTHENTICATION & 2FA ROUTES ----------

app.get('/api/admin/auth/status', (_req, res) => {
  const store = platformStore.getSnapshot();
  const hasEnvPasscode = Boolean(process.env.ADMIN_PASSCODE?.trim());
  const initialized = hasEnvPasscode || store.adminUsers.length > 0;
  res.json({
    initialized,
    hasEnvPasscode,
    adminCount: store.adminUsers.length,
  });
});

app.post('/api/admin/auth/claim', (req, res) => {
  const store = platformStore.getSnapshot();
  const hasEnvPasscode = Boolean(process.env.ADMIN_PASSCODE?.trim());
  if (hasEnvPasscode || store.adminUsers.length > 0) {
    res.status(409).json({ error: 'Administrator account has already been initialized.' });
    return;
  }

  const fullName = sanitizeText(req.body?.fullName, 80);
  const email = sanitizeText(req.body?.email, 120).toLowerCase();
  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  const enableTwoFactor = req.body?.enableTwoFactor === true;

  if (fullName.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 8) {
    res.status(400).json({
      error: 'Provide full name, valid email, and a password of at least 8 characters.',
    });
    return;
  }

  const twoFactorSecret = enableTwoFactor ? generateTotpSecret() : undefined;
  const user: AdminUserRecord = {
    id: `adm-${crypto.randomUUID().slice(0, 8)}`,
    fullName,
    email,
    role: 'super_admin',
    passwordHash: hashPassword(password),
    twoFactorEnabled: enableTwoFactor,
    twoFactorSecret,
    active: true,
    createdAt: new Date().toISOString(),
    lastLoginAt: new Date().toISOString(),
  };

  store.adminUsers.push(user);
  platformStore.save();

  const token = signSessionToken({
    userId: user.id,
    email: user.email,
    fullName: user.fullName,
    role: user.role,
  });

  res.status(201).json({
    token,
    user: toPublicAdminUser(user),
    twoFactorProvisioning: twoFactorSecret
      ? {
          secret: twoFactorSecret,
          otpauthUrl: `otpauth://totp/RPF-Inkotanyi-Digital:${encodeURIComponent(email)}?secret=${twoFactorSecret}&issuer=RPF%20Inkotanyi%20Digital`,
          currentCodePreview: generateTotpCode(twoFactorSecret),
        }
      : null,
  });
});

app.post('/api/admin/auth/login', (req, res) => {
  const ip = getClientIp(req);
  if (!checkRateLimit(`adm-login:${ip}`, 15, 60_000)) {
    res.status(429).json({ error: 'Too many login attempts. Please wait a minute.' });
    return;
  }

  const email = sanitizeText(req.body?.email, 120).toLowerCase();
  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  const totpCode = sanitizeText(req.body?.totpCode, 12);
  const store = platformStore.getSnapshot();

  // Check ADMIN_PASSCODE override if configured in environment
  if (verifyEnvPasscode(password)) {
    const existingAdmin =
      store.adminUsers.find((u) => u.email === email && u.active) ||
      store.adminUsers.find((u) => u.role === 'super_admin' && u.active);

    if (existingAdmin && existingAdmin.twoFactorEnabled && existingAdmin.twoFactorSecret) {
      if (!totpCode) {
        res.json({ requiresTwoFactor: true, email: existingAdmin.email });
        return;
      }
      if (!verifyTotpCode(existingAdmin.twoFactorSecret, totpCode)) {
        res.status(401).json({ error: 'Invalid two-factor authentication code.' });
        return;
      }
    }

    const token = signSessionToken({
      userId: existingAdmin?.id || 'env-super-admin',
      email: existingAdmin?.email || email || 'admin@rpf-digital.local',
      fullName: existingAdmin?.fullName || 'Platform Administrator',
      role: existingAdmin?.role || 'super_admin',
    });

    res.json({
      token,
      user: existingAdmin
        ? toPublicAdminUser(existingAdmin)
        : {
            id: 'env-super-admin',
            fullName: 'Platform Administrator',
            email: email || 'admin@rpf-digital.local',
            role: 'super_admin',
            twoFactorEnabled: false,
            active: true,
            createdAt: new Date().toISOString(),
          },
    });
    return;
  }

  const user = store.adminUsers.find((u) => u.email.toLowerCase() === email);
  if (!user || !user.active || !verifyPassword(password, user.passwordHash)) {
    res.status(401).json({ error: 'Invalid credentials or inactive account.' });
    return;
  }

  if (user.twoFactorEnabled && user.twoFactorSecret) {
    if (!totpCode) {
      res.json({ requiresTwoFactor: true, email: user.email });
      return;
    }
    if (!verifyTotpCode(user.twoFactorSecret, totpCode)) {
      res.status(401).json({ error: 'Invalid 6-digit two-factor authentication code.' });
      return;
    }
  }

  user.lastLoginAt = new Date().toISOString();
  platformStore.save();

  const token = signSessionToken({
    userId: user.id,
    email: user.email,
    fullName: user.fullName,
    role: user.role,
  });

  res.json({ token, user: toPublicAdminUser(user) });
});

app.get('/api/admin/auth/me', requireAdmin(), (req: AdminAuthRequest, res) => {
  const store = platformStore.getSnapshot();
  const found = store.adminUsers.find((u) => u.id === req.admin?.userId);
  if (found) {
    res.json({ user: toPublicAdminUser(found) });
    return;
  }
  res.json({
    user: {
      id: req.admin!.userId,
      fullName: req.admin!.fullName,
      email: req.admin!.email,
      role: req.admin!.role,
      twoFactorEnabled: false,
      active: true,
      createdAt: new Date().toISOString(),
    },
  });
});

app.post('/api/admin/auth/2fa/setup', requireAdmin(), (req: AdminAuthRequest, res) => {
  const store = platformStore.getSnapshot();
  const user = store.adminUsers.find((u) => u.id === req.admin?.userId);
  if (!user) {
    res.status(404).json({ error: 'Admin user record not found in store.' });
    return;
  }
  const secret = generateTotpSecret();
  user.twoFactorSecret = secret;
  user.twoFactorEnabled = false;
  platformStore.save();

  res.json({
    secret,
    otpauthUrl: `otpauth://totp/RPF-Inkotanyi-Digital:${encodeURIComponent(user.email)}?secret=${secret}&issuer=RPF%20Inkotanyi%20Digital`,
    currentCodePreview: generateTotpCode(secret),
  });
});

app.post('/api/admin/auth/2fa/verify', requireAdmin(), (req: AdminAuthRequest, res) => {
  const code = sanitizeText(req.body?.code, 12);
  const store = platformStore.getSnapshot();
  const user = store.adminUsers.find((u) => u.id === req.admin?.userId);
  if (!user || !user.twoFactorSecret) {
    res.status(400).json({ error: 'Start 2FA setup first.' });
    return;
  }
  if (!verifyTotpCode(user.twoFactorSecret, code)) {
    res.status(400).json({ error: 'Verification code did not match.' });
    return;
  }
  user.twoFactorEnabled = true;
  platformStore.save();
  res.json({ user: toPublicAdminUser(user) });
});

app.post('/api/admin/auth/2fa/disable', requireAdmin(), (req: AdminAuthRequest, res) => {
  const store = platformStore.getSnapshot();
  const user = store.adminUsers.find((u) => u.id === req.admin?.userId);
  if (!user) {
    res.status(404).json({ error: 'Admin user record not found.' });
    return;
  }
  user.twoFactorEnabled = false;
  user.twoFactorSecret = undefined;
  platformStore.save();
  res.json({ user: toPublicAdminUser(user) });
});

// ---------- PROTECTED ADMIN MANAGEMENT ROUTES ----------

app.get('/api/admin/analytics', requireAdmin(), (_req, res) => {
  const store = platformStore.getSnapshot();
  const totalNews = store.newsItems.length;
  const publishedNews = store.newsItems.filter((n) => n.status === 'published').length;
  const totalEvents = store.events.length;
  const totalTickets = store.tickets.length;
  const totalCapacity = store.events.reduce((sum, e) => sum + e.capacity, 0);
  const totalRegistered = store.events.reduce((sum, e) => sum + e.registeredCount, 0);
  const pendingComments = store.comments.filter((c) => c.moderationStatus !== 'approved').length;
  const newSubmissions = store.submissions.filter((s) => s.status === 'new').length;

  const districtCounts = new Map<string, number>();
  for (const t of store.tickets) {
    districtCounts.set(t.district, (districtCounts.get(t.district) || 0) + 1);
  }
  for (const s of store.submissions) {
    districtCounts.set(s.district, (districtCounts.get(s.district) || 0) + 1);
  }

  const topDistricts = Array.from(districtCounts.entries())
    .map(([district, count]) => ({ district, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);

  const categoryBreakdown = ['news', 'announcement', 'press_release', 'gallery', 'documentary'].map(
    (cat) => ({
      category: cat,
      count: store.newsItems.filter((n) => n.category === cat).length,
    }),
  );

  res.json({
    summary: {
      totalNews,
      publishedNews,
      totalEvents,
      totalTickets,
      capacityFillRate: totalCapacity > 0 ? Math.round((totalRegistered / totalCapacity) * 100) : 0,
      totalComments: store.comments.length,
      pendingComments,
      totalSubmissions: store.submissions.length,
      newSubmissions,
      totalMedia: store.mediaAssets.length,
      activeAdmins: store.adminUsers.filter((u) => u.active).length,
    },
    topDistricts,
    categoryBreakdown,
  });
});

app.get('/api/admin/news', requireAdmin(), (_req, res) => {
  res.json({ items: platformStore.getSnapshot().newsItems });
});

app.post('/api/admin/news', requireAdmin(['super_admin', 'editor']), (req: AdminAuthRequest, res) => {
  const catRaw = sanitizeText(req.body?.category, 24);
  const category: NewsCategory =
    catRaw === 'announcement' ||
    catRaw === 'press_release' ||
    catRaw === 'gallery' ||
    catRaw === 'documentary'
      ? catRaw
      : 'news';
  const title = parseLocalizedInput(req.body?.title, 'Untitled Civic Update', 180);
  const summary = parseLocalizedInput(req.body?.summary, 'Summary pending.', 420);
  const body = parseLocalizedInput(req.body?.body, summary.en, 5000);
  const author = sanitizeText(req.body?.author, 80) || req.admin!.fullName;
  const imageUrlRaw = sanitizeText(req.body?.imageUrl, 3_500_000);
  const imageUrl = isSafeImageUrl(imageUrlRaw)
    ? imageUrlRaw
    : '/src/assets/images/news_unity_community_1796851655408.jpg';
  const status = req.body?.status === 'draft' ? 'draft' : 'published';
  const featured = req.body?.featured === true;
  const mediaDuration = sanitizeText(req.body?.mediaDuration, 16) || undefined;

  const item: NewsItem = {
    id: `news-${crypto.randomUUID().slice(0, 8)}`,
    category,
    title,
    summary,
    body,
    author,
    publishedAt: new Date().toISOString().slice(0, 10),
    imageUrl,
    mediaDuration,
    featured,
    status,
  };

  platformStore.getSnapshot().newsItems.unshift(item);
  platformStore.save();
  res.status(201).json({ item });
});

app.patch('/api/admin/news/:id', requireAdmin(['super_admin', 'editor']), (req, res) => {
  const id = sanitizeText(req.params.id, 64);
  const store = platformStore.getSnapshot();
  const item = store.newsItems.find((n) => n.id === id);
  if (!item) {
    res.status(404).json({ error: 'News item not found.' });
    return;
  }
  if (req.body?.status === 'published' || req.body?.status === 'draft') {
    item.status = req.body.status;
  }
  if (typeof req.body?.featured === 'boolean') {
    item.featured = req.body.featured;
  }
  if (req.body?.title) {
    item.title = parseLocalizedInput(req.body.title, item.title.en, 180);
  }
  if (req.body?.summary) {
    item.summary = parseLocalizedInput(req.body.summary, item.summary.en, 420);
  }
  platformStore.save();
  res.json({ item });
});

app.delete('/api/admin/news/:id', requireAdmin(['super_admin', 'editor']), (req, res) => {
  const id = sanitizeText(req.params.id, 64);
  const store = platformStore.getSnapshot();
  const idx = store.newsItems.findIndex((n) => n.id === id);
  if (idx === -1) {
    res.status(404).json({ error: 'News item not found.' });
    return;
  }
  store.newsItems.splice(idx, 1);
  platformStore.save();
  res.json({ deleted: true });
});

app.get('/api/admin/events', requireAdmin(), (_req, res) => {
  const store = platformStore.getSnapshot();
  res.json({ events: store.events, tickets: store.tickets });
});

app.post('/api/admin/events', requireAdmin(['super_admin', 'editor']), (req, res) => {
  const typeRaw = sanitizeText(req.body?.type, 24);
  const type: EventType =
    typeRaw === 'public_meeting' || typeRaw === 'community' || typeRaw === 'youth_forum'
      ? typeRaw
      : 'conference';
  const title = parseLocalizedInput(req.body?.title, 'Civic Gathering', 180);
  const description = parseLocalizedInput(req.body?.description, 'Community event details.', 1200);
  const date = sanitizeText(req.body?.date, 20) || '2027-02-15';
  const time = sanitizeText(req.body?.time, 40) || '09:00 – 13:00 CAT';
  const location = sanitizeText(req.body?.location, 140) || 'Kigali Civic Center';
  const district = sanitizeText(req.body?.district, 60) || 'Gasabo';
  const capacityNum = Number(req.body?.capacity);
  const capacity = Number.isFinite(capacityNum) && capacityNum >= 10 && capacityNum <= 25000 ? Math.round(capacityNum) : 250;
  const imageUrlRaw = sanitizeText(req.body?.imageUrl, 3_500_000);
  const imageUrl = isSafeImageUrl(imageUrlRaw)
    ? imageUrlRaw
    : '/src/assets/images/events_conference_hall_1796851655984.jpg';

  const event: PlatformEvent = {
    id: `evt-${crypto.randomUUID().slice(0, 8)}`,
    type,
    title,
    description,
    date,
    time,
    location,
    district,
    capacity,
    registeredCount: 0,
    imageUrl,
    status: 'upcoming',
  };

  platformStore.getSnapshot().events.unshift(event);
  platformStore.save();
  res.status(201).json({ event });
});

app.patch('/api/admin/events/:id', requireAdmin(['super_admin', 'editor']), (req, res) => {
  const id = sanitizeText(req.params.id, 64);
  const event = platformStore.getSnapshot().events.find((e) => e.id === id);
  if (!event) {
    res.status(404).json({ error: 'Event not found.' });
    return;
  }
  const st = req.body?.status as EventStatus | undefined;
  if (st === 'upcoming' || st === 'completed' || st === 'cancelled') {
    event.status = st;
  }
  platformStore.save();
  res.json({ event });
});

app.delete('/api/admin/events/:id', requireAdmin(['super_admin', 'editor']), (req, res) => {
  const id = sanitizeText(req.params.id, 64);
  const store = platformStore.getSnapshot();
  const idx = store.events.findIndex((e) => e.id === id);
  if (idx === -1) {
    res.status(404).json({ error: 'Event not found.' });
    return;
  }
  store.events.splice(idx, 1);
  platformStore.save();
  res.json({ deleted: true });
});

app.patch(
  '/api/admin/tickets/:id/checkin',
  requireAdmin(['super_admin', 'editor', 'moderator']),
  (req, res) => {
    const id = sanitizeText(req.params.id, 64);
    const ticket = platformStore.getSnapshot().tickets.find((t) => t.id === id);
    if (!ticket) {
      res.status(404).json({ error: 'Ticket not found.' });
      return;
    }
    ticket.checkedIn = !ticket.checkedIn;
    platformStore.save();
    res.json({ ticket });
  },
);

app.get('/api/admin/comments', requireAdmin(), (_req, res) => {
  res.json({ comments: platformStore.getSnapshot().comments });
});

app.patch(
  '/api/admin/comments/:id',
  requireAdmin(['super_admin', 'moderator']),
  (req, res) => {
    const id = sanitizeText(req.params.id, 64);
    const status = req.body?.moderationStatus as CommentStatus | undefined;
    if (status !== 'approved' && status !== 'pending' && status !== 'flagged') {
      res.status(400).json({ error: 'Invalid moderation status.' });
      return;
    }
    const updated = platformStore.updateCommentStatus(id, status);
    if (!updated) {
      res.status(404).json({ error: 'Comment not found.' });
      return;
    }
    res.json({ comment: updated });
  },
);

app.delete(
  '/api/admin/comments/:id',
  requireAdmin(['super_admin', 'moderator']),
  (req, res) => {
    const id = sanitizeText(req.params.id, 64);
    const store = platformStore.getSnapshot();
    const idx = store.comments.findIndex((c) => c.id === id);
    if (idx === -1) {
      res.status(404).json({ error: 'Comment not found.' });
      return;
    }
    store.comments.splice(idx, 1);
    platformStore.save();
    res.json({ deleted: true });
  },
);

app.get('/api/admin/submissions', requireAdmin(), (_req, res) => {
  res.json({ submissions: platformStore.getSnapshot().submissions });
});

app.patch(
  '/api/admin/submissions/:id',
  requireAdmin(['super_admin', 'moderator', 'editor']),
  (req, res) => {
    const id = sanitizeText(req.params.id, 64);
    const sub = platformStore.getSnapshot().submissions.find((s) => s.id === id);
    if (!sub) {
      res.status(404).json({ error: 'Submission not found.' });
      return;
    }
    const st = req.body?.status as SubmissionStatus | undefined;
    if (st === 'new' || st === 'reviewed' || st === 'archived') {
      sub.status = st;
    }
    platformStore.save();
    res.json({ submission: sub });
  },
);

app.get('/api/admin/media', requireAdmin(), (_req, res) => {
  res.json({ assets: platformStore.getSnapshot().mediaAssets });
});

app.post(
  '/api/admin/media',
  requireAdmin(['super_admin', 'editor']),
  (req: AdminAuthRequest, res) => {
    const title = sanitizeText(req.body?.title, 120);
    const caption = sanitizeText(req.body?.caption, 300);
    const typeRaw = sanitizeText(req.body?.type, 16);
    const type = typeRaw === 'document' || typeRaw === 'video' ? typeRaw : 'photo';
    const url = sanitizeText(req.body?.url, 3_500_000);

    if (!title || !isSafeImageUrl(url)) {
      res.status(400).json({ error: 'Provide a title and valid image/HTTPS asset URL.' });
      return;
    }

    const asset: MediaAsset = {
      id: `med-${crypto.randomUUID().slice(0, 8)}`,
      title,
      type,
      url,
      caption: caption || title,
      uploadedBy: req.admin!.fullName,
      createdAt: new Date().toISOString(),
    };

    platformStore.getSnapshot().mediaAssets.unshift(asset);
    platformStore.save();
    res.status(201).json({ asset });
  },
);

app.delete(
  '/api/admin/media/:id',
  requireAdmin(['super_admin', 'editor']),
  (req, res) => {
    const id = sanitizeText(req.params.id, 64);
    const store = platformStore.getSnapshot();
    const idx = store.mediaAssets.findIndex((m) => m.id === id);
    if (idx === -1) {
      res.status(404).json({ error: 'Media asset not found.' });
      return;
    }
    store.mediaAssets.splice(idx, 1);
    platformStore.save();
    res.json({ deleted: true });
  },
);

app.get('/api/admin/users', requireAdmin(['super_admin']), (_req, res) => {
  const users = platformStore.getSnapshot().adminUsers.map(toPublicAdminUser);
  res.json({ users });
});

app.post('/api/admin/users', requireAdmin(['super_admin']), (req, res) => {
  const fullName = sanitizeText(req.body?.fullName, 80);
  const email = sanitizeText(req.body?.email, 120).toLowerCase();
  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  const roleRaw = sanitizeText(req.body?.role, 20);
  const role: AdminRole =
    roleRaw === 'super_admin' || roleRaw === 'editor' || roleRaw === 'moderator'
      ? roleRaw
      : 'viewer';

  if (fullName.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 8) {
    res.status(400).json({ error: 'Valid name, email, and 8+ character password are required.' });
    return;
  }

  const store = platformStore.getSnapshot();
  if (store.adminUsers.some((u) => u.email.toLowerCase() === email)) {
    res.status(409).json({ error: 'An admin user with this email already exists.' });
    return;
  }

  const user: AdminUserRecord = {
    id: `adm-${crypto.randomUUID().slice(0, 8)}`,
    fullName,
    email,
    role,
    passwordHash: hashPassword(password),
    twoFactorEnabled: false,
    active: true,
    createdAt: new Date().toISOString(),
  };

  store.adminUsers.push(user);
  platformStore.save();
  res.status(201).json({ user: toPublicAdminUser(user) });
});

app.patch('/api/admin/users/:id', requireAdmin(['super_admin']), (req, res) => {
  const id = sanitizeText(req.params.id, 64);
  const store = platformStore.getSnapshot();
  const user = store.adminUsers.find((u) => u.id === id);
  if (!user) {
    res.status(404).json({ error: 'Admin user not found.' });
    return;
  }
  const roleRaw = sanitizeText(req.body?.role, 20);
  if (
    roleRaw === 'super_admin' ||
    roleRaw === 'editor' ||
    roleRaw === 'moderator' ||
    roleRaw === 'viewer'
  ) {
    user.role = roleRaw;
  }
  if (typeof req.body?.active === 'boolean') {
    user.active = req.body.active;
  }
  platformStore.save();
  res.json({ user: toPublicAdminUser(user) });
});

app.get('/api/admin/backup', requireAdmin(['super_admin']), (_req, res) => {
  const store = platformStore.getSnapshot();
  const sanitizedBackup = {
    exportedAt: new Date().toISOString(),
    platform: 'RPF INKOTANYI DIGITAL',
    newsItems: store.newsItems,
    developmentProjects: store.developmentProjects,
    events: store.events,
    tickets: store.tickets,
    comments: store.comments,
    submissions: store.submissions,
    educationalModules: store.educationalModules,
    mediaAssets: store.mediaAssets,
    adminAccountsCount: store.adminUsers.length,
  };
  res.setHeader('Content-Type', 'application/json');
  res.setHeader(
    'Content-Disposition',
    `attachment; filename="rpf-digital-backup-${new Date().toISOString().slice(0, 10)}.json"`,
  );
  res.send(JSON.stringify(sanitizedBackup, null, 2));
});

// ---------- VITE / STATIC FRONTEND SERVING ----------

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`RPF INKOTANYI DIGITAL server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
