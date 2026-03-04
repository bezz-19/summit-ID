# Supabase Setup Guide

## 1. Create Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Sign up or log in
3. Click "New Project"
4. Fill in project details:
   - Name: summit-id
   - Database Password: (create a strong password)
   - Region: (choose closest to you)
5. Click "Create new project"

## 2. Get API Keys

1. In your Supabase project dashboard, go to **Settings** > **API**
2. Copy the following:
   - **Project URL** (under Project URL)
   - **anon/public key** (under Project API keys)

## 3. Configure Environment Variables

1. Open `.env.local` file in the project root
2. Replace the placeholder values:

```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

## 4. Create Database Tables (Optional)

If you want to store running activities, create a table:

1. Go to **Table Editor** in Supabase dashboard
2. Click "Create a new table"
3. Table name: `activities`
4. Add columns:
   - `id` (uuid, primary key, default: uuid_generate_v4())
   - `user_id` (uuid, foreign key to auth.users)
   - `title` (text)
   - `distance` (numeric)
   - `duration` (integer, in seconds)
   - `pace` (text)
   - `created_at` (timestamp, default: now())

5. Enable Row Level Security (RLS):
   - Click on the table
   - Go to "Policies"
   - Add policy: "Users can view their own activities"
   ```sql
   CREATE POLICY "Users can view own activities"
   ON activities FOR SELECT
   USING (auth.uid() = user_id);
   ```

## 5. Test the Integration

1. Restart the dev server:
   ```bash
   npm run dev
   ```

2. Open http://localhost:3001
3. Click "Sign In" button
4. Try signing up with an email and password
5. Check your email for confirmation link
6. After confirming, you can log in and access the dashboard

## Features Implemented

✅ Authentication (Sign Up / Sign In / Sign Out)
✅ Protected routes (Dashboard requires authentication)
✅ Server-side and client-side Supabase clients
✅ Middleware for session management
✅ User dashboard with basic stats

## Next Steps

- Create activities table in Supabase
- Add functionality to create/read/update/delete running activities
- Add profile management
- Implement social features (follow users, like activities)
- Add real-time updates using Supabase Realtime
