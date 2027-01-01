"use client";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const URL_ = process.env.NEXT_PUBLIC_SUPABASE_URL;
const KEY = process.env.NEXT_PUBLIC_SUPABASE_KEY;
const PHOTO_BASE = process.env.NEXT_PUBLIC_PHOTO_BASE?.replace(/\/$/, "");
const LOCAL = "http://127.0.0.1:54400";
export const isLocal = !(URL_ && KEY);

let sb: SupabaseClient | null = null;
function supa() {
  return (sb ??= createClient(URL_!, KEY!, { auth: { flowType: "pkce" } }));
}

const store = {
  get: (k: string) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k: string, v: string | null) => { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch {} },
};
export { store };

const FALLBACK = "Something went wrong. Check your internet and try again.";
const NOT_READY = "This site is not ready yet: its database still has to be set up.";

/** Calls one database function. Messages we wrote ourselves (code P0001) are shown as they are. */
export async function api<T = unknown>(name: string, args: Record<string, unknown> = {}): Promise<T> {
  if (!isLocal) {
    const { data, error } = await supa().rpc(name, args);
    // PGRST202: the function does not exist, so supabase/setup.sql has not been run on this project.
    if (error) throw new Error(error.code === "P0001" ? error.message : error.code === "PGRST202" ? NOT_READY : FALLBACK);
    return data as T;
  }
  let r: Response;
  try {
    r = await fetch(`${LOCAL}/rpc/${name}`, { method: "POST", headers: localHead(), body: JSON.stringify(args) });
  } catch { throw new Error("Local backend is not running. Start it with: npm run backend"); }
  const data = await r.json();
  if (!r.ok) { console.error(name, data); throw new Error(data?.code === "P0001" ? data.message : FALLBACK); }
  return data as T;
}
const localHead = (): Record<string, string> => { const t = store.get("local-user"); return t ? { authorization: `Bearer ${t}` } : {}; };

export async function signIn(localEmail?: string) {
  if (isLocal) {
    const r = await fetch(`${LOCAL}/login`, { method: "POST", body: JSON.stringify({ email: localEmail }) });
    const d = await r.json();
    if (!r.ok) throw new Error(d.message);
    store.set("local-user", d.id);
    location.assign("/join/");
    return;
  }
  const { error } = await supa().auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: `${location.origin}/join/`, queryParams: { prompt: "select_account" } },
  });
  if (error) throw new Error("Google sign-in did not start. Please try again.");
}

export async function signOut() {
  if (isLocal) store.set("local-user", null);
  else await supa().auth.signOut({ scope: "local" });
  location.assign("/");
}

/** Waits for a sign-in that is still finishing (Google sends people back with a code in the address). */
export async function sessionReady(): Promise<{ signedIn: boolean; name: string }> {
  if (isLocal) return { signedIn: !!store.get("local-user"), name: "" };
  const { data } = await supa().auth.getSession();
  return { signedIn: !!data.session, name: (data.session?.user.user_metadata?.full_name as string) ?? "" };
}

export function photoUrl(path?: string | null) {
  if (!path) return null;
  if (isLocal) return `${LOCAL}/photos/${path}`;
  return PHOTO_BASE ? `${PHOTO_BASE}/${path}` : `${URL_}/storage/v1/object/public/photos/${path}`;
}

/** Redraws the photo smaller. Redrawing also drops hidden data such as GPS position. */
async function shrink(file: File): Promise<Blob> {
  let bmp: ImageBitmap;
  try { bmp = await createImageBitmap(file, { imageOrientation: "from-image" }); }
  catch { throw new Error("This photo could not be opened. Try a JPG or PNG."); }
  const k = Math.min(1, 1280 / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(bmp.width * k)); c.height = Math.max(1, Math.round(bmp.height * k));
  const g = c.getContext("2d")!;
  g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height);
  g.drawImage(bmp, 0, 0, c.width, c.height); bmp.close();
  const blob = await new Promise<Blob | null>((ok) => c.toBlob(ok, "image/jpeg", 0.8));
  if (!blob) throw new Error("This photo could not be prepared. Try another one.");
  return blob;
}

export async function uploadPhoto(file: File): Promise<string> {
  const blob = await shrink(file);
  if (isLocal) {
    const r = await fetch(`${LOCAL}/upload`, { method: "POST", headers: localHead(), body: blob });
    const d = await r.json();
    if (!r.ok) throw new Error(d.message);
    return d.path;
  }
  if (PHOTO_BASE) {
    const { data, error } = await supa().functions.invoke("photos", { body: blob, headers: { "content-type": "image/jpeg" } });
    if (error || !data?.path) throw new Error("The photo did not upload. Please try again.");
    return data.path;
  }
  const { data } = await supa().auth.getSession();
  if (!data.session) throw new Error("Please sign in first.");
  const path = `${data.session.user.id}/${crypto.randomUUID()}.jpg`;
  const { error } = await supa().storage.from("photos").upload(path, blob, { contentType: "image/jpeg", cacheControl: "31536000" });
  if (error) throw new Error("The photo did not upload. Please try again.");
  return path;
}
