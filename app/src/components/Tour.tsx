"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@astryxdesign/core/Button";
import { api } from "@/lib/api";
import { useMe } from "@/lib/me";

const STEPS = [
  ["Home", "This is the feed", "Photos of pets and street friends. Tap a name tag on a photo to open that animal's profile."],
  ["Nearby", "See who is around you", "Animals, people, vets and feeding spots in your area."],
  ["Post", "Share a moment", "Every photo carries a name tag. Met a new dog on your lane? Make a tag for them right there."],
  ["You", "Finish your profile here", "Add your pets or the street animals you know. You can do it now or later."],
] as const;

export function Tour() {
  const { refresh, oops } = useMe();
  const router = useRouter();
  const [i, setI] = useState(0);
  const [box, setBox] = useState<DOMRect | null>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const [key, title, text] = STEPS[i];
  useLayoutEffect(() => {
    const f = () => { const e = [...document.querySelectorAll(`[data-tour="${key}"]`)].find((x) => x.getBoundingClientRect().width > 0); setBox(e?.getBoundingClientRect() ?? null); };
    f(); addEventListener("resize", f); return () => removeEventListener("resize", f);
  }, [key]);
  useEffect(() => { btn.current?.focus({ preventScroll: true }); }, [i, box]);
  // Keep the keyboard inside the tour while it is open.
  const trap = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") return void done();
    if (e.key !== "Tab") return;
    const b = [...e.currentTarget.querySelectorAll<HTMLElement>("button")]; const k = b.indexOf(document.activeElement as HTMLElement);
    e.preventDefault(); b[(k + (e.shiftKey ? b.length - 1 : 1)) % b.length]?.focus();
  };
  const done = async (go?: string) => { try { await api("save_profile", { p: { tour_done: true } }); await refresh(); } catch (e) { oops(e); } finally { if (go) router.push(go); } };
  if (!box) return null;
  const side = innerWidth >= 768 /* the menu is on top */;
  const lastStep = i === STEPS.length - 1;
  return (
    <div className="fixed inset-0 z-40" role="dialog" aria-modal="true" aria-labelledby="tour-t" onKeyDown={trap}>
      <div className="absolute rounded-2xl shadow-[0_0_0_9999px_var(--color-overlay)] transition-transform duration-300 ease-out motion-reduce:transition-none" style={{ left: 0, top: 0, transform: `translate(${box.left - 2}px, ${box.top - 2}px)`, width: box.width + 4, height: box.height + 4 }} />
      <div key={i} className="absolute w-[min(21rem,calc(100vw-2rem))] animate-rise rounded-2xl bg-card p-5" style={side ? { left: Math.max(16, Math.min(box.left, innerWidth - 352)), top: box.bottom + 14 } : { right: "1rem", left: "1rem", margin: "auto", bottom: innerHeight - box.top + 14 }}>
        <div className="mb-3 flex gap-1.5" role="img" aria-label={`Step ${i + 1} of ${STEPS.length}`}>{STEPS.map((x, k) => <i key={x[0]} className={`h-1.5 flex-1 rounded-full ${k <= i ? "bg-berry" : "bg-line"}`} />)}</div>
        <h2 id="tour-t" className="text-item">{title}</h2><p className="mt-1 mb-5">{text}</p>
        <div className="flex justify-between gap-2"><Button variant="ghost" label={lastStep ? "Later" : "Skip"} onClick={() => done()} />
          <Button ref={btn} variant="primary" label={lastStep ? "Open my profile" : "Next"} onClick={() => (lastStep ? done("/you/") : setI(i + 1))} /></div>
      </div>
    </div>
  );
}
