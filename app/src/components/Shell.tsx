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
import { Logo, RoleArt } from "./art";
import { Loading, Problem } from "./ui";

const Sheet = dynamic(() => import("./form").then((m) => m.Sheet), { ssr: false });
const Tour = dynamic(() => import("./Tour").then((m) => m.Tour), { ssr: false });

const NAV = [["/", "Home", House], ["/nearby/", "Nearby", MapPin], ["/create/", "Post", Plus], ["/activity/", "Activity", Bell], ["/you/", "You", UserRound]] as const;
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

  return (
    <div className="mx-auto flex min-h-dvh max-w-[1180px]">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-xl focus:bg-white focus:p-3">Skip to content</a>
      <nav aria-label="Main" className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col gap-1 border-r border-line p-5 md:flex">
        <Link href="/" translate="no" className="mb-7 flex items-center gap-2.5 rounded-xl font-head text-[23px] font-bold"><Logo className="size-9" />{APP}</Link>
        {NAV.map(([h, l, I]) => <NavItem key={h} href={h} label={l} Icon={I} on={path === h} badge={h === "/activity/" ? user?.unread : 0} wide />)}
        {user && <NavItem href="/search/" label="Search" Icon={Search} on={path === "/search/"} wide />}
        {me === null && !joining && <Button href="/join/" variant="primary" label={`Join ${APP}`} className="mt-5" />}
        <div className="mt-auto grid gap-3">{isLocal && <TestMark />}<p className="note flex gap-4"><Link href="/privacy/" className="hover:underline">Privacy</Link><Link href="/terms/" className="hover:underline">Terms</Link></p></div>
      </nav>
      <div className="flex min-w-0 flex-1 flex-col">
        {top && <header className="flex min-h-15 items-center gap-2 px-4 pt-[env(safe-area-inset-top)] md:hidden">
          <Link href="/" translate="no" className="mr-auto flex items-center gap-2 rounded-xl font-head text-[21px] font-bold"><Logo className="size-8" />{APP}</Link>
          {isLocal && <TestMark />}
          {user && <Link href="/search/" aria-label="Search" className="icon-btn -mr-2.5"><Search aria-hidden /></Link>}
          {me === null && !joining && <Button href="/join/" variant="primary" size="sm" label="Join" />}
        </header>}
        <Offline />
        <main id="main" tabIndex={-1} className={`mx-auto w-full flex-1 px-4 outline-none md:pt-7 md:pb-14 ${path === "/" ? "max-w-[920px]" : "max-w-[640px]"} ${joining ? "pb-10" : "pb-28"}`}>{body}</main>
      </div>
      {!joining && <nav aria-label="Main" className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-5 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] md:hidden">
        {NAV.map(([h, l, I]) => <NavItem key={h} href={h} label={l} Icon={I} on={path === h} badge={h === "/activity/" ? user?.unread : 0} />)}
      </nav>}
      {joinPrompt && <Sheet title={`Join to ${joinPrompt}`} onClose={closePrompt}>
        <p className="mb-5">You are looking around as a guest. Joining takes about a minute with your invite code and Google account.</p>
        <Button href="/join/" onClick={closePrompt} variant="primary" width="100%" label={`Join ${APP}`} /></Sheet>}
      {user && !user.tour_done && path === "/" && <Tour />}
    </div>
  );
}

const TestMark = () => <span className="chip w-fit bg-brass text-ink">Test mode</span>;

function NavItem({ href, label, Icon, on, badge, wide }: { href: string; label: string; Icon: typeof House; on: boolean; badge?: number; wide?: boolean }) {
  const post = label === "Post";
  const n = !!badge && <span className="absolute -top-1.5 -right-2.5 min-w-5 rounded-full bg-rose px-1 text-center text-[12px] leading-5 font-semibold text-white">{badge > 9 ? "9+" : badge}<span className="sr-only"> new</span></span>;
  if (wide) return (
    <Link href={href} data-tour={label} aria-current={on ? "page" : undefined} className={`flex min-h-12 items-center gap-3.5 rounded-xl px-3.5 text-[17px] transition-colors ${on ? "bg-mint font-semibold text-leaf" : "text-ink hover:bg-mint/60"}`}>
      <span className="relative"><Icon size={23} strokeWidth={on ? 2.5 : 2} aria-hidden />{n}</span>{label}
    </Link>);
  return (
    <Link href={href} data-tour={label} aria-current={on ? "page" : undefined} className={`flex min-h-16 flex-col items-center justify-center gap-0.5 text-[13px] focus-visible:-outline-offset-4 ${on ? "font-semibold text-leaf" : "text-soft"}`}>
      {post ? <span className="grid h-8 w-12 place-items-center rounded-xl bg-leaf text-white transition-transform active:scale-95"><Icon size={22} strokeWidth={2.6} aria-hidden /></span>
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
  return <div className="mx-auto mt-6 max-w-sm text-center"><RoleArt role="friend" className="mb-5 w-full rounded-2xl" /><h1 className="h-page">Join to {what}</h1><p className="mt-2 mb-5 text-soft">Guests can look at the home feed. This part is for members.</p><Button href="/join/" variant="primary" width="100%" label={`Join ${APP}`} /></div>;
}
