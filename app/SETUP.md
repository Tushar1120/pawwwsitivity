# Going live

Do the steps in order. Never share the service_role key, client secret or passwords in chat, and never put them in `.env.local`.

## 1. Supabase (database and sign-in)

1. Create a project at supabase.com. Region: **Mumbai (ap-south-1)**. Plan: Free.
2. Open **SQL Editor**. Paste and run these files one at a time, in this order:
   `supabase/migrations/0001_tables.sql`, `0002_api.sql`, `0003_storage.sql`.
3. From the project's API settings, copy the **Project URL** and the **publishable (anon) key**.

## 2. Google sign-in

1. In Google Cloud Console, create a project and set up the OAuth consent screen. Type: External. Scopes: email and profile only.
2. Create an **OAuth client ID** of type Web application.
   Authorised redirect URI: `https://YOUR-PROJECT.supabase.co/auth/v1/callback`
3. In Supabase, open Authentication, Providers, Google. Turn it on and paste the client ID and secret.
4. In the same place, turn the **Email** provider off.
5. In Authentication, URL Configuration, set the Site URL to your website address. Add these redirect URLs:
   `http://localhost:3000/join/` and `https://YOUR-SITE/join/`
6. Publish the consent screen (move it out of "Testing"), or only test users can sign in.

## 3. Connect the app

Copy `.env.example` to `.env.local` and fill in the URL, the publishable key and a contact email.
Restart `npm run dev`. The "Test mode" label should be gone.

## 4. Let yourself in as admin

In the Supabase SQL Editor, use your own Gmail address:

    select app.first_admin_invite('you@gmail.com');

It returns a code. Open the site, enter the code, and sign in with that same Google account.
Your profile now has an **Admin** button, where you make codes for everyone else.

## 5. Put it online (Cloudflare Pages)

1. Run `npm run build`. The website is in the `out` folder.
2. In Cloudflare, open Workers & Pages, create a Pages project with **direct upload**, and drop in the `out` folder.
3. Add the new address to the Supabase and Google settings from step 2.
4. When you buy the domain, connect it under Custom domains and add that address to the same settings.

## 6. Daily clean-up (needed before real users join)

Deleted accounts and photos are removed for good by the `photos` function.

1. Deploy it: `npx supabase login`, `npx supabase link`, then `npx supabase functions deploy photos`.
2. In Supabase, open Edge Functions, Secrets. Add `CRON_SECRET` (a long random text) and `SITE_URL` (your website address).
3. In Supabase, open Integrations, Cron. Create a daily job that calls the `photos` function with POST and the header
   `x-cron-secret: <the same text>`.

## 7. Move photos to Cloudflare R2 (when Supabase nears 1 GB of files)

1. Create an R2 bucket, connect a public address to it, and create an API token limited to that bucket.
2. Add function secrets: `R2_ACCOUNT_ID`, `R2_BUCKET`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`.
3. Copy the existing files to the bucket with the same paths.
4. Set `NEXT_PUBLIC_PHOTO_BASE` to the bucket's public address, then build and upload again.

## Before inviting strangers

- Have a lawyer read the Privacy and Terms pages. They are a plain draft, not legal advice.
- Set `NEXT_PUBLIC_SITE_URL` to the live address, so shared links show the picture on WhatsApp and Instagram.
- Set `NEXT_PUBLIC_CONTACT_EMAIL`. Someone must read that inbox and the Admin page every day.
- The free Supabase plan has no backups and pauses after a week without use.
- Check the name: `pawsitivity.in` belongs to someone else who is using the same name.
