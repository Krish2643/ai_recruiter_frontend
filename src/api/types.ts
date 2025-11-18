export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export type JobApplicationStatus = 'Applied' | 'Interview' | 'Offer' | 'Rejected';

export interface JobApplication {
  id: string;
  jobTitle: string;
  companyName: string;
  applicationDate: string;
  status: JobApplicationStatus;
  notes?: string;
  companyLogo?: string;
  location?: string;
  salary?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface JobApplicationsResponse {
  applications: JobApplication[];
  pagination: PaginationMeta;
}

export interface DocumentItem {
  id: string;
  name: string;
  type: 'cv' | 'cover-letter' | 'certificate';
  fileName: string;
  uploadDate: string;
  size: number;
  url: string;
  mimeType?: string;
}

export interface DocumentsResponse {
  documents: DocumentItem[];
  pagination: PaginationMeta;
}

export interface DocumentStatusSummary {
  totalDocuments: number;
  cvCount: number;
  coverLetterCount: number;
  certificateCount: number;
  totalSize: number;
}

export interface DashboardStats {
  totalApplications: number;
  interviewsScheduled: number;
  offersReceived: number;
}

export interface ProgressKpiResponse {
  totalApplications: number;
  totalApplicationsChange: number;
  interviewsScheduled: number;
  interviewsScheduledChange: number;
  offersReceived: number;
  offersReceivedChange: number;
  rejections: number;
  rejectionsChange: number;
}

export interface ProgressChartsResponse {
  applicationsOverTime: Array<{
    date: string;
    count: number;
  }>;
  statusDistribution: Record<string, number>;
  timeline: Array<{
    date: string;
    event: string;
    applicationId: string;
    jobTitle: string;
    companyName: string;
  }>;
}

export interface ProgressActivityItem {
  id: string;
  type: 'status_change' | 'application_created' | 'application_updated';
  applicationId: string;
  jobTitle: string;
  companyName: string;
  description: string;
  timestamp: string;
}

export interface ProgressActivityResponse {
  activities: ProgressActivityItem[];
}

export interface AiChatResponse {
  messageId: string;
  response: string;
  conversationId: string;
  timestamp: string;
}

export interface AiConversation {
  id: string;
  title: string;
  lastMessage: string;
  lastMessageTime: string;
  messageCount: number;
}

export interface AiConversationsResponse {
  conversations: AiConversation[];
  pagination: PaginationMeta;
}

export interface AiConversationMessagesResponse {
  messages: Array<{
    id: string;
    type: 'user' | 'ai';
    content: string;
    timestamp: string;
  }>;
  pagination: PaginationMeta;
}

