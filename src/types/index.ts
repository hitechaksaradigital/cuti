export type LeaveStatus = 'Pending' | 'Approved' | 'Rejected';

export type LeaveType = 'Annual Leave' | 'Sick Leave' | 'Personal Day';

export interface LeaveRequest {
  id: string;
  dateRange: string;
  leaveType: LeaveType;
  duration: string;
  status: LeaveStatus;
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
