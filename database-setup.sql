-- Create the leads table in your Supabase database
-- Run this SQL in the Supabase SQL Editor

CREATE TABLE IF NOT EXISTS leads (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  lead_type TEXT NOT NULL CHECK (lead_type IN ('ai_business', 'real_estate')),
  
  -- Common fields
  owner_name TEXT,
  phone TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE, -- Unique for upsert functionality
  address TEXT,
  city TEXT,
  state TEXT,
  status TEXT NOT NULL DEFAULT 'Cold',
  next_followup DATE,
  notes TEXT,
  
  -- AI Business specific fields
  title_position TEXT,
  company_name TEXT,
  website TEXT,
  category TEXT,
  
  -- Real Estate specific fields
  property_owner_name TEXT,
  lead_type_re TEXT, -- buyer/seller
  property_type TEXT
  );

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_leads_lead_type ON leads(lead_type);
CREATE INDEX IF NOT EXISTS idx_leads_status ON leads(status);
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads(created_at DESC);

-- Enable Row Level Security (optional - remove if you don't need auth)
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

-- Create a policy that allows all operations (adjust based on your needs)
CREATE POLICY "Allow all operations on leads" ON leads
  FOR ALL
  USING (true)
  WITH CHECK (true);
