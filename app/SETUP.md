# Going live

Do the steps in order. Never share the secret or service_role key, the Google client secret or the database password in chat, and never put them in `.env.local`.

The Supabase project exists already. Checked on 1 January 2027: it is reachable, its database is still empty, and Google sign-in is off. Steps 1 to 5 get the real app running on your computer. Steps 6 and 7 put it online.

## 1. Set up the database (once)

1. Open `supabase/setup.sql`, select everything and copy it.
2. Open the [SQL Editor](https://supabase.com/dashboard/project/jqzpwlbvqnnnfqrlfaqj/sql/new), paste, and press **Run**.
3. Supabase shows a "Potential issues detected" box, because the file creates tables and contains deletes. That is expected. Choose **Run without RLS** (or **Run query**): the file already turns Row Level Security on for every table.
4. The result must say `Setup finished`, `30` areas and `1` photo bucket.

If it shows an error, nothing was saved. Fix the cause and run it again. If it says "already set up", you are done with this step.

`setup.sql` is the files in `supabase/migrations` joined together. Do not edit it. After changing a migration, run `npm run db:setup-file`. Once the live database is set up, put changes in a new file (`0004_...sql`) and run only that file in the SQL Editor.

## 2. Google sign-in

1. In [Google Cloud](https://console.cloud.google.com/auth/overview), create a project and press **Get started**. App name: Pawsitivity. Audience: **External**. Add your email where it asks.
2. Under [Data Access](https://console.cloud.google.com/auth/scopes), have only `openid`, `userinfo.email` and `userinfo.profile`. Nothing else, or Google asks for a long review.
3. Under [Clients](https://console.cloud.google.com/auth/clients), create a client of type **Web application**.
   - Authorised JavaScript origins: `http://localhost:3000` (add your website address later)
   - Authorised redirect URI, exactly: `https://jqzpwlbvqnnnfqrlfaqj.supabase.co/auth/v1/callback`
4. Copy the **Client ID** and **Client secret**. In Supabase, open [Sign In / Providers](https://supabase.com/dashboard/project/jqzpwlbvqnnnfqrlfaqj/auth/providers), then **Google**. Turn it on, paste both, and save.
5. On the same page, turn the **Email** provider off. The app uses only Google.
6. Under [Audience](https://console.cloud.google.com/auth/audience), add your own Gmail as a test user. Before others join, press **Publish app**, or only test users can sign in.

Google's sign-in page will name `jqzpwlbvqnnnfqrlfaqj.supabase.co`. That is normal without a paid custom domain.

## 3. Addresses people may return to after sign-in

Open [URL Configuration](https://supabase.com/dashboard/project/jqzpwlbvqnnnfqrlfaqj/auth/url-configuration).

- Site URL: `http://localhost:3000` for now. Change it to the website address in step 6 or 7.
- Redirect URLs: add `http://localhost:3000/join/`. Keep the slash at the end.

## 4. Connect the app on your computer

1. Copy `.env.example` to `.env.local` and fill in the first two lines:
   - `NEXT_PUBLIC_SUPABASE_URL=https://jqzpwlbvqnnnfqrlfaqj.supabase.co`
   - `NEXT_PUBLIC_SUPABASE_KEY=` the **publishable** key from [API Keys](https://supabase.com/dashboard/project/jqzpwlbvqnnnfqrlfaqj/settings/api-keys)
2. Restart `npm run dev`. The "Test mode" label is gone: the app now uses the **live** project. `npm run backend` is not needed.

Git ignores `.env.local`, so it never reaches GitHub and every computer needs its own copy.

**Back to the local test backend:** rename `.env.local` to `.env.local.off`, then restart `npm run backend` and `npm run dev`.

## 5. Let yourself in as admin, then check photos

1. In the [SQL Editor](https://supabase.com/dashboard/project/jqzpwlbvqnnnfqrlfaqj/sql/new), run this once with your own Gmail address:

       select app.first_admin_invite('you@gmail.com');

2. It returns a code that works only for that Google account. Open http://localhost:3000, enter the code and sign in.
3. Your profile now has an **Admin** button, where you make codes for everyone else.
4. Check photos: add a pet with a photo and see that it shows. The file must appear in the [photos bucket](https://supabase.com/dashboard/project/jqzpwlbvqnnnfqrlfaqj/storage/files/buckets/photos). The bucket must be public, with a 2 MB limit. Step 1 set this up.

Lost the code? Run `select code from app.invites where makes_admin;`

## 6. Put it online for testing: Vercel

Vercel's free Hobby plan is for personal, non-commercial use. It is fine for testing. Use Cloudflare (step 7) for the real launch, or pay for Vercel Pro.

1. In [Vercel](https://vercel.com/new), import the GitHub repository `Tushar1120/pawwwsitivity`.
2. Root Directory: `app`. Framework Preset: **Next.js**. Build command: `npm run build` (already set by `vercel.json`).
   Leave **Output Directory** on its default. Vercel finds the `out` folder itself; typing `out` there makes the build fail.
3. Environment Variables: add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_KEY` (same values as `.env.local`), `NEXT_PUBLIC_SITE_URL` (the Vercel address) and `NEXT_PUBLIC_CONTACT_EMAIL`. They are read while building, so **redeploy** after any change.
4. Vercel puts the `main` branch online. Merge the branch you want to test first, or choose it under Settings, Environments, Production.
5. Add the new address everywhere:
   - Supabase [URL Configuration](https://supabase.com/dashboard/project/jqzpwlbvqnnnfqrlfaqj/auth/url-configuration): Site URL `https://YOUR-APP.vercel.app`, and redirect URL `https://YOUR-APP.vercel.app/join/`
   - Google client: authorised JavaScript origin `https://YOUR-APP.vercel.app`. The redirect URI stays the same.
6. If visitors are asked to log in to Vercel, change Settings, Deployment Protection.

The security headers are in `vercel.json`. They must match `public/_headers`, which Cloudflare uses. `npm test` checks this.

## 7. Put it online for real: Cloudflare Pages

1. Fill in `NEXT_PUBLIC_SITE_URL` in `.env.local`, then run `npm run build`. The website is in the `out` folder.
2. In Cloudflare, open Workers & Pages, create a Pages project with **direct upload**, and drop in the `out` folder.
3. Add the new address as in step 6.5: `https://YOUR-SITE.pages.dev` and `https://YOUR-SITE.pages.dev/join/`.
4. When you buy the domain, connect it under Custom domains and add that address to the same places.

## 8. Daily clean-up (needed before real users join)

Deleted accounts and photos are removed for good by the `photos` function.

1. Deploy it: `npx supabase login`, `npx supabase link --project-ref jqzpwlbvqnnnfqrlfaqj`, then `npx supabase functions deploy photos`.
2. In [Edge Function secrets](https://supabase.com/dashboard/project/jqzpwlbvqnnnfqrlfaqj/functions/secrets), add `CRON_SECRET` (a long random text) and `SITE_URL` (your website address).
3. In [Integrations](https://supabase.com/dashboard/project/jqzpwlbvqnnnfqrlfaqj/integrations), open **Cron**. Create a daily job that calls the `photos` function with POST and the header
   `x-cron-secret: <the same text>`.

## 9. Move photos to Cloudflare R2 (when Supabase nears 1 GB of files)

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
