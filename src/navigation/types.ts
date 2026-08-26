import { NavigatorScreenParams } from '@react-navigation/native';

export interface ApplicationDraft {
  company_id?: string;
  job_title?: string;
  job_description?: string;
  job_url?: string;
  job_type?: string;
  employment_type?: string;
  remote_type?: string;
  location?: string;
  salary_min?: string;
  salary_max?: string;
  currency?: string;
  current_status?: string;
  priority?: string;
  source?: string;
  tags?: string[];
  notes?: string;
}

export type DashboardStackParamList = {
  DashboardMain: undefined;
  ApplicationDetail: { applicationId: string };
  CompanyDetail: { companyId: string };
  InterviewDetail: { interviewId: string };
  AddApplication: undefined;
  AddInterview: { applicationId?: string };
  AddTask: { applicationId?: string };
};

export type ApplicationsStackParamList = {
  ApplicationsList: undefined;
  ApplicationDetail: { applicationId: string };
  AddApplication: undefined;
  EditApplication: { applicationId: string };
  CompanyDetail: { companyId: string };
  AddCompany: undefined;
  EditCompany: { companyId: string };
  ContactDetail: { contactId: string };
  AddContact: { companyId?: string };
  EditContact: { contactId: string };
  AddInterview: { applicationId?: string };
  AddTask: { applicationId?: string };
  AddNote: { applicationId?: string };
  AddOffer: { applicationId: string };
};

export type CalendarStackParamList = {
  CalendarMain: undefined;
  InterviewDetail: { interviewId: string };
  AddInterview: { applicationId?: string };
  AddTask: { applicationId?: string };
};

export type AnalyticsStackParamList = {
  AnalyticsMain: undefined;
  Goals: undefined;
};

export type MoreStackParamList = {
  MoreMain: undefined;
  Settings: undefined;
  TagManagement: undefined;
  StatusManagement: undefined;
  ArchivedApplications: undefined;
  ImportExport: undefined;
  BackupRestore: undefined;
};

export type MainTabParamList = {
  Dashboard: NavigatorScreenParams<DashboardStackParamList>;
  Applications: NavigatorScreenParams<ApplicationsStackParamList>;
  Calendar: NavigatorScreenParams<CalendarStackParamList>;
  Analytics: NavigatorScreenParams<AnalyticsStackParamList>;
  More: NavigatorScreenParams<MoreStackParamList>;
};

export type RootStackParamList = {
  Main: NavigatorScreenParams<MainTabParamList>;
  ApplicationDetail: { applicationId: string };
  CompanyDetail: { companyId: string };
  ContactDetail: { contactId: string };
  InterviewDetail: { interviewId: string };
  AddApplication: { step?: number; draftData?: ApplicationDraft } | undefined;
  EditApplication: { applicationId: string };
  AddInterview: { applicationId?: string } | undefined;
  AddTask: { applicationId?: string } | undefined;
  AddNote: { applicationId?: string } | undefined;
  AddFollowUp: { applicationId?: string } | undefined;
  AddCompany: undefined;
  EditCompany: { companyId: string };
  AddContact: { companyId?: string } | undefined;
  EditContact: { contactId: string };
  AddOffer: { applicationId: string };
  Settings: undefined;
  Search: undefined;
  AllApplications: undefined;
  TagManagement: undefined;
  StatusManagement: undefined;
  Goals: undefined;
  ArchivedApplications: undefined;
  ImportExport: undefined;
  BackupRestore: undefined;
  Onboarding: undefined;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
