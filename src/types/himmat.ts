export type ProjectCategory =
  | 'Engineering'
  | 'Education'
  | 'Health'
  | 'Software'
  | 'Startups'
  | 'Arts';

export interface ProjectMilestone {
  title: string;
  target: string;
  completed: boolean;
}

export interface ProjectUpdate {
  id: string;
  date: string;
  title: string;
  body: string;
}

export interface Project {
  id: string;
  title: string;
  creator: string;
  creatorUserId?: string;
  teamName: string;
  university: string;
  city: string;
  category: ProjectCategory;
  goalPkr: number;
  raisedPkr: number;
  backersCount: number;
  daysLeft: number;
  tagline: string;
  description: string;
  story: string[];
  updates: ProjectUpdate[];
  milestones: ProjectMilestone[];
  imageUrl: string;
  imageAlt: string;
  coverColor?: string;
  isSpotlight?: boolean;
  createdAt?: string;
}

export type PaymentMethod = 'JazzCash' | 'Easypaisa' | 'Card';

export interface DonationRecord {
  id: string;
  receiptNumber: string;
  projectId: string;
  projectTitle: string;
  amountPkr: number;
  paymentMethod: PaymentMethod;
  maskedAccount: string;
  anonymous: boolean;
  donorName: string;
  donorUserId: string;
  createdAt: string;
}

export type ToastTone = 'success' | 'info';

export interface ToastMessage {
  id: string;
  text: string;
  tone: ToastTone;
}

export const COVER_COLOR_OPTIONS: { name: string; hex: string; textHex: string }[] = [
  { name: 'Deep green', hex: '#0B6B4F', textHex: '#FFFFFF' },
  { name: 'Charcoal', hex: '#111827', textHex: '#FFFFFF' },
  { name: 'Slate', hex: '#374151', textHex: '#FFFFFF' },
  { name: 'Steel gray', hex: '#4B5563', textHex: '#FFFFFF' },
  { name: 'Moss', hex: '#14532D', textHex: '#FFFFFF' },
  { name: 'Warm stone', hex: '#F3F4F6', textHex: '#111827' },
];
