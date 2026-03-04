# Database Setup - Create Activities Table

## Step 1: Create Table in Supabase

1. Open your Supabase Dashboard
2. Go to **SQL Editor**
3. Click **New Query**
4. Copy and paste this SQL:

```sql
-- Create activities table
CREATE TABLE activities (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  distance DECIMAL(10, 2) NOT NULL,
  duration DECIMAL(10, 2) NOT NULL,
  pace TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE activities ENABLE ROW LEVEL SECURITY;

-- Create policy: Users can view their own activities
CREATE POLICY "Users can view own activities"
ON activities FOR SELECT
USING (auth.uid() = user_id);

-- Create policy: Users can insert their own activities
CREATE POLICY "Users can insert own activities"
ON activities FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- Create policy: Users can update their own activities
CREATE POLICY "Users can update own activities"
ON activities FOR UPDATE
USING (auth.uid() = user_id);

-- Create policy: Users can delete their own activities
CREATE POLICY "Users can delete own activities"
ON activities FOR DELETE
USING (auth.uid() = user_id);

-- Create index for faster queries
CREATE INDEX activities_user_id_idx ON activities(user_id);
CREATE INDEX activities_created_at_idx ON activities(created_at DESC);
```

5. Click **Run** or press `Ctrl + Enter`

## Step 2: Verify Table Creation

1. Go to **Table Editor** in Supabase
2. You should see `activities` table with columns:
   - `id` (uuid)
   - `user_id` (uuid)
   - `title` (text)
   - `distance` (numeric)
   - `duration` (numeric)
   - `pace` (text)
   - `created_at` (timestamp)

## Step 3: Test the Application

1. Restart your dev server (if needed)
2. Login to your account
3. Click **"Add Activity"** button
4. Fill in:
   - Title: "Morning Run"
   - Distance: 5.0 km
   - Duration: 30 minutes
5. Click **"Save Activity"**
6. You should see:
   - Stats updated (1 run, 5.0 km, 30 min)
   - Activity appears in "Recent Activities"

## How It Works

### Data Flow:
1. **User adds activity** → Form submission
2. **Calculate pace** → duration / distance
3. **Save to Supabase** → `activities` table
4. **Dashboard fetches data** → Show stats & list
5. **Stats calculated** → Sum of all user's activities

### Security (RLS):
- Users can only see/edit their own activities
- `user_id` automatically linked to logged-in user
- Database enforces security at row level

### Features:
✅ Add running activities
✅ Auto-calculate pace
✅ Real-time stats (total runs, distance, time)
✅ Activity history with details
✅ Secure with Row Level Security
