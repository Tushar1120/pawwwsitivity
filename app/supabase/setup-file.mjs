// Joins the migrations, in order, into setup.sql: one file to paste into the Supabase SQL Editor.
// Run after changing a migration: npm run db:setup-file
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const dir = new URL("./migrations/", import.meta.url);
export const setupPath = fileURLToPath(new URL("./setup.sql", import.meta.url));

export function setupSql() {
  const parts = readdirSync(dir).filter((f) => f.endsWith(".sql")).sort().map((f) =>
    `-- ===== ${f} =====\n${readFileSync(new URL(f, dir), "utf8").replace(/\r\n/g, "\n").trimEnd()}\n`);
  return `-- Pawsitivity: full database setup for a NEW Supabase project. Made by "npm run db:setup-file"; do not edit.
-- Paste all of it into the SQL Editor and press Run, once. If anything fails, nothing is kept.
begin;

do $$ begin
  if to_regclass('app.profiles') is not null then
    raise exception 'The database is already set up. Nothing was changed.';
  end if;
end $$;

${parts.join("\n")}
commit;

-- Tell the API about the new functions now.
notify pgrst, 'reload schema';

select 'Setup finished' as result,
  (select count(*) from app.areas) as areas,
  (select count(*) from storage.buckets where id = 'photos') as photo_buckets;
`;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  writeFileSync(setupPath, setupSql());
  console.log("Wrote supabase/setup.sql");
}
