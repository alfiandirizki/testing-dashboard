# Dashboard Topup - Setup Guide

## Overview
This project is built with:
- **Next.js 16.2.6** - Modern React framework
- **Supabase** - Backend-as-a-Service for authentication and database
- **shadcn/ui** - High-quality, reusable React components
- **Tailwind CSS** - Utility-first CSS framework
- **TypeScript** - Type-safe JavaScript

## Project Structure

```
dashboard-topup/
├── app/                   # Next.js app directory
│   ├── page.tsx          # Home page
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles with CSS variables
├── components/
│   └── ui/               # shadcn UI components
│       └── button.tsx    # Example button component
├── lib/
│   ├── supabase/
│   │   ├── client.ts     # Supabase client (browser)
│   │   └── server.ts     # Supabase client (server-side)
│   └── utils.ts          # Utility functions (cn for merging classes)
├── .env                  # Environment variables (with defaults)
├── .env.local            # Local environment overrides (not committed)
└── tailwind.config.ts    # Tailwind configuration
```

## Getting Started

### 1. Install Dependencies
All dependencies are already installed. To reinstall:
```bash
npm install
```

### 2. Configure Supabase
1. Go to [supabase.com](https://supabase.com) and create a new project
2. Get your credentials from the project settings:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `Anon Public Key` → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Create `.env.local` in the project root:
```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

### 3. Run the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

### Using Supabase Client (Browser)
```typescript
import { createClient } from '@/lib/supabase/client';

const client = createClient();
const { data, error } = await client.from('table_name').select();
```

### Using Supabase Client (Server-Side)
```typescript
import { createClient } from '@/lib/supabase/server';

const client = await createClient();
const { data, error } = await client.from('table_name').select();
```

### Adding shadcn UI Components
Add new components from shadcn UI by copying them to `components/ui/`. Already included:
- **Button** - Basic button component with variants

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Key Features

✅ Supabase integration (client & server-side)  
✅ shadcn UI component library ready to use  
✅ Tailwind CSS with CSS variables for theming  
✅ TypeScript for type safety  
✅ Clean, minimal default configuration  

## Authentication Flow

The app includes complete JWT authentication with Supabase:

### Protected Routes
- `/dashboard` - Requires authentication (redirects to login if not authenticated)
- `/login` - Login and signup page
- `/` - Public home page (shows "Go to Dashboard" if authenticated)

### How It Works
1. **Middleware** (`middleware.ts`) - Protects `/dashboard` routes
2. **Login Page** (`app/login/page.tsx`) - Email/password authentication
3. **Dashboard** (`app/dashboard/page.tsx`) - Protected page showing user info
4. **Supabase JWT** - Automatic token management via cookies

### Authentication Features
✓ Sign Up with email and password  
✓ Sign In with email and password  
✓ Automatic JWT token management  
✓ Protected routes with middleware  
✓ Sign Out functionality  
✓ Toast notifications for all auth events  

## Toast Notifications

The app uses **react-hot-toast** for user feedback:
```typescript
import toast from "react-hot-toast";

toast.success("Signed in successfully!");
toast.error("An error occurred");
```

## Next Steps

1. **Verify Supabase Credentials** - Check `.env` has valid Supabase URL and key
2. **Start Dev Server** - `npm run dev` and test at http://localhost:3000
3. **Create a Supabase Account** - Sign up at https://supabase.com
4. **Set Up Email Confirmations** - Configure in Supabase Auth settings
5. **Build Your Dashboard** - Add database tables and features!

## Project Structure

```
dashboard-topup/
├── app/
│   ├── page.tsx              # Home page
│   ├── login/page.tsx        # Login/signup page
│   ├── dashboard/page.tsx    # Protected dashboard
│   ├── layout.tsx            # Root layout with Providers
│   └── globals.css           # Global styles
├── components/
│   ├── ui/
│   │   ├── button.tsx        # Button component
│   │   └── input.tsx         # Input component
│   └── providers.tsx         # Toaster provider
├── lib/
│   ├── supabase/
│   │   ├── client.ts         # Browser Supabase client
│   │   └── server.ts         # Server Supabase client
│   └── utils.ts              # Utility functions (cn)
├── middleware.ts             # Route protection
└── tailwind.config.ts        # Tailwind configuration
```

## Questions?
Feel free to ask for clarification or help with any part of the setup!
