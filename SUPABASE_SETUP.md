# Supabase Setup Instructions

Follow these steps to get your Supabase API keys:

## Step 1: Create a Supabase Account
1. Go to https://supabase.com
2. Click "Start your project" or "Sign in"
3. Sign up with GitHub, Google, or email

## Step 2: Create a New Project
1. Once logged in, click "New Project"
2. Fill in the project details:
   - **Name**: Your project name (e.g., "coaching-platform")
   - **Database Password**: Create a strong password (save this securely!)
   - **Region**: Choose the region closest to your users
   - **Pricing Plan**: Select "Free" to start
3. Click "Create new project"
4. Wait 1-2 minutes for the project to be set up

## Step 3: Get Your API Keys
1. Once your project is ready, you'll be in the project dashboard
2. Click on the **Settings** icon (gear icon) in the left sidebar
3. Click on **API** in the settings menu
4. You'll see several important values:

### What You Need:
- **Project URL** (under "Project URL")
  - This is your `NEXT_PUBLIC_SUPABASE_URL`
  - Example: `https://xxxxxxxxxxxxx.supabase.co`

- **anon public** key (under "Project API keys")
  - This is your `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - Click the "eye" icon to reveal it
  - This key is safe to use in client-side code

### Optional (for server-side operations):
- **service_role** key (under "Project API keys")
  - ⚠️ **Keep this secret!** Never expose this in client-side code
  - Only use this for server-side operations

## Step 4: Enable Email Authentication
1. In the left sidebar, click **Authentication**
2. Click **Providers**
3. Make sure **Email** is enabled (it should be by default)
4. Optionally configure:
   - Email templates
   - Redirect URLs (add your localhost and production URLs)
   - Email confirmation settings

## Step 5: Set Up Your Database Schema (Optional)
1. Click **Table Editor** in the left sidebar
2. You can create tables for your coaching platform later
3. For now, the `auth.users` table is automatically created for authentication

## Step 6: Add Environment Variables to Your Project
1. In your project root directory, create a file named `.env.local`
2. Add the following content (replace with your actual values):

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

3. Save the file
4. **Important**: The `.env.local` file is already in `.gitignore`, so it won't be committed to git

## Step 7: Test Your Setup
1. Start your development server: `npm run dev`
2. Navigate to `http://localhost:3000/login`
3. Try signing up with a test email
4. Check your email for the confirmation link (if email confirmation is enabled)
5. After confirming, you should be able to sign in and access `/dashboard`

## Troubleshooting
- **"Missing Supabase environment variables"**: Make sure your `.env.local` file exists and has the correct variable names
- **"Invalid API key"**: Double-check that you copied the `anon public` key correctly
- **Email not sending**: Check your Supabase project's email settings and make sure email confirmation is configured correctly
