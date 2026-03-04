# Summit ID - Your Running Companion

A modern running tracking app built with Next.js 14 (App Router), Tailwind CSS, and Supabase.

## Features

- 🏃 Modern, responsive design
- 📱 Interactive phone mockups showcasing the app
- 🔐 Authentication with Supabase (Sign Up / Sign In / Sign Out)
- 👤 User dashboard with protected routes
- ⚡ Built with Next.js 14 App Router
- 🎨 Styled with Tailwind CSS
- 📊 Feature highlights section
- 🚀 Fast and optimized

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Supabase (Authentication & Database)
- Lucide React (icons)

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Set up Supabase:
   - Follow the guide in [SUPABASE_SETUP.md](./SUPABASE_SETUP.md)
   - Copy `.env.example` to `.env.local`
   - Add your Supabase credentials

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
summit-id/
├── app/
│   ├── auth/
│   │   └── login/          # Login/Sign up page
│   ├── dashboard/          # Protected dashboard
│   ├── layout.tsx
│   ├── page.tsx            # Landing page
│   └── globals.css
├── components/
│   └── LogoutButton.tsx    # Logout component
├── lib/
│   └── supabase/
│       ├── client.ts       # Client-side Supabase
│       └── server.ts       # Server-side Supabase
├── middleware.ts           # Auth middleware
└── package.json
```

## Environment Variables

Create a `.env.local` file with:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## How It Works

### User Flow:
1. **Sign Up/Login** → User authentication via Supabase Auth
2. **Dashboard** → View stats (total runs, distance, time)
3. **Add Activity** → Create new running session with:
   - Title (e.g., "Morning Run")
   - Distance (in km)
   - Duration (in minutes)
   - Pace (auto-calculated)
4. **View History** → See all past activities
5. **Stats Update** → Real-time calculation from database

### Data Storage:
- **User data** → Stored in `auth.users` (Supabase Auth)
- **Activities** → Stored in `activities` table with:
  - Title, distance, duration, pace
  - Linked to user via `user_id`
  - Protected by Row Level Security (RLS)

### Stats Calculation:
- **Total Runs** → Count of all activities
- **Total Distance** → Sum of all distances
- **Total Time** → Sum of all durations
- **Pace** → Calculated as `duration / distance` (min/km)

## Database Setup

Before using the app, you need to create the `activities` table in Supabase:

1. Follow the guide in [DATABASE_SETUP.md](./DATABASE_SETUP.md)
2. Run the SQL script in Supabase SQL Editor
3. Verify table creation in Table Editor

## Features Implemented

✅ Landing page with hero section
✅ User authentication (Sign Up / Sign In / Sign Out)
✅ Protected dashboard route
✅ Add running activities
✅ Real-time stats calculation
✅ Activity history with details
✅ Auto-calculate pace
✅ Row Level Security (users can only see their own data)
✅ Session management with middleware
✅ Server and client-side Supabase integration

## Customization

- Colors can be customized in `tailwind.config.ts`
- Content can be modified in `app/page.tsx`
- Global styles in `app/globals.css`

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
