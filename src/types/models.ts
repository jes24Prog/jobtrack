export interface Application {
  id: string;
  company_id: string | null;
  job_title: string;
  job_description: string | null;
  job_url: string | null;
  job_type: 'full-time' | 'part-time' | 'contract' | 'internship' | 'freelance';
  employment_type: 'full-time' | 'part-time' | 'contract';
  remote_type: 'remote' | 'hybrid' | 'onsite';
  location: string | null;
  salary_min: number | null;
  salary_max: number | null;
  currency: string;
  posting_date: Date | null;
  deadline: Date | null;
  applied_date: Date | null;
  current_status: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  source: string;
  recruiter_id: string | null;
  contact_id: string | null;
  resume_id: string | null;
  cover_letter_id: string | null;
  tags: string[];
  notes: string;
  is_favorite: boolean;
  is_archived: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface Company {
  id: string;
  name: string;
  logo_uri: string | null;
  website: string | null;
  industry: string | null;
  size: string | null;
  location: string | null;
  notes: string;
  created_at: Date;
  updated_at: Date;
}

export interface Contact {
  id: string;
  name: string;
  position: string | null;
  company_id: string | null;
  email: string | null;
  phone: string | null;
  linkedin: string | null;
  notes: string;
  relationship: string | null;
  created_at: Date;
  updated_at: Date;
}

export interface Interview {
  id: string;
  application_id: string;
  type: 'recruiter' | 'hr' | 'behavioral' | 'technical' | 'coding' | 'system_design' | 'manager' | 'final' | 'other';
  date: Date;
  time: string;
  duration_minutes: number | null;
  interviewer: string | null;
  location: string | null;
  meeting_url: string | null;
  phone_number: string | null;
  notes: string;
  preparation_notes: string;
  outcome: string | null;
  created_at: Date;
  updated_at: Date;
}

export interface Task {
  id: string;
  application_id: string | null;
  title: string;
  description: string | null;
  due_date: Date | null;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  is_completed: boolean;
  completed_at: Date | null;
  notes: string;
  parent_id: string | null;
  is_recurring: boolean;
  recurring_interval: string | null;
  created_at: Date;
  updated_at: Date;
}

export interface Note {
  id: string;
  application_id: string | null;
  content: string;
  category: 'recruiter_notes' | 'interview_notes' | 'technical_notes' | 'company_research' | 'salary_discussion' | 'follow_up' | 'general';
  is_important: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface Document {
  id: string;
  application_id: string | null;
  name: string;
  type: 'resume' | 'cover_letter' | 'portfolio' | 'certificate' | 'assessment' | 'other';
  file_uri: string;
  mime_type: string;
  file_size: number;
  version: string | null;
  notes: string;
  created_at: Date;
  updated_at: Date;
}

export interface Resume extends Document {
  type: 'resume';
}

export interface CoverLetter extends Document {
  type: 'cover_letter';
}

export interface Offer {
  id: string;
  application_id: string;
  base_salary: number | null;
  bonus: number | null;
  equity: string | null;
  benefits: string | null;
  start_date: Date | null;
  expiration_date: Date | null;
  status: 'received' | 'reviewing' | 'negotiating' | 'accepted' | 'declined' | 'expired';
  notes: string;
  created_at: Date;
  updated_at: Date;
}

export interface Tag {
  id: string;
  name: string;
  color: string;
  created_at: Date;
}

export interface Status {
  id: string;
  name: string;
  color: string;
  icon: string | null;
  order: number;
  is_custom: boolean;
  is_system: boolean;
  created_at: Date;
}

export interface StatusHistory {
  id: string;
  application_id: string;
  status_id: string;
  status_name: string;
  timestamp: Date;
  notes: string | null;
}

export interface Activity {
  id: string;
  application_id: string | null;
  type:
    | 'application_created'
    | 'application_edited'
    | 'status_changed'
    | 'interview_created'
    | 'task_completed'
    | 'note_created'
    | 'offer_received'
    | 'contact_added'
    | 'document_attached'
    | 'follow_up_completed';
  title: string;
  description: string | null;
  metadata: string | null;
  created_at: Date;
}

export interface Reminder {
  id: string;
  application_id: string | null;
  interview_id: string | null;
  task_id: string | null;
  title: string;
  date: Date;
  time: string | null;
  is_completed: boolean;
  notification_id: string | null;
  created_at: Date;
}

export interface Goal {
  id: string;
  title: string;
  target: number;
  current: number;
  type: 'applications' | 'interviews' | 'offers' | 'other';
  period: 'weekly' | 'monthly' | 'custom';
  start_date: Date;
  end_date: Date | null;
  created_at: Date;
  updated_at: Date;
}

export interface SavedFilter {
  id: string;
  name: string;
  filters: string;
  order: number;
  created_at: Date;
}

export interface Settings {
  theme: 'light' | 'dark' | 'system';
  default_status: string;
  default_currency: string;
  default_source: string;
  stale_threshold_days: number;
  notification_interviews: boolean;
  notification_follow_ups: boolean;
  notification_tasks: boolean;
  notification_deadlines: boolean;
  biometric_enabled: boolean;
  onboarding_completed: boolean;
  created_at: Date;
  updated_at: Date;
}
