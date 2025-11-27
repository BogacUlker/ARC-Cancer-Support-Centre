// ===================================
// ARC Cancer Support Centre
// TypeScript Type Definitions
// ===================================

// Navigation Types
export interface NavItem {
  label: string;
  href: string;
  description?: string;
  icon?: string;
}

// Testimonial Types
export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  image?: string;
}

// Resource Types
export type ResourceType = "article" | "guide" | "video" | "podcast" | "external";

export interface Resource {
  id: string;
  title: string;
  excerpt: string;
  content?: string;
  type: ResourceType;
  category: string;
  image?: string;
  readingTime?: number;
  author?: string;
  publishedAt: string;
  tags: string[];
  externalUrl?: string;
}

// Event Types
export type EventType = "workshop" | "fundraiser" | "community" | "wellness" | "support";

export interface Event {
  id: string;
  title: string;
  description: string;
  type: EventType;
  date: string;
  startTime: string;
  endTime: string;
  location: string;
  isVirtual: boolean;
  registrationUrl?: string;
  image?: string;
  capacity?: number;
  spotsLeft?: number;
}

// Support Group Types
export type GroupType =
  | "cancer-specific"
  | "caregivers"
  | "young-adults"
  | "survivors"
  | "newly-diagnosed"
  | "bereavement";

export interface SupportGroup {
  id: string;
  name: string;
  description: string;
  type: GroupType;
  schedule: string;
  facilitator?: string;
  icon: string;
  meetingDay?: string;
  meetingTime?: string;
  isVirtual: boolean;
}

// Team Member Types
export type TeamRole = "leadership" | "staff" | "volunteer" | "board";

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  title: string;
  bio: string;
  image?: string;
  type: TeamRole;
}

// Donation Types
export interface DonationTier {
  id: string;
  amount: number;
  title: string;
  description: string;
  impact: string;
  isPopular?: boolean;
}

// Form Types
export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

export interface VolunteerFormData {
  name: string;
  email: string;
  phone: string;
  interests: string[];
  availability: string;
  experience?: string;
}

export interface RegistrationFormData {
  name: string;
  email: string;
  phone: string;
  groupType: GroupType;
  availability: string[];
  additionalInfo?: string;
}

export interface DonationFormData {
  amount: number;
  isRecurring: boolean;
  tributeName?: string;
  tributeType?: "honor" | "memory";
  name: string;
  email: string;
}

// Impact Stats
export interface ImpactStat {
  label: string;
  value: number;
  suffix?: string;
  description?: string;
}

// FAQ
export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

// Filter Types
export interface FilterOption {
  value: string;
  label: string;
  count?: number;
}

// Calendar Types
export interface CalendarDay {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  events: Event[];
}

// Component Props
export interface ButtonProps {
  variant?: "primary" | "secondary" | "ghost" | "outline" | "cta";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export interface CardProps {
  variant?: "default" | "elevated" | "interactive";
  padding?: "sm" | "md" | "lg";
}

export interface BadgeProps {
  variant?: "default" | "success" | "warning" | "info" | "error";
  size?: "sm" | "md";
}

export interface InputProps {
  label?: string;
  error?: string;
  helperText?: string;
}
