import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type LeadType = 'ai_business' | 'real_estate';

export interface Lead {
  id: string;
  created_at: string;
  lead_type: LeadType;

  // Common fields
  owner_name?: string;
  phone: string;
  email: string;
  address?: string;
  city?: string;
  state?: string;
  status: string;
  next_followup?: string;
  notes?: string;

  // AI Business fields
  title_position?: string;
  company_name?: string;
  website?: string;
  category?: string;

  // Real Estate fields
  property_owner_name?: string;
  lead_type_re?: string; // buyer/seller
  property_type?: string;
}
