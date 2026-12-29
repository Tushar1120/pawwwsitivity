import { createClient } from "npm:@supabase/supabase-js@2";
import { AwsClient } from "npm:aws4fetch@1";
import { handle } from "./handler.ts";

const env = (k: string) => Deno.env.get(k) ?? "";
const db = createClient(env("SUPABASE_URL"), env("SUPABASE_SERVICE_ROLE_KEY"), { auth: { persistSession: false } });
const r2 = env("R2_ACCESS_KEY_ID")
  ? new AwsClient({ accessKeyId: env("R2_ACCESS_KEY_ID"), secretAccessKey: env("R2_SECRET_ACCESS_KEY"), service: "s3", region: "auto" })
  : null;
const url = (p: string) => `https://${env("R2_ACCOUNT_ID")}.r2.cloudflarestorage.com/${env("R2_BUCKET")}/${p}`;

Deno.serve((req: Request) =>
  handle(req, {
    cronSecret: env("CRON_SECRET"),
    origin: env("SITE_URL") || "*",
    userId: async (jwt) => (jwt ? ((await db.auth.getUser(jwt)).data.user?.id ?? null) : null),
    rpc: async (name, args) => {
      const { data, error } = await db.rpc(name, args);
      if (error) throw error;
      return data;
    },
    put: r2 && (async (p, body, type) => (await r2.fetch(url(p), { method: "PUT", body, headers: { "content-type": type, "cache-control": "public, max-age=31536000, immutable" } })).ok),
    // Files may be in either place if you start on Supabase Storage and move to R2 later.
    remove: async (paths) => {
      const { error } = await db.storage.from("photos").remove(paths);
      if (error) return [];
      if (!r2) return paths;
      const done: string[] = [];
      for (const p of paths) {
        const r = await r2.fetch(url(p), { method: "DELETE" });
        if (r.ok || r.status === 404) done.push(p);
      }
      return done;
    },
  }));
