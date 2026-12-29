# Pawsitivity

Web app for pet parents and street-animal friends in Indore. Next.js (static export), Supabase, Cloudflare.

- Run it on this computer: two terminals, `npm run backend` and `npm run dev`, then open http://localhost:3000
- Checks: `npm test` (database rules and photo function), `npm run types`
- Going live: see [SETUP.md](SETUP.md)

| Folder | What is in it |
|---|---|
| `src/app` | One folder per page |
| `src/components` | Shared parts: navigation, post card, forms, drawings |
| `src/theme` | Colours, shapes and sizes. Edit `pawsitivity.ts`, then run `npm run theme` |
| `src/lib` | API client, signed-in member, shared text |
| `supabase/migrations` | Tables, and the only functions the browser may call |
| `supabase/functions/photos` | Uploads to Cloudflare R2 and the daily clean-up |
| `local` | Test backend with made-up data. Never goes live |

The browser cannot read any table. Every read and write goes through a function in `0002_api.sql`, which checks who is asking. To add a feature, add a function there and list it in the grant block at the end of the file.


## Design

Built with [Astryx](https://astryx.atmeta.com), Meta's open source components, plus Tailwind. Four design skills for Claude Code are in `../.claude/skills`.

- Muted green with pink. Street friends are always pink, pets are yellow or green.
- Only name tags are pill-shaped. Buttons and boxes have smaller corners.
- Photos fill the full width on phones.
- The lane drawing is `src/components/Lane.tsx`. After changing it, run `node local/og.mjs` to redraw the link preview picture.
