import { createClient } from '@supabase/supabase-js';
import type { LeaveRequest } from '../types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY');
}

export const supabase = createClient<{
  leave_requests: LeaveRequest;
}>(supabaseUrl, supabaseAnonKey);
