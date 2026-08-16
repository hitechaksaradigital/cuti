import { fetchLeaveRequests, submitLeaveRequest } from './supabase';
import type { LeaveRequest, SummaryCard, Holiday } from '../types';

export const leaveHistory: LeaveRequest[] = [
  {
    id: '1',
    leave_type: 'Annual Leave',
    start_date: '2023-11-24',
    end_date: '2023-11-26',
    duration_days: 3,
    reason: 'Family vacation',
    status: 'Pending',
    created_at: '2023-11-20T00:00:00Z',
  },
  {
    id: '2',
    leave_type: 'Sick Leave',
    start_date: '2023-10-12',
    end_date: '2023-10-12',
    duration_days: 1,
    reason: 'Not feeling well',
    status: 'Approved',
    created_at: '2023-10-10T00:00:00Z',
  },
  {
    id: '3',
    leave_type: 'Annual Leave',
    start_date: '2023-09-01',
    end_date: '2023-09-05',
    duration_days: 5,
    reason: 'Extended holiday',
    status: 'Approved',
    created_at: '2023-08-28T00:00:00Z',
  },
  {
    id: '4',
    leave_type: 'Personal Day',
    start_date: '2023-07-14',
    end_date: '2023-07-14',
    duration_days: 1,
    reason: 'Personal matter',
    status: 'Rejected',
    created_at: '2023-07-10T00:00:00Z',
  },
];

export const upcomingHolidays: Holiday[] = [
  { id: '1', month: 'Dec', day: '25', name: 'Christmas Day', type: 'Company Holiday' },
  { id: '2', month: 'Jan', day: '01', name: "New Year's Day", type: 'Company Holiday' },
];

export const summaryCards: SummaryCard[] = [
  {
    id: 'remaining',
    title: 'Remaining Annual Leave',
    subtitle: 'Out of 20 days allowance',
    value: '12',
    valueSuffix: 'days',
    badgeText: '',
    badgeColor: '',
    accentColor: 'text-primary',
    icon: 'event_available',
  },
  {
    id: 'pending',
    title: 'Pending Requests',
    subtitle: 'Awaiting manager approval',
    value: '1',
    valueSuffix: '',
    badgeText: 'Pending Review',
    badgeColor: 'bg-[#F7D87F] text-[#4e3e00]',
    accentColor: 'text-[#725c0d]',
    icon: '',
  },
  {
    id: 'approved',
    title: 'Approved Leaves',
    subtitle: 'Successfully processed this year',
    value: '5',
    valueSuffix: '',
    badgeText: 'Approved',
    badgeColor: 'bg-green-100 text-green-800',
    accentColor: 'text-on-surface',
    icon: '',
  },
];

export async function getLeaveRequests(): Promise<LeaveRequest[]> {
  try {
    return await fetchLeaveRequests();
  } catch {
    return leaveHistory;
  }
}

export async function createLeaveRequest(
  payload: Omit<LeaveRequest, 'id' | 'created_at' | 'status'>
): Promise<LeaveRequest> {
  return submitLeaveRequest(payload);
}
