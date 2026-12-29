// Local stand-in for Supabase, so the app runs without any account.
// Listens on this computer only. Sign-in here is fake on purpose.
import http from "node:http";
import { randomUUID } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync, existsSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { openDb, rpc, addUser } from "./db.mjs";
import { seed } from "./seed.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", ".local");
if (process.argv.includes("--reset")) rmSync(root, { recursive: true, force: true });
mkdirSync(join(root, "photos"), { recursive: true });
const { db, fresh } = await openDb(join(root, "db"));
if (fresh) await seed(db, join(root, "photos"));

const UUID = /^[0-9a-f-]{36}$/;
const body = (req, max) => new Promise((ok, no) => {
  const parts = []; let n = 0;
  req.on("data", (c) => { n += c.length; if (n > max) { no(new Error("File is too large.")); req.destroy(); } else parts.push(c); });
  req.on("end", () => ok(Buffer.concat(parts))); req.on("error", no);
});

http.createServer(async (req, res) => {
  const origin = req.headers.origin ?? "";
  if (/^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin)) res.setHeader("access-control-allow-origin", origin);
  res.setHeader("access-control-allow-headers", "authorization, content-type");
  const send = (code, data) => { res.writeHead(code, { "content-type": "application/json" }); res.end(JSON.stringify(data ?? null)); };
  if (req.method === "OPTIONS") { res.writeHead(204); return res.end(); }
  try {
    const url = new URL(req.url, "http://x");
    const token = (req.headers.authorization ?? "").replace("Bearer ", "");
    const uid = UUID.test(token) ? token : null;
    if (req.method === "GET" && url.pathname.startsWith("/photos/")) {
      const p = url.pathname.slice(8);
      if (!/^[\w-]+\/[\w-]+\.(jpg|webp)$/.test(p) || !existsSync(join(root, "photos", p))) return send(404, null);
      const f = readFileSync(join(root, "photos", p));
      res.writeHead(200, { "content-type": f[0] === 60 ? "image/svg+xml" : p.endsWith("webp") ? "image/webp" : "image/jpeg" });
      return res.end(f);
    }
    if (req.method !== "POST") return send(404, null);
    if (url.pathname === "/login") {
      const { email } = JSON.parse(await body(req, 1000));
      if (!/^[^@\s]+@[^@\s]+$/.test(email ?? "")) return send(400, { message: "Enter an email." });
      return send(200, { id: await addUser(db, email) });
    }
    if (url.pathname === "/upload") {
      if (!uid) return send(401, { message: "Please sign in first." });
      const b = await body(req, 2097152);
      const ext = b[0] === 0xff && b[1] === 0xd8 ? "jpg" : b.toString("latin1", 8, 12) === "WEBP" ? "webp" : null;
      if (!ext) return send(400, { message: "Only JPEG or WebP photos." });
      const path = `${uid}/${randomUUID()}.${ext}`;
      mkdirSync(join(root, "photos", uid), { recursive: true });
      writeFileSync(join(root, "photos", path), b);
      return send(200, { path });
    }
    if (url.pathname.startsWith("/rpc/")) {
      return send(200, await rpc(db, uid, url.pathname.slice(5), JSON.parse((await body(req, 100000)).toString() || "{}")));
    }
    send(404, null);
  } catch (e) { send(400, { message: e.message, code: e.code }); }
}).listen(54400, "127.0.0.1", () => console.log("Local backend on http://127.0.0.1:54400"));
