import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { handle } from "../supabase/functions/photos/handler.ts";
const log = []; const jpg = new Uint8Array([0xff, 0xd8, 0xff, 1]);
const deps = { cronSecret: "s3cret", origin: "https://x", userId: async (t) => (t === "good" ? "u1" : null),
  rpc: async (n, a) => { log.push([n, a]); return { purged: 1, paths: ["a", "b"] }; },
  put: async (p) => { log.push(["put", p]); return true; }, remove: async () => ["a"] };
const go = (h, body, d = deps) => handle(new Request("http://f", { method: "POST", headers: h, body }), d);
test("upload needs a member and a real photo", async () => {
  assert.equal((await go({}, jpg)).status, 401);
  assert.equal((await go({ authorization: "Bearer good" }, "<svg/>")).status, 400);
  assert.equal((await go({ authorization: "Bearer good" }, new Uint8Array(2097153))).status, 413);
  const r = await go({ authorization: "Bearer good" }, jpg);
  assert.match((await r.json()).path, /^u1\/[0-9a-f-]{36}\.jpg$/);
});
test("clean-up needs the secret and clears only files that were really deleted", async () => {
  for (const s of ["", "wrong!"]) assert.equal((await go({ "x-cron-secret": s })).status, 403);
  assert.equal((await go({ "x-cron-secret": "" }, null, { ...deps, cronSecret: "" })).status, 403);
  assert.deepEqual(await (await go({ "x-cron-secret": "s3cret" })).json(), { accounts: 1, photos: 1 });
  assert.deepEqual(log.at(-1), ["svc_cleaned", { p_paths: ["a"] }]);
});
test("Vercel and Cloudflare send the same security headers", () => {
  const read = (f) => readFileSync(new URL(`../${f}`, import.meta.url), "utf8");
  const cloudflare = read("public/_headers").split(/\r?\n/).filter((l) => l.startsWith("  ")).map((l) => l.trim());
  const vercel = JSON.parse(read("vercel.json")).headers[0].headers.map((h) => `${h.key}: ${h.value}`);
  assert.ok(vercel.length); assert.deepEqual(vercel, cloudflare);
});
