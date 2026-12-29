// Photo uploads to Cloudflare R2, and the daily clean-up. Plain function so it can be tested without Deno.
export type Deps = {
  userId: (jwt: string) => Promise<string | null>;
  rpc: (name: string, args?: Record<string, unknown>) => Promise<unknown>;
  put: ((path: string, body: Uint8Array, type: string) => Promise<boolean>) | null;
  remove: (paths: string[]) => Promise<string[]>;
  cronSecret: string;
  origin: string;
};
const MAX = 2 * 1024 * 1024;

function same(a: string, b: string) {
  if (!b || a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

export async function handle(req: Request, d: Deps): Promise<Response> {
  const headers = {
    "access-control-allow-origin": d.origin,
    "access-control-allow-headers": "authorization, apikey, content-type, x-client-info",
    "content-type": "application/json",
  };
  const send = (status: number, data: unknown) => new Response(JSON.stringify(data), { status, headers });
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers });
  if (req.method !== "POST") return send(405, { message: "POST only" });

  const secret = req.headers.get("x-cron-secret");
  if (secret !== null) {
    if (!same(secret, d.cronSecret)) return send(403, { message: "No" });
    const r = (await d.rpc("svc_cleanup")) as { purged: number; paths: string[] };
    const gone = r.paths.length ? await d.remove(r.paths) : [];
    if (gone.length) await d.rpc("svc_cleaned", { p_paths: gone });
    return send(200, { accounts: r.purged, photos: gone.length });
  }

  const user = await d.userId((req.headers.get("authorization") ?? "").replace(/^Bearer /, ""));
  if (!user) return send(401, { message: "Please sign in first." });
  if (!d.put) return send(500, { message: "Photo storage is not set up." });
  if (Number(req.headers.get("content-length") ?? 0) > MAX) return send(413, { message: "Photo is too large." });
  const b = new Uint8Array(await req.arrayBuffer());
  if (b.length > MAX) return send(413, { message: "Photo is too large." });
  const jpg = b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff;
  const webp = String.fromCharCode(...b.slice(0, 4)) === "RIFF" && String.fromCharCode(...b.slice(8, 12)) === "WEBP";
  if (!jpg && !webp) return send(400, { message: "Only JPEG or WebP photos." });
  const path = `${user}/${crypto.randomUUID()}.${jpg ? "jpg" : "webp"}`;
  if (!(await d.put(path, b, jpg ? "image/jpeg" : "image/webp"))) return send(502, { message: "Upload failed. Try again." });
  return send(200, { path });
}
