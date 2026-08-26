import { v4 as uuidv4 } from 'uuid';
import {
  Application,
  Company,
  Contact,
  Interview,
  Task,
  Note,
  Document,
  Offer,
  Goal,
  Settings,
} from '../types/models';
import { DEFAULT_STATUSES } from './statuses';
import { DEFAULT_SOURCES } from './sources';

const now = new Date();
const d = (daysAgo: number): Date => {
  const date = new Date(now);
  date.setDate(date.getDate() - daysAgo);
  return date;
};
const f = (daysFromNow: number): Date => {
  const date = new Date(now);
  date.setDate(date.getDate() + daysFromNow);
  return date;
};

export const COMPANIES: Company[] = [
  { id: 'co-1', name: 'Google', logo_uri: null, website: 'https://careers.google.com', industry: 'Technology', size: '10000+', location: 'Mountain View, CA', notes: 'FAANG company, strong engineering culture.', created_at: d(90), updated_at: d(2) },
  { id: 'co-2', name: 'Stripe', logo_uri: null, website: 'https://stripe.com/jobs', industry: 'Fintech', size: '5000-10000', location: 'San Francisco, CA', notes: 'Leading payments infrastructure company.', created_at: d(85), updated_at: d(5) },
  { id: 'co-3', name: 'Notion', logo_uri: null, website: 'https://www.notion.so/careers', industry: 'Productivity', size: '500-1000', location: 'San Francisco, CA', notes: 'All-in-one workspace tool.', created_at: d(80), updated_at: d(3) },
  { id: 'co-4', name: 'Figma', logo_uri: null, website: 'https://www.figma.com/careers', industry: 'Design Tools', size: '1000-5000', location: 'San Francisco, CA', notes: 'Collaborative design platform.', created_at: d(78), updated_at: d(4) },
  { id: 'co-5', name: 'Vercel', logo_uri: null, website: 'https://vercel.com/careers', industry: 'Developer Tools', size: '200-500', location: 'Remote', notes: 'Next.js creators, frontend cloud.', created_at: d(75), updated_at: d(1) },
  { id: 'co-6', name: 'Datadog', logo_uri: null, website: 'https://www.datadog.com/careers', industry: 'Observability', size: '5000-10000', location: 'New York, NY', notes: 'Cloud monitoring and analytics.', created_at: d(70), updated_at: d(6) },
  { id: 'co-7', name: 'Plaid', logo_uri: null, website: 'https://plaid.com/careers', industry: 'Fintech', size: '1000-5000', location: 'San Francisco, CA', notes: 'Financial data connectivity.', created_at: d(65), updated_at: d(3) },
  { id: 'co-8', name: 'Linear', logo_uri: null, website: 'https://linear.app/careers', industry: 'Developer Tools', size: '50-200', location: 'Remote', notes: 'Modern project management for software teams.', created_at: d(60), updated_at: d(2) },
];

export const CONTACTS: Contact[] = [
  { id: 'ct-1', name: 'Sarah Chen', position: 'Engineering Manager', company_id: 'co-1', email: 'sarah.chen@google.com', phone: '+1-555-0101', linkedin: 'https://linkedin.com/in/sarahchen', notes: 'Met at Google career fair.', relationship: 'Hiring Manager', created_at: d(88), updated_at: d(2) },
  { id: 'ct-2', name: 'James Park', position: 'Senior Recruiter', company_id: 'co-2', email: 'james@stripe.com', phone: '+1-555-0102', linkedin: 'https://linkedin.com/in/jamespark', notes: 'Reached out on LinkedIn.', relationship: 'Recruiter', created_at: d(84), updated_at: d(3) },
  { id: 'ct-3', name: 'Emily Rodriguez', position: 'Tech Lead', company_id: 'co-3', email: 'emily@notion.so', phone: '+1-555-0103', linkedin: 'https://linkedin.com/in/emilyrodriguez', notes: 'Former colleague referral.', relationship: 'Referral', created_at: d(79), updated_at: d(5) },
  { id: 'ct-4', name: 'Michael Torres', position: 'Product Designer', company_id: 'co-4', email: 'michael@figma.com', phone: '+1-555-0104', linkedin: 'https://linkedin.com/in/michaeltorres', notes: 'Connected at design meetup.', relationship: 'Peer', created_at: d(76), updated_at: d(4) },
  { id: 'ct-5', name: 'Priya Sharma', position: 'VP of Engineering', company_id: 'co-5', email: 'priya@vercel.com', phone: '+1-555-0105', linkedin: 'https://linkedin.com/in/priyasharma', notes: 'Senior leadership contact.', relationship: 'Hiring Manager', created_at: d(73), updated_at: d(1) },
  { id: 'ct-6', name: 'David Kim', position: 'Staff Engineer', company_id: 'co-6', email: 'david@datadog.com', phone: '+1-555-0106', linkedin: 'https://linkedin.com/in/davidkim', notes: 'Technical interviewer.', relationship: 'Interviewer', created_at: d(68), updated_at: d(6) },
  { id: 'ct-7', name: 'Alex Johnson', position: 'Engineering Director', company_id: 'co-7', email: 'alex@plaid.com', phone: '+1-555-0107', linkedin: 'https://linkedin.com/in/alexjohnson', notes: 'Met at fintech conference.', relationship: 'Hiring Manager', created_at: d(63), updated_at: d(3) },
  { id: 'ct-8', name: 'Nina Patel', position: 'CEO', company_id: 'co-8', email: 'nina@linear.app', phone: '+1-555-0108', linkedin: 'https://linkedin.com/in/ninapatel', notes: 'Startup founder, very hands-on.', relationship: 'Founder', created_at: d(58), updated_at: d(2) },
  { id: 'ct-9', name: 'Tom Bradley', position: 'Recruiter', company_id: 'co-1', email: 'tom.bradley@google.com', phone: '+1-555-0109', linkedin: 'https://linkedin.com/in/tombradley', notes: 'Campus recruiter.', relationship: 'Recruiter', created_at: d(55), updated_at: d(7) },
  { id: 'ct-10', name: 'Lisa Wang', position: 'Tech Recruiter', company_id: 'co-4', email: 'lisa@figma.com', phone: '+1-555-0110', linkedin: 'https://linkedin.com/in/lisawang', notes: 'Follow-up contact for Figma role.', relationship: 'Recruiter', created_at: d(50), updated_at: d(4) },
];

export const APPLICATIONS: Application[] = [
  {
    id: 'app-1', company_id: 'co-1', job_title: 'Senior Frontend Engineer', job_description: 'Build next-generation web experiences for Google Search.', job_url: 'https://careers.google.com/jobs/12345',
    job_type: 'full-time', employment_type: 'full-time', remote_type: 'hybrid', location: 'Mountain View, CA',
    salary_min: 180000, salary_max: 260000, currency: 'USD', posting_date: d(60), deadline: f(10), applied_date: d(45),
    current_status: 'Interview', priority: 'high', source: 'LinkedIn', recruiter_id: 'ct-9', contact_id: 'ct-1',
    resume_id: 'doc-resume-1', cover_letter_id: 'doc-cl-1', tags: ['tech', 'faang', 'frontend'], notes: 'Dream company. Focus on React and performance.',
    is_favorite: true, is_archived: false, created_at: d(60), updated_at: d(2),
  },
  {
    id: 'app-2', company_id: 'co-2', job_title: 'Full Stack Engineer', job_description: 'Work on Stripe Dashboard and Connect platform.', job_url: 'https://stripe.com/jobs/67890',
    job_type: 'full-time', employment_type: 'full-time', remote_type: 'hybrid', location: 'San Francisco, CA',
    salary_min: 170000, salary_max: 240000, currency: 'USD', posting_date: d(50), deadline: f(20), applied_date: d(40),
    current_status: 'Applied', priority: 'high', source: 'Recruiter Outreach', recruiter_id: 'ct-2', contact_id: 'ct-2',
    resume_id: 'doc-resume-1', cover_letter_id: null, tags: ['tech', 'fintech', 'fullstack'], notes: 'Stripe Atlas team. Strong interest.',
    is_favorite: true, is_archived: false, created_at: d(50), updated_at: d(5),
  },
  {
    id: 'app-3', company_id: 'co-3', job_title: 'Product Engineer', job_description: 'Ship features used by millions in Notion workspace.', job_url: 'https://notion.so/careers/11111',
    job_type: 'full-time', employment_type: 'full-time', remote_type: 'remote', location: 'Remote',
    salary_min: 150000, salary_max: 210000, currency: 'USD', posting_date: d(45), deadline: f(15), applied_date: d(35),
    current_status: 'Interview', priority: 'medium', source: 'Company Website', recruiter_id: null, contact_id: 'ct-3',
    resume_id: 'doc-resume-1', cover_letter_id: 'doc-cl-2', tags: ['tech', 'product', 'remote'], notes: 'Product-focused role. Good culture fit.',
    is_favorite: false, is_archived: false, created_at: d(45), updated_at: d(3),
  },
  {
    id: 'app-4', company_id: 'co-4', job_title: 'Design Engineer', job_description: 'Bridge design and engineering at Figma.', job_url: 'https://figma.com/careers/22222',
    job_type: 'full-time', employment_type: 'full-time', remote_type: 'hybrid', location: 'San Francisco, CA',
    salary_min: 160000, salary_max: 230000, currency: 'USD', posting_date: d(42), deadline: f(12), applied_date: d(32),
    current_status: 'Offer', priority: 'urgent', source: 'Referral', recruiter_id: 'ct-10', contact_id: 'ct-4',
    resume_id: 'doc-resume-2', cover_letter_id: 'doc-cl-3', tags: ['design', 'frontend', 'figma'], notes: 'Offer received! Reviewing package.',
    is_favorite: true, is_archived: false, created_at: d(42), updated_at: d(1),
  },
  {
    id: 'app-5', company_id: 'co-5', job_title: 'Staff Software Engineer', job_description: 'Lead Next.js core framework development.', job_url: 'https://vercel.com/careers/33333',
    job_type: 'full-time', employment_type: 'full-time', remote_type: 'remote', location: 'Remote',
    salary_min: 200000, salary_max: 300000, currency: 'USD', posting_date: d(38), deadline: f(25), applied_date: d(28),
    current_status: 'Researching', priority: 'medium', source: 'Twitter/X', recruiter_id: null, contact_id: 'ct-5',
    resume_id: 'doc-resume-1', cover_letter_id: null, tags: ['tech', 'remote', 'senior'], notes: 'Need to prepare system design.',
    is_favorite: false, is_archived: false, created_at: d(38), updated_at: d(1),
  },
  {
    id: 'app-6', company_id: 'co-6', job_title: 'Senior Software Engineer', job_description: 'Build observability tools for modern cloud stacks.', job_url: 'https://datadog.com/careers/44444',
    job_type: 'full-time', employment_type: 'full-time', remote_type: 'hybrid', location: 'New York, NY',
    salary_min: 175000, salary_max: 250000, currency: 'USD', posting_date: d(55), deadline: null, applied_date: d(42),
    current_status: 'Rejected', priority: 'medium', source: 'Indeed', recruiter_id: null, contact_id: 'ct-6',
    resume_id: 'doc-resume-1', cover_letter_id: null, tags: ['tech', 'backend', 'observability'], notes: 'Rejected after final round. Feedback: culture mismatch.',
    is_favorite: false, is_archived: true, created_at: d(55), updated_at: d(10),
  },
  {
    id: 'app-7', company_id: 'co-7', job_title: 'Backend Engineer', job_description: 'Work on Plaid Link and data connectivity APIs.', job_url: 'https://plaid.com/careers/55555',
    job_type: 'full-time', employment_type: 'full-time', remote_type: 'hybrid', location: 'San Francisco, CA',
    salary_min: 165000, salary_max: 235000, currency: 'USD', posting_date: d(35), deadline: f(30), applied_date: d(25),
    current_status: 'Pending', priority: 'medium', source: 'Networking Event', recruiter_id: null, contact_id: 'ct-7',
    resume_id: 'doc-resume-1', cover_letter_id: 'doc-cl-1', tags: ['backend', 'fintech', 'api'], notes: 'Met Alex at fintech conference. Strong lead.',
    is_favorite: false, is_archived: false, created_at: d(35), updated_at: d(3),
  },
  {
    id: 'app-8', company_id: 'co-8', job_title: 'Founding Engineer', job_description: 'Join Linear as an early engineer building the future of project management.', job_url: 'https://linear.app/careers/66666',
    job_type: 'full-time', employment_type: 'full-time', remote_type: 'remote', location: 'Remote',
    salary_min: 140000, salary_max: 200000, currency: 'USD', posting_date: d(30), deadline: f(35), applied_date: d(20),
    current_status: 'Applied', priority: 'high', source: 'AngelList', recruiter_id: null, contact_id: 'ct-8',
    resume_id: 'doc-resume-1', cover_letter_id: 'doc-cl-2', tags: ['startup', 'remote', 'founder'], notes: 'Small team, high impact. Equity opportunity.',
    is_favorite: false, is_archived: false, created_at: d(30), updated_at: d(2),
  },
  {
    id: 'app-9', company_id: 'co-1', job_title: 'Staff UX Engineer', job_description: 'Shape the design system and component architecture for Google products.', job_url: 'https://careers.google.com/jobs/77777',
    job_type: 'full-time', employment_type: 'full-time', remote_type: 'onsite', location: 'Mountain View, CA',
    salary_min: 210000, salary_max: 310000, currency: 'USD', posting_date: d(25), deadline: f(40), applied_date: d(18),
    current_status: 'Wishlist', priority: 'low', source: 'LinkedIn', recruiter_id: 'ct-9', contact_id: 'ct-1',
    resume_id: null, cover_letter_id: null, tags: ['design', 'faang', 'system'], notes: 'On-site only. Consider relocation.',
    is_favorite: false, is_archived: false, created_at: d(25), updated_at: d(18),
  },
  {
    id: 'app-10', company_id: 'co-2', job_title: 'iOS Engineer', job_description: 'Build the Stripe mobile SDK and iOS apps.', job_url: 'https://stripe.com/jobs/88888',
    job_type: 'full-time', employment_type: 'full-time', remote_type: 'hybrid', location: 'San Francisco, CA',
    salary_min: 170000, salary_max: 245000, currency: 'USD', posting_date: d(22), deadline: f(22), applied_date: d(15),
    current_status: 'Applied', priority: 'low', source: 'Glassdoor', recruiter_id: 'ct-2', contact_id: 'ct-2',
    resume_id: 'doc-resume-1', cover_letter_id: null, tags: ['mobile', 'ios', 'fintech'], notes: 'Stretch role. Need to brush up on Swift.',
    is_favorite: false, is_archived: false, created_at: d(22), updated_at: d(15),
  },
  {
    id: 'app-11', company_id: 'co-5', job_title: 'Developer Advocate', job_description: 'Create content and represent Vercel in the developer community.', job_url: 'https://vercel.com/careers/99999',
    job_type: 'full-time', employment_type: 'full-time', remote_type: 'remote', location: 'Remote',
    salary_min: 145000, salary_max: 195000, currency: 'USD', posting_date: d(18), deadline: f(45), applied_date: null,
    current_status: 'Researching', priority: 'low', source: 'We Work Remotely', recruiter_id: null, contact_id: null,
    resume_id: null, cover_letter_id: null, tags: ['devrel', 'remote', 'content'], notes: 'Not sure if I want to pivot to DevRel.',
    is_favorite: false, is_archived: false, created_at: d(18), updated_at: d(18),
  },
  {
    id: 'app-12', company_id: 'co-3', job_title: 'Senior React Native Engineer', job_description: 'Build Notion mobile app features.', job_url: 'https://notion.so/careers/AAAAA',
    job_type: 'contract', employment_type: 'contract', remote_type: 'remote', location: 'Remote',
    salary_min: 100, salary_max: 140, currency: 'USD', posting_date: d(14), deadline: f(14), applied_date: d(10),
    current_status: 'Interview', priority: 'medium', source: 'Referral', recruiter_id: null, contact_id: 'ct-3',
    resume_id: 'doc-resume-1', cover_letter_id: null, tags: ['mobile', 'react-native', 'contract'], notes: 'Contract-to-hire. Referral from Emily.',
    is_favorite: false, is_archived: false, created_at: d(14), updated_at: d(3),
  },
  {
    id: 'app-13', company_id: 'co-7', job_title: 'Platform Engineer', job_description: 'Build developer tools and internal platforms at Plaid.', job_url: 'https://plaid.com/careers/BBBBB',
    job_type: 'full-time', employment_type: 'full-time', remote_type: 'hybrid', location: 'San Francisco, CA',
    salary_min: 170000, salary_max: 245000, currency: 'EUR', posting_date: d(12), deadline: f(28), applied_date: d(8),
    current_status: 'Applied', priority: 'medium', source: 'Company Website', recruiter_id: null, contact_id: null,
    resume_id: 'doc-resume-1', cover_letter_id: null, tags: ['platform', 'infrastructure', 'fintech'], notes: 'Applied through website. No referral yet.',
    is_favorite: false, is_archived: false, created_at: d(12), updated_at: d(8),
  },
  {
    id: 'app-14', company_id: 'co-4', job_title: 'Frontend Engineer', job_description: 'Build collaborative features in Figma editor.', job_url: 'https://figma.com/careers/CCCCC',
    job_type: 'full-time', employment_type: 'full-time', remote_type: 'hybrid', location: 'San Francisco, CA',
    salary_min: 155000, salary_max: 225000, currency: 'USD', posting_date: d(8), deadline: f(50), applied_date: d(5),
    current_status: 'Wishlist', priority: 'low', source: 'Built In', recruiter_id: null, contact_id: null,
    resume_id: null, cover_letter_id: null, tags: ['frontend', 'design', 'collaboration'], notes: 'Bookmark for later. Focus on offer from app-4 first.',
    is_favorite: false, is_archived: false, created_at: d(8), updated_at: d(5),
  },
  {
    id: 'app-15', company_id: 'co-6', job_title: 'Senior Frontend Engineer', job_description: 'Build dashboards and visualization tools at Datadog.', job_url: 'https://datadog.com/careers/DDDDD',
    job_type: 'part-time', employment_type: 'part-time', remote_type: 'remote', location: 'Remote',
    salary_min: 85, salary_max: 110, currency: 'EUR', posting_date: d(5), deadline: f(60), applied_date: null,
    current_status: 'Researching', priority: 'low', source: 'LinkedIn', recruiter_id: null, contact_id: null,
    resume_id: null, cover_letter_id: null, tags: ['frontend', 'part-time', 'visualization'], notes: 'Part-time option. Could be interesting side gig.',
    is_favorite: false, is_archived: false, created_at: d(5), updated_at: d(5),
  },
];

export const INTERVIEWS: Interview[] = [
  {
    id: 'int-1', application_id: 'app-1', type: 'recruiter', date: f(3), time: '10:00 AM',
    duration_minutes: 30, interviewer: 'Tom Bradley', location: null,
    meeting_url: 'https://meet.google.com/abc-defg-hij', phone_number: null,
    notes: 'Initial recruiter screen for Google SWE role.',
    preparation_notes: 'Review Google values. Prepare elevator pitch. Research Search team projects.',
    outcome: null, created_at: d(5), updated_at: d(2),
  },
  {
    id: 'int-2', application_id: 'app-1', type: 'technical', date: f(10), time: '2:00 PM',
    duration_minutes: 60, interviewer: 'Sarah Chen', location: null,
    meeting_url: 'https://meet.google.com/xyz-uvwx-rst', phone_number: null,
    notes: 'Technical phone screen with coding challenge.',
    preparation_notes: 'Practice LeetCode medium problems. Review data structures and algorithms. Focus on tree/graph problems.',
    outcome: null, created_at: d(5), updated_at: d(2),
  },
  {
    id: 'int-3', application_id: 'app-3', type: 'hr', date: f(5), time: '11:30 AM',
    duration_minutes: 45, interviewer: 'Notion HR', location: null,
    meeting_url: 'https://zoom.us/j/123456789', phone_number: null,
    notes: 'HR interview for Notion Product Engineer role.',
    preparation_notes: 'Prepare questions about company culture, benefits, team structure.',
    outcome: null, created_at: d(7), updated_at: d(3),
  },
  {
    id: 'int-4', application_id: 'app-4', type: 'final', date: d(2), time: '3:00 PM',
    duration_minutes: 60, interviewer: 'Michael Torres + Team', location: 'Figma HQ, SF',
    meeting_url: null, phone_number: null,
    notes: 'Final round at Figma. Met the whole team. Good vibes.',
    preparation_notes: 'Review design portfolio. Prepare live coding demo. Bring laptop with demo ready.',
    outcome: 'passed', created_at: d(14), updated_at: d(2),
  },
  {
    id: 'int-5', application_id: 'app-12', type: 'technical', date: f(7), time: '1:00 PM',
    duration_minutes: 60, interviewer: 'Emily Rodriguez', location: null,
    meeting_url: 'https://zoom.us/j/987654321', phone_number: null,
    notes: 'Technical interview for React Native role at Notion.',
    preparation_notes: 'Review React Native architecture. Practice building a simple collaborative feature.',
    outcome: null, created_at: d(8), updated_at: d(3),
  },
  {
    id: 'int-6', application_id: 'app-1', type: 'behavioral', date: f(15), time: '9:00 AM',
    duration_minutes: 45, interviewer: 'Google Panel', location: 'Googleplex, Mountain View',
    meeting_url: null, phone_number: null,
    notes: 'Behavioral panel interview as part of Google onsite.',
    preparation_notes: 'Prepare STAR method examples. Focus on leadership, collaboration, and conflict resolution stories.',
    outcome: null, created_at: d(5), updated_at: d(5),
  },
];

export const TASKS: Task[] = [
  {
    id: 'task-1', application_id: 'app-1', title: 'Prepare for Google recruiter screen', description: 'Research Google Search team and prepare talking points.',
    due_date: f(2), priority: 'high', is_completed: false, completed_at: null,
    notes: 'Review job description thoroughly.', parent_id: null, is_recurring: false,
    recurring_interval: null, created_at: d(5), updated_at: d(2),
  },
  {
    id: 'task-2', application_id: 'app-1', title: 'Practice LeetCode problems', description: 'Complete 5 medium problems focusing on trees and graphs.',
    due_date: f(9), priority: 'high', is_completed: false, completed_at: null,
    notes: 'Use Blind 75 list.', parent_id: 'task-1', is_recurring: true,
    recurring_interval: 'daily', created_at: d(5), updated_at: d(2),
  },
  {
    id: 'task-3', application_id: 'app-2', title: 'Research Stripe Dashboard architecture', description: 'Read Stripe engineering blog posts about their frontend stack.',
    due_date: f(14), priority: 'medium', is_completed: true, completed_at: d(5),
    notes: 'Blog post about React and TypeScript at Stripe was helpful.', parent_id: null, is_recurring: false,
    recurring_interval: null, created_at: d(20), updated_at: d(5),
  },
  {
    id: 'task-4', application_id: 'app-4', title: 'Review Figma offer letter', description: 'Carefully review compensation package and negotiate if needed.',
    due_date: f(1), priority: 'urgent', is_completed: false, completed_at: null,
    notes: 'Compare with market rates. Check equity details.', parent_id: null, is_recurring: false,
    recurring_interval: null, created_at: d(1), updated_at: d(1),
  },
  {
    id: 'task-5', application_id: 'app-3', title: 'Prepare Notion product demo', description: 'Build a sample project to demonstrate product thinking.',
    due_date: f(4), priority: 'high', is_completed: false, completed_at: null,
    notes: 'Create a mini-project management tool using Notion API.', parent_id: null, is_recurring: false,
    recurring_interval: null, created_at: d(6), updated_at: d(3),
  },
  {
    id: 'task-6', application_id: 'app-12', title: 'Review React Native testing patterns', description: 'Study testing strategies for React Native apps.',
    due_date: f(6), priority: 'medium', is_completed: false, completed_at: null,
    notes: 'Focus on Detox and Jest.', parent_id: null, is_recurring: false,
    recurring_interval: null, created_at: d(8), updated_at: d(3),
  },
  {
    id: 'task-7', application_id: null, title: 'Update resume with latest projects', description: 'Add Figma and Notion project descriptions to resume.',
    due_date: f(7), priority: 'medium', is_completed: false, completed_at: null,
    notes: 'Use metrics and impact statements.', parent_id: null, is_recurring: false,
    recurring_interval: null, created_at: d(30), updated_at: d(10),
  },
  {
    id: 'task-8', application_id: null, title: 'Follow up with Stripe recruiter', description: 'Send thank-you email and ask about timeline.',
    due_date: d(1), priority: 'high', is_completed: true, completed_at: d(1),
    notes: 'James responded that they are reviewing applications this week.', parent_id: null, is_recurring: false,
    recurring_interval: null, created_at: d(10), updated_at: d(1),
  },
  {
    id: 'task-9', application_id: 'app-8', title: 'Research Linear product and tech stack', description: 'Understand Linear\'s architecture and competitive positioning.',
    due_date: f(10), priority: 'medium', is_completed: false, completed_at: null,
    notes: 'Check GitHub repos, blog posts, and HN discussions.', parent_id: null, is_recurring: false,
    recurring_interval: null, created_at: d(15), updated_at: d(2),
  },
  {
    id: 'task-10', application_id: 'app-5', title: 'Prepare system design notes', description: 'Review distributed systems concepts for Vercel interview.',
    due_date: f(18), priority: 'medium', is_completed: false, completed_at: null,
    notes: 'Focus on CDN, edge computing, serverless patterns.', parent_id: null, is_recurring: true,
    recurring_interval: 'weekly', created_at: d(14), updated_at: d(1),
  },
  {
    id: 'task-11', application_id: null, title: 'Calculate total compensation for comparison', description: 'Create spreadsheet comparing all offers and expected offers.',
    due_date: f(5), priority: 'high', is_completed: false, completed_at: null,
    notes: 'Include base, bonus, equity, and benefits.', parent_id: null, is_recurring: false,
    recurring_interval: null, created_at: d(7), updated_at: d(3),
  },
  {
    id: 'task-12', application_id: 'app-1', title: 'Send thank-you after Google interview', description: 'Write personalized thank-you notes to each interviewer.',
    due_date: null, priority: 'low', is_completed: false, completed_at: null,
    notes: 'Will do after the actual interviews.', parent_id: null, is_recurring: false,
    recurring_interval: null, created_at: d(3), updated_at: d(3),
  },
];

export const NOTES: Note[] = [
  { id: 'note-1', application_id: 'app-1', content: 'Google recruiter mentioned they are looking for someone with strong React performance optimization experience. I should highlight my work on Core Web Vitals and lazy loading patterns from my last project.', category: 'recruiter_notes', is_important: true, created_at: d(10), updated_at: d(2) },
  { id: 'note-2', application_id: 'app-4', content: 'During the final round at Figma, the team was very impressed with the live demo. Michael Torres specifically mentioned he liked the approach to collaborative cursors. Offer expected this week.', category: 'interview_notes', is_important: true, created_at: d(2), updated_at: d(2) },
  { id: 'note-3', application_id: 'app-3', content: 'Notion uses TypeScript, React, and their own data layer. They are migrating from a monolith to microservices. Good opportunity to grow in system design.', category: 'company_research', is_important: false, created_at: d(20), updated_at: d(5) },
  { id: 'note-4', application_id: 'app-4', content: 'Figma is offering 180K base + 40K annual bonus + 0.05% equity over 4 years. Total comp around 250K first year. Need to verify the vesting schedule.', category: 'salary_discussion', is_important: true, created_at: d(1), updated_at: d(1) },
  { id: 'note-5', application_id: 'app-2', content: 'James from Stripe mentioned they are hiring aggressively for the Dashboard team. He recommended preparing for a system design interview focused on real-time data.', category: 'recruiter_notes', is_important: false, created_at: d(15), updated_at: d(5) },
  { id: 'note-6', application_id: null, content: 'General note: I should create a tracking spreadsheet for all active applications and their deadlines. Set up a weekly review cadence.', category: 'general', is_important: false, created_at: d(30), updated_at: d(10) },
  { id: 'note-7', application_id: 'app-1', content: 'Technical prep notes for Google: Review graph traversal (BFS/DFS), dynamic programming patterns, and system design for Search. Practice explaining code out loud.', category: 'technical_notes', is_important: true, created_at: d(8), updated_at: d(2) },
  { id: 'note-8', application_id: 'app-8', content: 'Linear is a 50-person company. They use Rust and TypeScript. Very opinionated about product. Nina is hands-on and reviews code. High bar for engineering.', category: 'company_research', is_important: false, created_at: d(12), updated_at: d(2) },
];

export const DOCUMENTS: Document[] = [
  { id: 'doc-resume-1', application_id: null, name: 'Resume_Software_Engineer_v3.pdf', type: 'resume', file_uri: '/documents/resume_v3.pdf', mime_type: 'application/pdf', file_size: 245000, version: '3.0', notes: 'Main resume for software engineering roles.', created_at: d(30), updated_at: d(5) },
  { id: 'doc-resume-2', application_id: null, name: 'Resume_Design_Engineer_v1.pdf', type: 'resume', file_uri: '/documents/resume_design_v1.pdf', mime_type: 'application/pdf', file_size: 268000, version: '1.0', notes: 'Specialized resume for design engineering roles.', created_at: d(20), updated_at: d(10) },
  { id: 'doc-cl-1', application_id: 'app-1', name: 'Cover_Letter_Google_SWE.pdf', type: 'cover_letter', file_uri: '/documents/cl_google.pdf', mime_type: 'application/pdf', file_size: 85000, version: '1.0', notes: 'Tailored for Google SWE role.', created_at: d(44), updated_at: d(44) },
  { id: 'doc-cl-2', application_id: 'app-3', name: 'Cover_Letter_Notion_PE.pdf', type: 'cover_letter', file_uri: '/documents/cl_notion.pdf', mime_type: 'application/pdf', file_size: 92000, version: '1.0', notes: 'Tailored for Notion Product Engineer.', created_at: d(34), updated_at: d(34) },
  { id: 'doc-cl-3', application_id: 'app-4', name: 'Cover_Letter_Figma_DE.pdf', type: 'cover_letter', file_uri: '/documents/cl_figma.pdf', mime_type: 'application/pdf', file_size: 78000, version: '1.0', notes: 'Tailored for Figma Design Engineer.', created_at: d(31), updated_at: d(31) },
  { id: 'doc-portfolio-1', application_id: 'app-4', name: 'Portfolio_Samples.pdf', type: 'portfolio', file_uri: '/documents/portfolio.pdf', mime_type: 'application/pdf', file_size: 3200000, version: '2.0', notes: 'Design portfolio with case studies.', created_at: d(15), updated_at: d(5) },
];

export const OFFERS: Offer[] = [
  {
    id: 'offer-1', application_id: 'app-4', base_salary: 180000, bonus: 40000,
    equity: '0.05% over 4 years', benefits: 'Health, dental, vision, 401k match, unlimited PTO, learning stipend',
    start_date: f(30), expiration_date: f(14), status: 'reviewing',
    notes: 'Need to negotiate equity. Compare with market rates for design engineers in SF.',
    created_at: d(1), updated_at: d(1),
  },
];

export const GOALS: Goal[] = [
  { id: 'goal-1', title: 'Apply to 5 companies per week', target: 20, current: 15, type: 'applications', period: 'monthly', start_date: d(30), end_date: f(0), created_at: d(30), updated_at: d(5) },
  { id: 'goal-2', title: 'Get 3 interviews per week', target: 12, current: 6, type: 'interviews', period: 'monthly', start_date: d(30), end_date: f(0), created_at: d(30), updated_at: d(3) },
  { id: 'goal-3', title: 'Land 2 offers this month', target: 2, current: 1, type: 'offers', period: 'monthly', start_date: d(30), end_date: f(0), created_at: d(30), updated_at: d(1) },
  { id: 'goal-4', title: 'Apply to 50 companies total', target: 50, current: 15, type: 'applications', period: 'custom', start_date: d(90), end_date: f(60), created_at: d(90), updated_at: d(5) },
];

export const DEFAULT_SETTINGS: Settings = {
  theme: 'system',
  default_status: 'status-wishlist',
  default_currency: 'USD',
  default_source: 'LinkedIn',
  stale_threshold_days: 14,
  notification_interviews: true,
  notification_follow_ups: true,
  notification_tasks: true,
  notification_deadlines: true,
  biometric_enabled: false,
  onboarding_completed: true,
  created_at: d(90),
  updated_at: d(1),
};

export const ALL_STATUSES = DEFAULT_STATUSES;
export const ALL_SOURCES = DEFAULT_SOURCES;
