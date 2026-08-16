import type { Holiday, LeaveRequest, SummaryCard } from '../types';

export const leaveHistory: LeaveRequest[] = [
  {
    id: '1',
    dateRange: 'Nov 24 - Nov 26, 2023',
    leaveType: 'Annual Leave',
    duration: '3 days',
    status: 'Pending',
  },
  {
    id: '2',
    dateRange: 'Oct 12, 2023',
    leaveType: 'Sick Leave',
    duration: '1 day',
    status: 'Approved',
  },
  {
    id: '3',
    dateRange: 'Sep 01 - Sep 05, 2023',
    leaveType: 'Annual Leave',
    duration: '5 days',
    status: 'Approved',
  },
  {
    id: '4',
    dateRange: 'Jul 14, 2023',
    leaveType: 'Personal Day',
    duration: '1 day',
    status: 'Rejected',
  },
];

export const upcomingHolidays: Holiday[] = [
  {
    id: '1',
    month: 'Dec',
    day: '25',
    name: "Christmas Day",
    type: 'Company Holiday',
  },
  {
    id: '2',
    month: 'Jan',
    day: '01',
    name: "New Year's Day",
    type: 'Company Holiday',
  },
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
