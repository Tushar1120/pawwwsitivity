# Pawsitivity: handover

Written 29 December 2026.

## What it is

A community web app for pet parents and people who care for street animals, in **Indore only**, in English.
Built by Tushar and Rudresh (co-builder, also in Indore).

Four kinds of members:

| Role in code | Who |
|---|---|
| `parent` | Has a pet at home |
| `friend` | No pet, cares for street animals |
| `care` | Walks, grooms or looks after pets |
| `business` | Runs a vet clinic or pet shop |

## Where it stands

- The full MVP works on this computer with a local test backend and made-up data.
- It is **not live**. The Supabase project exists, but its database is empty until `app/supabase/setup.sql` is run. Google sign-in and hosting are not set up yet. Next steps: `app/SETUP.md`.
- The code is on GitHub: `Tushar1120/pawwwsitivity`. The new design ("Four Doors") is on the branch `claude/four-doors-redesign`. Its rules are in `app/README.md`, under Design.

## Folders in `D:\WEB\pawsitivity`

| Path | What is in it |
|---|---|
| `app` | The app. All code is here |
| `app/src/app` | One folder per page |
| `app/src/lib` | `api.ts` (all backend calls, sign-in, photo upload), `me.tsx` (signed-in member), `types.ts` |
| `app/supabase/migrations` | Database: `0001_tables.sql`, `0002_api.sql`, `0003_storage.sql` |
| `app/supabase/functions/photos` | Uploads to Cloudflare R2, and the daily clean-up |
| `app/local` | Local test backend and made-up data. Never goes live |
| `app/tests` | Automatic tests |
| `app/SETUP.md` | Step-by-step guide to going live |
| `paw`, `pawsitivity-product-documentation` | Founders' product documents |

## Run it

Two terminals, both in `D:\WEB\pawsitivity\app`:

    npm run backend
    npm run dev

Open http://localhost:3000. **Both must be running.** Without the backend, the feed shows an error and sign-in fails.

- New member: invite code `DEMO`, then any made-up email
- Existing member: `meera@local.test`
- Admin: `admin@local.test`

Other commands:

| Command | What it does |
|---|---|
| `npm test` | 22 tests of database rules, setup file and photo upload |
| `npm run db:setup-file` | Rebuilds `supabase/setup.sql` after a migration changes |
| `npm run types` | Type check |
| `npm run backend:reset` | Wipes local data and starts fresh. Stop the backend first |
| `npm run build` | Makes the live website in `app/out`. Needs the Supabase values |

## Tech stack

- Next.js 16.5.3 (static export), React 19, TypeScript
- Supabase: Postgres, Google sign-in, photo storage. Region Mumbai, Free plan
- Cloudflare Pages for hosting
- Photos start in Supabase Storage. They can move to Cloudflare R2 by setting `NEXT_PUBLIC_PHOTO_BASE`

With no Supabase values in `app/.env.local`, the app uses the local test backend by itself.

## How the backend works

- Tables are in a private schema, `app`. The browser cannot read or write any table.
- Every read and write goes through a function in `0002_api.sql`, which checks who is asking.
- To add a feature: add a function there, then list it in the grant block at the end of that file.
- Errors with code `P0001` are our own messages and are shown to the user as written. All others show a general message.

## What works

- **Joining:** invite code, sign-in, role, name, area, 18+ check, short tour
- **Animals:** profiles for pets and street animals, private care notes (food, vaccines, health) that only the owner sees
- **Posts:** up to 4 photos, at least one tagged animal, likes, comments, sharing, removing a tag
- **Feed:** everyone, my area, following. Guests get one page
- **Nearby:** animals, people, vets and shops, feeding spots, and rough counts within about 1 km
- **Listings:** vets, shops and caretakers. An admin approves each one. Members can ask for a call back
- **Feeding spots:** added by members, approved by an admin, marked as filled
- **Activity:** likes, comments, follows, tags, requests and approvals
- **Search:** animals, people, listings
- **Safety:** report, block, three reports hide a post, admins can suspend
- **Account:** hide from Nearby, delete saved location, delete account with 14 days to undo
- **Admin:** numbers, invite codes, approvals, reports, invite-only switch

## Decisions already made

- Indore only, English only
- No payments, maps or chat in the MVP
- Call-back requests instead of appointments
- Everything posted is public. There are no private accounts
- First 50 members are free for life. No pricing is decided
- Gender is not collected
- Growth plan: Instagram and Facebook, starting in Indore

## Still open

1. **Location:** it is rounded to about 100 m before saving. Rudresh wanted the exact location. Confirm with both before changing it.
2. **Name:** `pawsitivity.in` belongs to someone else using the same name. Settle this before buying a domain.
3. **Privacy and Terms:** plain drafts. A lawyer should read them before launch.
4. **Contact email:** not set (`NEXT_PUBLIC_CONTACT_EMAIL`).
5. **Revenue:** undecided.

## Next steps

1. Look at the new design and merge `claude/four-doors-redesign` into `main`.
2. Run `setup.sql` and turn on Google sign-in (SETUP.md, steps 1 to 3).
3. Put the Project URL and publishable key in `app/.env.local` on your own computer. Never share or paste the `service_role` key or the Google client secret.
4. Test real sign-in, real uploads and the admin account.
5. Put it online on Vercel for testing or Cloudflare Pages for launch, then test on a real phone.
6. Turn on the daily clean-up (SETUP.md, step 8) before real users join.

## Tested and not tested

- **Tested on the local backend:** joining, posting with 2 photos, comments, likes, deleting, reporting, call-back requests, settings, admin numbers and invites. The production build passes.
- **Last test run (1 January 2027):** all 22 passed. `setup.sql` and the database tests also passed on the real Supabase database, API and storage software running on a test computer.
- **Not tested:** the database on the live project, real Google sign-in, uploads to the live project or R2, the daily clean-up on Supabase, Vercel and Cloudflare hosting, a real phone.

## Good to know

- Supabase Free pauses after a week without use and has no backups.
- Windows: `npm run build` also runs `local/fix-export.mjs`, which corrects file names that Next.js writes wrongly on Windows. Keep it.
- Windows: the build fails with `EBUSY` if a terminal is open inside `app/out`.
- This PC has 8 GB of RAM and the dev server has crashed once. Restarting it fixed it.
- `npm audit` shows no known problems in the code that goes live. Four are in a developer-only tool.

## Working with Tushar

- Keep replies short, but include every important point.
- Reply in Hinglish (Roman script) when Tushar writes in Hindi or Hinglish, and in simple English when Tushar writes in English.
- Decide small things yourself. Ask only when really blocked.
