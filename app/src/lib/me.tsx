"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { useToast } from "@astryxdesign/core/Toast";
import { api, sessionReady } from "./api";
import type { ActiveMe, Me } from "./types";

type Ctx = {
  /** undefined while loading, null for guests */
  me: Me | null | undefined;
  user: ActiveMe | null;
  refresh: () => Promise<void>;
  error: string | null;
  /** Runs the action for members; shows the join prompt to guests. */
  asMember: (what: string, fn: () => void) => void;
  joinPrompt: string | null;
  closePrompt: () => void;
  toast: (text: string) => void;
  /** Shows what went wrong. */
  oops: (e: unknown) => void;
};
const C = createContext<Ctx>(null!);
export const useMe = () => useContext(C);

export function MeProvider({ children }: { children: ReactNode }) {
  const [me, setMe] = useState<Me | null | undefined>();
  const [error, setError] = useState<string | null>(null);
  const [joinPrompt, setPrompt] = useState<string | null>(null);
  const show = useRef(useToast());

  const refresh = useCallback(async () => {
    try {
      const { signedIn } = await sessionReady();
      setMe(signedIn ? await api<Me | null>("me") : null);
      setError(null);
    } catch (e) { setError((e as Error).message); }
  }, []);
  useEffect(() => { refresh(); }, [refresh]);

  // Keep the bell fresh without a live connection.
  useEffect(() => {
    const f = () => { if (document.visibilityState === "visible") refresh(); };
    document.addEventListener("visibilitychange", f);
    const t = setInterval(f, 60000);
    return () => { document.removeEventListener("visibilitychange", f); clearInterval(t); };
  }, [refresh]);

  const toast = useCallback((t: string) => { show.current({ body: t, uniqueID: t, collisionBehavior: "overwrite" }); }, []);
  const oops = useCallback((e: unknown) => { const t = (e as Error).message; show.current({ body: t, type: "error", uniqueID: t, collisionBehavior: "overwrite", isAutoHide: true, autoHideDuration: 7000 }); }, []);
  const user = me?.status === "active" ? me : null;
  const asMember = (what: string, fn: () => void) => (user ? fn() : setPrompt(what));
  return <C.Provider value={{ me, user, refresh, error, asMember, joinPrompt, closePrompt: () => setPrompt(null), toast, oops }}>{children}</C.Provider>;
}

/** Loads data and re-loads it when a dependency changes. Late answers for old inputs are ignored. */
export function useLoad<T>(fn: () => Promise<T>, deps: unknown[]) {
  const [data, setData] = useState<T | undefined>();
  const [error, setError] = useState<string | null>(null);
  const turn = useRef(0);
  const reload = useCallback(async () => {
    const t = ++turn.current;
    try { const d = await fn(); if (t === turn.current) { setData(d); setError(null); } }
    catch (e) { if (t === turn.current) setError((e as Error).message); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  useEffect(() => { reload(); return () => { turn.current++; }; }, [reload]);
  return { data, error, reload, setData };
}

/** A tab or filter kept in the address, so Back, refresh and shared links work. */
export function useParam(key: string, fallback: string) {
  const q = useSearchParams();
  const set = useCallback((v: string) => {
    const u = new URL(location.href);
    if (v === fallback) u.searchParams.delete(key); else u.searchParams.set(key, v);
    history.replaceState(null, "", u);
  }, [key, fallback]);
  return [q.get(key) ?? fallback, set] as const;
}
