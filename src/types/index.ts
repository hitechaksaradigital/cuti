export type LeaveStatus = 'Pending' | 'Approved' | 'Rejected';

export interface LeaveRequest {
  id: string;
  leave_type: string;
  start_date: string;
  end_date: string;
  duration_days: number;
  reason: string;
  supporting_documents_url?: string;
  handover_to?: string;
  status: LeaveStatus;
  created_at: string;
}

export interface Holiday {
  id: string;
  month: string;
  day: string;
  name: string;
  type: string;
}

export interface SummaryCard {
  id: string;
  title: string;
  subtitle: string;
  value: string;
  valueSuffix: string;
  badgeText: string;
  badgeColor: string;
  accentColor: string;
  icon: string;
}
