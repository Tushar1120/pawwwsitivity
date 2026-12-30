"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { Bell, House, MapPin, Plus, Search, UserRound, WifiOff } from "lucide-react";
import { Button } from "@astryxdesign/core/Button";
import { api, isLocal, signOut } from "@/lib/api";
import { useMe } from "@/lib/me";
import { APP, day } from "@/lib/words";
import { Logo, RolePic } from "./art";
import { Loading, Problem } from "./ui";

const Sheet = dynamic(() => import("./form").then((m) => m.Sheet), { ssr: false });
const Tour = dynamic(() => import("./Tour").then((m) => m.Tour), { ssr: false });

const NAV = [["/", "Home", House], ["/nearby/", "Nearby", MapPin], ["/create/", "Post", Plus], ["/activity/", "Activity", Bell], ["/you/", "You", UserRound]] as const;
const WIDE = ["/nearby/", "/search/", "/you/", "/u/", "/pet/", "/post/"];
const slash = (p: string) => (p.endsWith("/") ? p : p + "/");

export function Shell({ children }: { children: ReactNode }) {
  const { me, user, error, refresh, joinPrompt, closePrompt } = useMe();
  const path = slash(usePathname());
  const router = useRouter();
  const open = ["/join/", "/privacy/", "/terms/"].includes(path);
  const top = NAV.some(([h]) => h === path) || open;
  const joining = path === "/join/";
  useEffect(() => { if (me?.status === "new" && !open) router.replace("/join/"); }, [me, open, router]);

  let body = children;
  if (error && me === undefined) body = <Problem text={error} retry={refresh} />;
  else if (me?.status === "suspended" && !open) body = <Gate title="This account is paused" text="An admin paused this account after a report. Write to us if you think this is a mistake." />;
  else if (me?.status === "deleting" && !open) body = (
    <Gate title="This account will be deleted" text={`Everything is hidden now and will be removed for good on ${day(me.until)}.`}>
      <Button variant="primary" label="Keep my account" clickAction={async () => { await api("delete_me", { p_undo: true }); await refresh(); }} />
    </Gate>);

  const landing = path === "/" && me === null;
  const width = path === "/" ? "max-w-[1360px]" : WIDE.includes(path) ? "max-w-[1080px]" : "max-w-[704px]";
  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-xl focus:bg-card focus:p-3">Skip to content</a>
      <header className={`z-20 pt-[env(safe-area-inset-top)] ${top ? "" : "hidden md:block"} ${landing ? "bg-blush" : "bg-paper md:sticky md:top-0"}`}>
        <div className="mx-auto flex h-16 max-w-[1360px] items-center gap-2 px-4 sm:px-8 md:h-20 md:gap-3">
          <Link href="/" translate="no" className="mr-auto flex items-center gap-2 rounded-xl font-head text-[21px] font-bold tracking-[-.02em] md:text-[24px]"><Logo className="size-8 md:size-9" />{APP}</Link>
          {isLocal && <TestMark />}
          {!joining && <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            {NAV.filter(([, l]) => l !== "Post").map(([h, l, I]) => <NavItem key={h} href={h} label={l} Icon={I} on={path === h} badge={h === "/activity/" ? user?.unread : 0} wide />)}
          </nav>}
          {user && <Link href="/search/" aria-label="Search" aria-current={path === "/search/" ? "page" : undefined} className="icon-btn -mr-2 md:mr-0 md:bg-petal md:hover:bg-blush"><Search size={22} aria-hidden /></Link>}
          {user && <Link href="/create/" data-tour="Post" aria-current={path === "/create/" ? "page" : undefined} className="hidden min-h-11 items-center gap-2 rounded-[14px] bg-berry px-4 font-semibold text-white transition-colors hover:bg-berry-dark md:flex"><Plus size={20} strokeWidth={2.5} aria-hidden />Post<span className="hidden lg:inline -ml-1">a photo</span></Link>}
          {me === null && !joining && <Button href="/join/" variant="primary" label="Join" />}
        </div>
      </header>
      <Offline />
      <main id="main" tabIndex={-1} className={`w-full flex-1 outline-none ${landing ? "" : `mx-auto px-4 pt-1 sm:px-8 md:pt-6 ${width}`} ${landing ? "" : joining ? "pb-10" : "pb-28 md:pb-20"}`}>{body}</main>
      {(landing || me !== null) && !joining && <footer className={`border-line text-soft ${landing ? "pb-20 md:pb-0" : "hidden border-t md:block"}`}><div className="mx-auto flex max-w-[1360px] flex-wrap items-center gap-x-6 gap-y-1 px-4 py-5 text-[15px] sm:px-8"><span className="mr-auto">Every animal on your lane</span><Link href="/privacy/" className="py-2 hover:underline">Privacy</Link><Link href="/terms/" className="py-2 hover:underline">Terms</Link></div></footer>}
      {!joining && <nav aria-label="Main" className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-5 border-t border-line bg-card pb-[env(safe-area-inset-bottom)] md:hidden">
        {NAV.map(([h, l, I]) => <NavItem key={h} href={h} label={l} Icon={I} on={path === h} badge={h === "/activity/" ? user?.unread : 0} />)}
      </nav>}
      {joinPrompt && <Sheet title={`Join to ${joinPrompt}`} onClose={closePrompt}>
        <p className="mb-5">You are looking around as a guest. Joining takes about a minute with your invite code and Google account.</p>
        <Button href="/join/" onClick={closePrompt} variant="primary" width="100%" label={`Join ${APP}`} /></Sheet>}
      {user && !user.tour_done && path === "/" && <Tour />}
    </div>
  );
}

const TestMark = () => <span className="chip w-fit bg-marigold text-ink max-[359px]:hidden">Test mode</span>;

function NavItem({ href, label, Icon, on, badge, wide }: { href: string; label: string; Icon: typeof House; on: boolean; badge?: number; wide?: boolean }) {
  const post = label === "Post";
  const n = !!badge && <span className="absolute -top-1.5 -right-2.5 min-w-5 rounded-full bg-rose ring-2 ring-paper px-1 text-center text-[12px] leading-5 font-semibold text-white">{badge > 9 ? "9+" : badge}<span className="sr-only"> new</span></span>;
  if (wide) return (
    <Link href={href} data-tour={label} aria-current={on ? "page" : undefined} className={`flex min-h-11 items-center gap-2 rounded-[14px] px-3 font-semibold transition-colors lg:px-4 ${on ? "bg-ink text-paper" : "text-ink hover:bg-ink/8"}`}>
      <Icon size={20} strokeWidth={2.2} aria-hidden className="hidden lg:block" />{label}{!!badge && <span className="min-w-5 rounded-full bg-rose px-1.5 text-center text-[12px] leading-5 font-bold text-white">{badge > 9 ? "9+" : badge}<span className="sr-only"> new</span></span>}
    </Link>);
  return (
    <Link href={href} data-tour={label} aria-current={on ? "page" : undefined} className={`flex min-h-16 flex-col items-center justify-center gap-0.5 text-[13px] focus-visible:-outline-offset-4 ${on ? "font-bold text-berry" : "font-medium text-soft"}`}>
      {post ? <span className="grid h-8 w-12 place-items-center rounded-xl bg-berry text-white transition-transform active:scale-95"><Icon size={22} strokeWidth={2.6} aria-hidden /></span>
        : <span className="relative grid h-8 place-items-center"><Icon size={24} strokeWidth={on ? 2.6 : 2} aria-hidden />{n}</span>}{label}
    </Link>
  );
}

function Offline() {
  const [off, setOff] = useState(false);
  useEffect(() => {
    const f = () => setOff(!navigator.onLine); f();
    addEventListener("online", f); addEventListener("offline", f);
    return () => { removeEventListener("online", f); removeEventListener("offline", f); };
  }, []);
  return <div role="status">{off && <p className="flex items-center justify-center gap-2 bg-ink px-4 py-2 text-[15px] text-white"><WifiOff size={18} aria-hidden />You are offline. New photos will load when you are back.</p>}</div>;
}

function Gate({ title, text, children }: { title: string; text: string; children?: ReactNode }) {
  return <div className="mx-auto mt-10 max-w-sm text-center"><h1 className="h-page">{title}</h1><p className="my-4 text-soft">{text}</p><div className="flex flex-wrap justify-center gap-2">{children}<Button label="Sign out" onClick={signOut} /></div></div>;
}

/** Pages that only make sense for members. */
export function Members({ what, children }: { what: string; children: ReactNode }) {
  const { me, user, error } = useMe();
  if (me === undefined) return error ? null : <Loading />;
  if (user) return children;
  return <div className="mx-auto mt-4 max-w-sm text-center"><span className="arch mx-auto mb-6 aspect-[4/5] w-52 bg-petal"><RolePic role="friend" className="size-full" /></span><h1 className="h-page">Join to {what}</h1><p className="mt-2 mb-5 text-soft">Guests can look at the home feed. This part is for members.</p><Button href="/join/" variant="primary" width="100%" label={`Join ${APP}`} /></div>;
}
