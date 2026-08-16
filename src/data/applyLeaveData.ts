export interface LeaveTypeOption {
  value: string;
  label: string;
}

export const leaveTypes: LeaveTypeOption[] = [
  { value: 'annual', label: 'Annual Leave (14 days remaining)' },
  { value: 'sick', label: 'Sick Leave' },
  { value: 'maternity', label: 'Maternity/Paternity Leave' },
  { value: 'important', label: 'Important Reason (Unpaid)' },
];
