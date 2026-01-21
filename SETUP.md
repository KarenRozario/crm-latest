# Venture Dynamics CRM Setup Guide

## Database Setup

1. Go to your Supabase project dashboard: https://supabase.com/dashboard
2. Navigate to the SQL Editor
3. Copy and paste the contents of `database-setup.sql`
4. Run the SQL to create your leads table

## Google Sheets Integration Setup

### 1. Set Up Your Google Sheets API

**Enable Google Sheets API:**
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Google Sheets API
4. Create an API key (API & Services > Credentials > Create Credentials > API Key)

**Your API Key:** `AIzaSyD4ym8xjAQLKLKcQVgNP_v3MeO67cdKhXA`

### 2. Make Your Google Sheets Public (Read Access)

For each Google Sheet, you need to make it accessible:
1. Open your Google Sheet
2. Click "Share" button
3. Change access to "Anyone with the link can view"
4. Copy the sheet ID from the URL

### 3. Add Google API Key as Secret

You need to add your Google API key as a secret/environment variable:

**Option A - Using Secrets in Supabase Dashboard:**
1. Go to your Supabase project settings
2. Navigate to Edge Functions > Settings
3. Add a new secret: `GOOGLE_API_KEY` = `AIzaSyD4ym8xjAQLKLKcQVgNP_v3MeO67cdKhXA`

**Option B - Using Supabase CLI:**
```bash
supabase secrets set GOOGLE_API_KEY=AIzaSyD4ym8xjAQLKLKcQVgNP_v3MeO67cdKhXA
```

### 4. Google Sheets Format

Your Google Sheets should have the following column headers (first row):

**AI Business CRM Sheet:**
- Owner Name
- Phone
- Email
- Address (full)
- City
- State
- Title/Position
- Company Name
- Website
- Category
- Status
- Next Follow-up
- Notes

**Real Estate CRM Sheet:**
- Property Owner Name
- Phone
- Email
- Address (full)
- City
- State
- Lead Type (Buyer/Seller)
- Property Type
- Status
- Next Follow-up
- Notes

### 3. Sheet IDs

Your sheet IDs are:
- AI Business CRM: `12TXzioqcLRn1CvDlBPpAFoyQZbTsXVEwKas_1YI8i30`
- Real Estate CRM: `1A8QgRYD--hdAJOWid70p5ZqdO0UYK6N-qkaT96clsuM`

## How Sync Works

1. Click the "Sync Sheets" button in the header
2. The app will fetch data from your active Google Sheet (AI Business or Real Estate based on current mode)
3. Data will be imported into Supabase
4. Duplicates are handled by email (existing leads with same email will be updated)

## Features

- **Dual Mode**: Switch between AI Business and Real Estate CRM
- **Lead Management**: Add, view, and track leads
- **Search & Filter**: Search by name, email, phone; filter by status
- **Google Sheets Integration**: Sync data from Google Sheets to Supabase
- **Dashboard Stats**: View total leads, active clients, follow-ups due, and closed deals

## Development

```bash
npm install
npm run dev
```

## Deployment

Deploy through Lovable or your preferred hosting platform. Make sure to set the `GOOGLE_API_KEY` environment variable.
