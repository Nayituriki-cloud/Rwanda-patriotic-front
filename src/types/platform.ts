export type LanguageCode = 'rw' | 'en' | 'fr' | 'sw';

export interface LocalizedText {
  rw: string;
  en: string;
  fr: string;
  sw: string;
}

export type NewsCategory =
  | 'news'
  | 'announcement'
  | 'press_release'
  | 'gallery'
  | 'documentary';

export type ContentStatus = 'published' | 'draft';

export interface NewsItem {
  id: string;
  category: NewsCategory;
  title: LocalizedText;
  summary: LocalizedText;
  body: LocalizedText;
  author: string;
  publishedAt: string;
  imageUrl: string;
  mediaDuration?: string;
  featured: boolean;
  status: ContentStatus;
}

export type DevelopmentSector =
  | 'infrastructure'
  | 'education'
  | 'healthcare'
  | 'technology'
  | 'agriculture'
  | 'economy'
  | 'youth';

export interface DevelopmentMetric {
  label: LocalizedText;
  value: string;
  unit: string;
}

export interface DevelopmentProject {
  id: string;
  sector: DevelopmentSector;
  title: LocalizedText;
  summary: LocalizedText;
  location: string;
  timeframe: string;
  progressPercent: number;
  imageUrl: string;
  metrics: DevelopmentMetric[];
}

export type EventType =
  | 'conference'
  | 'public_meeting'
  | 'community'
  | 'youth_forum';

export type EventStatus = 'upcoming' | 'completed' | 'cancelled';

export interface PlatformEvent {
  id: string;
  type: EventType;
  title: LocalizedText;
  description: LocalizedText;
  date: string;
  time: string;
  location: string;
  district: string;
  capacity: number;
  registeredCount: number;
  imageUrl: string;
  status: EventStatus;
}

export interface EventTicket {
  id: string;
  ticketCode: string;
  eventId: string;
  eventTitle: LocalizedText;
  eventDate: string;
  eventTime: string;
  eventLocation: string;
  fullName: string;
  email: string;
  phone: string;
  district: string;
  language: LanguageCode;
  createdAt: string;
  checkedIn: boolean;
}

export type CommentStatus = 'approved' | 'pending' | 'flagged';

export interface PublicComment {
  id: string;
  targetType: 'news' | 'development';
  targetId: string;
  authorName: string;
  district: string;
  content: string;
  createdAt: string;
  moderationStatus: CommentStatus;
  spamScore: number;
}

export type SubmissionType = 'feedback' | 'initiative' | 'volunteer' | 'support';
export type SubmissionStatus = 'new' | 'reviewed' | 'archived';

export interface CommunitySubmission {
  id: string;
  type: SubmissionType;
  fullName: string;
  email: string;
  district: string;
  subject: string;
  message: string;
  skills?: string;
  consentAccepted: boolean;
  status: SubmissionStatus;
  createdAt: string;
}

export type EducationTopic =
  | 'history'
  | 'civic_education'
  | 'national_values'
  | 'governance';

export interface EducationalModule {
  id: string;
  topic: EducationTopic;
  title: LocalizedText;
  summary: LocalizedText;
  keyPoints: {
    rw: string[];
    en: string[];
    fr: string[];
    sw: string[];
  };
  readTimeMinutes: number;
  resourceFileName: string;
  resourceContent: LocalizedText;
}

export interface MediaAsset {
  id: string;
  title: string;
  type: 'photo' | 'document' | 'video';
  url: string;
  caption: string;
  uploadedBy: string;
  createdAt: string;
}

export type AdminRole = 'super_admin' | 'editor' | 'moderator' | 'viewer';

export interface AdminUserRecord {
  id: string;
  fullName: string;
  email: string;
  role: AdminRole;
  passwordHash: string;
  twoFactorEnabled: boolean;
  twoFactorSecret?: string;
  active: boolean;
  createdAt: string;
  lastLoginAt?: string;
}

export interface PublicAdminUser {
  id: string;
  fullName: string;
  email: string;
  role: AdminRole;
  twoFactorEnabled: boolean;
  active: boolean;
  createdAt: string;
  lastLoginAt?: string;
}
