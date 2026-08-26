import { NavigatorScreenParams } from '@react-navigation/native';

export type DashboardStackParamList = {
  DashboardMain: undefined;
  ApplicationDetail: { applicationId: string };
  CompanyDetail: { companyId: string };
  InterviewDetail: { interviewId: string };
};

export type ApplicationsStackParamList = {
  ApplicationsList: undefined;
  ApplicationDetail: { applicationId: string };
  ApplicationForm: { applicationId?: string };
  CompanyDetail: { companyId: string };
  CompanyForm: { companyId?: string };
  ContactDetail: { contactId: string };
  ContactForm: { contactId?: string };
};

export type CalendarStackParamList = {
  CalendarMain: undefined;
  InterviewDetail: { interviewId: string };
  InterviewForm: { interviewId?: string; applicationId?: string };
  TaskDetail: { taskId: string };
  TaskForm: { taskId?: string; applicationId?: string };
};

export type AnalyticsStackParamList = {
  AnalyticsMain: undefined;
  GoalDetail: { goalId: string };
  GoalForm: { goalId?: string };
};

export type MoreStackParamList = {
  MoreMain: undefined;
  Settings: undefined;
  Tags: undefined;
  TagForm: { tagId?: string };
  SavedFilters: undefined;
  About: undefined;
  DataExport: undefined;
  Help: undefined;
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
  ApplicationForm: { applicationId?: string };
  CompanyForm: { companyId?: string };
  ContactForm: { contactId?: string };
  InterviewForm: { interviewId?: string; applicationId?: string };
  TaskForm: { taskId?: string; applicationId?: string };
  NoteForm: { noteId?: string; applicationId?: string };
  DocumentForm: { documentId?: string; applicationId?: string };
  OfferForm: { offerId?: string; applicationId?: string };
  GoalForm: { goalId?: string };
  ReminderForm: { reminderId?: string; applicationId?: string };
  TagForm: { tagId?: string };
  Settings: undefined;
  Onboarding: undefined;
};
