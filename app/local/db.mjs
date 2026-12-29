// A real PostgreSQL running inside Node (PGlite) with the same migrations that go to Supabase.
// Only for development and tests. Nothing in here ships to the website.
import { PGlite } from "@electric-sql/pglite";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const sql = (f) => readFileSync(fileURLToPath(new URL(`../supabase/migrations/${f}`, import.meta.url)), "utf8");

// The few pieces Supabase normally provides.
const BOOT = `
create role anon; create role authenticated; create role service_role;
create schema auth;
create table auth.users (id uuid primary key default gen_random_uuid(), email text unique, email_confirmed_at timestamptz default now());
create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.uid', true), '')::uuid $$;
grant usage on schema auth, public to anon, authenticated, service_role;
grant execute on function auth.uid() to anon, authenticated, service_role;
`;

export async function openDb(dir) {
  const db = await PGlite.create(dir ? { dataDir: dir } : {});
  const ready = await db.query("select to_regclass('app.profiles') is not null as ok");
  const fresh = !ready.rows[0].ok;
  if (fresh) {
    await db.exec(BOOT);
    await db.exec(sql("0001_tables.sql"));
    await db.exec(sql("0002_api.sql"));
  }
  return { db, fresh };
}

/** Same behaviour as supabase.rpc(): runs as the web role, never as the database owner. */
export async function rpc(db, uid, name, args = {}, role = uid ? "authenticated" : "anon") {
  if (!/^[a-z_]+$/.test(name) || !Object.keys(args).every((k) => /^[a-z_]+$/.test(k))) throw new Error("bad name");
  const keys = Object.keys(args).filter((k) => args[k] !== undefined);
  const call = `select public.${name}(${keys.map((k, i) => `${k} => $${i + 1}`).join(", ")}) as r`;
  return db.transaction(async (tx) => {
    await tx.query("select set_config('request.uid', $1, true)", [uid ?? ""]);
    await tx.exec(`set local role ${role}`);
    return (await tx.query(call, keys.map((k) => args[k]))).rows[0].r;
  });
}

export async function addUser(db, email) {
  const r = await db.query(
    "insert into auth.users (email) values (lower($1)) on conflict (email) do update set email = excluded.email returning id", [email]);
  return r.rows[0].id;
}
