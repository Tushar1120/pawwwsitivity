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
| `supabase/setup.sql` | The migrations in one file, for the Supabase SQL Editor. Made by `npm run db:setup-file` |
| `supabase/functions/photos` | Uploads to Cloudflare R2 and the daily clean-up |
| `local` | Test backend with made-up data. Never goes live |

The browser cannot read any table. Every read and write goes through a function in `0002_api.sql`, which checks who is asking. To add a feature, add a function there and list it in the grant block at the end of the file. Every `update` and `delete` needs a `where`: Supabase refuses the others.


## Design

Built with [Astryx](https://astryx.atmeta.com), Meta's open source components, plus Tailwind. Four design skills for Claude Code are in `../.claude/skills`.

The direction is called "Four Doors". The three options it was picked from are in Figma: https://www.figma.com/design/9EwB2DbuzOCZcscVGf2R9K

- Colours: cream `#fff2e4` and blush `#f7c8c0` are the base, berry `#a52843` is for buttons and links, marigold `#f6b95a` marks pets, plum ink `#42182a` is for text. They live in `src/theme/pawsitivity.ts` and `src/app/globals.css`; keep both the same.
- Fonts: Laila for headings, names and name tags (only 600 and 700 are loaded; its f, g and y hang low, so keep headline line height at 1 or more), Figtree for text.
- Text sizes: nine named sizes in `globals.css` (`text-small`, `text-item`, `text-page` and so on). Use those, not new pixel values.
- Animals always sit behind an arched door (`PetPic`, `.arch`). People are circles. Only name tags are pills: marigold for pets, cream for street friends.
- The doors on the landing page are `src/components/Lane.tsx`, with photos in `public/lane`. After changing a photo there, or `public/icon.svg`, run `node local/og.mjs` to redraw the link preview picture and the app icons.
- The photos in `public/lane` and `local/photos` are free to use (CC0, from iNaturalist). Swap in your own by keeping the file names.
