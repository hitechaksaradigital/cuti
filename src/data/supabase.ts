import { createClient } from '@supabase/supabase-js';
import type { LeaveRequest } from '../types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export async function fetchLeaveRequests(): Promise<LeaveRequest[]> {
  const { data, error } = await supabase
    .from('leave_requests')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching leave requests:', error);
    throw error;
  }

  return (data ?? []) as LeaveRequest[];
}

export async function submitLeaveRequest(
  payload: Omit<LeaveRequest, 'id' | 'created_at' | 'status'>
): Promise<LeaveRequest> {
  const { data, error } = await supabase
    .from('leave_requests')
    .insert([{ ...payload, status: 'Pending' }])
    .select()
    .single();

  if (error) {
    console.error('Error submitting leave request:', error);
    throw error;
  }

  return data as LeaveRequest;
}
