# Supabase Setup Guide

## Step 1: Create a Supabase Account

1. Go to [supabase.com](https://supabase.com)
2. Click "Start your project for free"
3. Sign up with your email or GitHub account
4. Create a new organization and project

## Step 2: Get Your Credentials

Once your project is created:

1. Go to **Project Settings** (gear icon on the left sidebar)
2. Click **API** tab
3. You'll see:
   - **Project URL** → Copy this (format: `https://your-project-id.supabase.co`)
   - **Anon public key** → Copy this (starts with `eyJ...`)

## Step 3: Add to Environment Variables

1. Open `.env.local` in your project root
2. Paste the values:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
   ```
3. Save the file

## Step 4: (Optional) Enable Email Authentication

1. In Supabase, go to **Authentication** → **Providers**
2. Find "Email" and click to enable it
3. Configure email settings if needed

## Step 5: Test the App

1. Run `npm run dev`
2. Go to http://localhost:3000/login
3. Try signing up with an email
4. After signing up, you should be able to sign in and access the dashboard

## Troubleshooting

### "Invalid supabaseUrl" error
- Make sure the URL is correct format: `https://your-project-id.supabase.co`
- Do NOT include `/rest/v1` or any path suffix
- The URL must start with `https://`

### "Invalid anon key" error
- Make sure you copied the **Anon public key**, not the service role key
- The key should start with `eyJ`

### Can't receive confirmation emails
- Check Supabase Email settings in **Authentication** → **Email Templates**
- Make sure SMTP is configured for your project
- For development, you can disable email confirmation in **Authentication** → **Providers**

## Next Steps

Once Supabase is configured:
1. Create database tables for your app
2. Set up RLS (Row Level Security) policies
3. Add more authentication providers if needed
4. Implement your dashboard features

## Support

- Supabase Docs: https://supabase.com/docs
- Supabase Community: https://discord.supabase.io
