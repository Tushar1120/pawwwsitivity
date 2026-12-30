"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { Button } from "@astryxdesign/core/Button";
import { api } from "@/lib/api";
import { useMediaQuery } from "@astryxdesign/core/hooks";
import { useLoad, useMe, useParam } from "@/lib/me";
import type { ActiveMe, Near, Post, Role } from "@/lib/types";
import { count, day, ROLES, SPECIES } from "@/lib/words";
import { RolePic } from "./art";
import { Doors, useLane, WhoOpened } from "./Lane";
import { PostCard } from "./PostCard";
import { Empty, Loading, PetPic, PetStrip, Problem } from "./ui";

export function Home() {
  const { me, user, error } = useMe();
  if (me === undefined) return error ? null : <Loading as="feed" />;
  return user ? <MemberHome user={user} /> : <GuestHome />;
}

/* ---------- Members ---------- */

function MemberHome({ user }: { user: ActiveMe }) {
  const { data: near } = useLoad(() => api<Near>("nearby", { p_area: user.area_id }), [user.area_id]);
  const others = near ? [...near.street, ...near.pets].filter((p) => !p.mine) : [];
  return (
    <div className="grid gap-x-14 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="min-w-0 max-lg:mx-auto max-lg:w-full max-lg:max-w-[820px]">
        <h1 className="sr-only">Home feed</h1>
        <div className="lg:hidden"><Nudge user={user} /></div>
        <div className="mb-6 min-h-[120px] sm:mb-9 sm:min-h-[146px]"><PetStrip label={`Animals in ${user.area}`} add={{ href: "/pet/edit/?kind=street", label: "Add one" }} pets={[...user.pets, ...others].slice(0, 20)} /></div>
        <Feed />
      </div>
      <aside aria-label="Your animals and area" className="hidden lg:block"><div className="sticky top-26 grid gap-6">
        <Nudge user={user} />
        {near && <section className="rounded-3xl bg-blush p-6"><h2 className="h-sec">{near.area}</h2>
          <p className="mt-1.5 mb-4">{summary(near) || "Nobody here yet. You could be the first to add a street friend."}</p>
          {!!others.length && <div className="mb-5 flex flex-wrap gap-2">{others.slice(0, 4).map((p) => <Link key={p.id} href={`/pet/?id=${p.id}`} aria-label={p.name} title={p.name} className="rounded-xl transition-transform hover:-translate-y-0.5"><PetPic pet={p} className="h-[70px] w-14" /></Link>)}</div>}
          <Button href="/nearby/" label="Open Nearby" className="bg-card" /></section>}
        <section className="px-1"><h2 className="h-sec mb-2">Your animals</h2>
          {user.pets.map((p) => { const d = p.care?.next_vaccine_on as string | undefined; return <Link key={p.id} href={`/pet/?id=${p.id}`} className="row"><PetPic pet={p} className="h-[60px] w-12" /><span className="min-w-0"><b className="block truncate font-semibold">{p.name}</b><span className="note block truncate">{d ? `Vaccine on ${day(d)}` : p.breed || SPECIES[p.species].one}</span></span></Link>; })}
          <Link href="/pet/edit/?kind=pet" className="link mt-1 inline-block py-2">Add a pet</Link></section>
      </div></aside>
    </div>
  );
}
export function listed(a: string[]) { return a.length < 2 ? a.join("") : `${a.slice(0, -1).join(", ")} and ${a.at(-1)}`; }
export function counted(c: Near["around"]) { return Object.entries(c ?? {}).map(([k, v]) => { const s = SPECIES[k as keyof typeof SPECIES]; return v === null ? `a few ${s.many}` : count(v!, s.one.toLowerCase(), s.many); }); }
export function summary(n: Near) { return listed([...counted(n.counts), ...(n.street_count ? [count(n.street_count, "street friend")] : [])]); }

/** One helpful prompt at a time, never a wall of forms. */
function Nudge({ user }: { user: ActiveMe }) {
  const [hidden, setHidden] = useState<string[]>([]);
  const soon = user.pets.find((p) => { const d = p.care?.next_vaccine_on as string | undefined; return d && Date.parse(d) < Date.now() + 14 * 864e5; });
  const bare = user.pets.find((p) => !p.care?.food_type);
  const lister = user.role === "care" || user.role === "business";
  const all = [
    soon && { k: "vac" + soon.id, t: `${soon.name}'s vaccine is on ${day(soon.care!.next_vaccine_on as string)}`, s: "Book your vet, then update the date.", h: `/pet/edit/?id=${soon.id}`, b: "Update" },
    lister && !user.listings.length && { k: "list", t: "Add your listing", s: "Free. An admin checks it first.", h: "/place/edit/", b: "Add" },
    user.role === "parent" && !user.pets.length && { k: "pet", t: "Add your first pet", s: "Name and type are enough.", h: "/pet/edit/?kind=pet", b: "Add" },
    bare && { k: "care" + bare.id, t: `What does ${bare.name} eat?`, s: "Care notes that only you can see.", h: `/pet/edit/?id=${bare.id}`, b: "Add" },
    !user.has_location && { k: "loc", t: "Who lives within 1 km?", s: "Your location is never shown.", h: "/nearby/", b: "See" },
  ].filter((x) => !!x);
  const n = all.find((x) => !hidden.includes(x.k));
  if (!n || !user.tour_done) return null;
  return (
    <aside aria-label="Reminder" className="relative mb-5 flex flex-wrap items-center gap-x-4 gap-y-3 rounded-3xl bg-marigold p-5 pr-14 lg:mb-0 lg:p-6 lg:pr-14">
      <div className="min-w-[13rem] flex-1"><h2 className="text-[21px] lg:text-[24px]">{n.t}</h2><p className="mt-1 leading-snug">{n.s}</p></div>
      <Link href={n.h} aria-label={`${n.b}: ${n.t}`} className="grid min-h-11 place-items-center rounded-[14px] bg-ink px-5 font-semibold text-paper transition-opacity hover:opacity-90">{n.b}</Link>
      <button aria-label="Not now" onClick={() => setHidden([...hidden, n.k])} className="icon-btn absolute top-2.5 right-2.5 hover:bg-ink/10 active:bg-ink/15"><X size={20} aria-hidden /></button></aside>
  );
}

/* ---------- Guests ---------- */

const wrap = "mx-auto max-w-[1360px] px-4 sm:px-8";
function GuestHome() {
  const lane = useLane();
  return (
    <>
      <section className="bg-blush"><div className={`${wrap} grid gap-x-14 gap-y-8 pt-3 md:pt-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:items-end`}>
        <div className="lg:pb-[clamp(2rem,6vh,5rem)]">
          <h1 className="text-[clamp(2.9rem,12.6vw,5.4rem)] leading-[.95] font-extrabold tracking-[-.035em] lg:text-[clamp(3.9rem,5.9vw,5.4rem)]">Who lives four doors down from you?</h1>
          <p className="mt-4 mb-5 max-w-[29rem] text-[18px] leading-snug md:mt-6 md:mb-7 md:text-[20px]">Meet the pets and street animals of your part of Indore, and the people who love them.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 max-sm:*:w-full"><Button href="/join/" variant="primary" size="lg" label="Join with an invite code" /><span className="text-[15px] max-sm:text-center">First 50 members are free for life.</span></div>
        </div>
        <Doors {...lane} className="h-[clamp(13rem,56vw,25rem)] max-lg:-mx-1 lg:h-[clamp(24rem,64vh,35rem)]" />
      </div></section>
      <WhoOpened met={lane.met} />
      <section className={`${wrap} pt-16 md:pt-26`}><h2 className="mb-6 text-[clamp(2.1rem,4.4vw,3.3rem)] md:mb-10">There is a place here for you</h2>
        <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-4 lg:gap-5">{(Object.keys(ROLES) as Role[]).map((r, i) => <li key={r} className={`flex min-h-32 overflow-hidden rounded-3xl lg:min-h-0 lg:flex-col ${[1, 3].includes(i) ? "bg-blush" : "bg-petal"} ${i === 2 ? "md:max-lg:bg-blush" : i === 3 ? "md:max-lg:bg-petal" : ""}`}>
          <div className="flex-1 self-center p-5 lg:min-h-36 lg:self-start lg:p-6"><h3 className="text-[23px] lg:text-[27px]">{ROLES[r].title}</h3><p className="mt-1.5 leading-snug">{ROLES[r].line}</p></div>
          <RolePic role={r} className="w-32 shrink-0 self-stretch rounded-tl-full sm:w-44 lg:h-72 lg:w-full lg:rounded-none" /></li>)}</ul></section>
      <section className={`${wrap} pt-16 pb-16 md:pt-26 md:pb-24`}><h2 className="mb-6 text-[clamp(2.1rem,4.4vw,3.3rem)] md:mb-10">Fresh from Indore</h2><Feed /></section>
      <section className="bg-berry text-white"><div className={`${wrap} flex flex-wrap items-center justify-between gap-x-10 gap-y-6 py-14 md:py-20`}><div><h2 className="text-[clamp(2.1rem,4.4vw,3.3rem)]">See everyone near you</h2><p className="mt-3 max-w-xl text-[18px]">Members see every photo, who lives in their area, vets, and feeding spots.</p></div>
        <Link href="/join/" className="grid min-h-14 place-items-center rounded-[14px] bg-card px-7 text-[17px] font-semibold text-ink transition-colors hover:bg-petal max-sm:w-full">Join with an invite code</Link></div></section>
    </>
  );
}

/* ---------- Feed ---------- */

const SCOPES = [["all", "Everyone"], ["area", "My area"], ["following", "Following"]] as const;
function Feed() {
  const { user } = useMe();
  const [picked, setScope] = useParam("feed", "all");
  const scope = user ? picked : "all";
  const [posts, setPosts] = useState<Post[] | null>(null);
  const [end, setEnd] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const turn = useRef(0); const busy = useRef(false); const foot = useRef<HTMLDivElement>(null);

  const load = useCallback(async (from: Post[]) => {
    const t = turn.current; busy.current = true;
    const last = from.at(-1);
    try {
      const page = await api<Post[]>("feed", { p_scope: scope, p_before: last?.at ?? null, p_before_id: last?.id ?? null });
      if (t !== turn.current) return;
      setPosts([...from, ...page]); setEnd(page.length < 10); setErr(null);
    } catch (e) { if (t === turn.current) setErr((e as Error).message); }
    finally { if (t === turn.current) busy.current = false; }
  }, [scope]);
  useEffect(() => { turn.current++; setPosts(null); setEnd(false); setErr(null); load([]); return () => { turn.current++; }; }, [load]);
  useEffect(() => {
    if (!user || end || err || !posts?.length) return;
    const o = new IntersectionObserver((e) => { if (e[0].isIntersecting && !busy.current) load(posts); }, { rootMargin: "1200px" });
    if (foot.current) o.observe(foot.current);
    return () => o.disconnect();
  }, [posts, end, err, load, user]);

  // Photos fall into columns. Every second one is shorter, so the columns do not line up like a table.
  const two = useMediaQuery("(min-width: 768px)"), three = useMediaQuery("(min-width: 1100px)");
  const cols = two ? (three && !user ? 3 : 2) : 1;
  const card = (p: Post, i: number) => <PostCard key={p.id} post={p} first={i < cols} square={i % 3 === 1} onGone={() => { turn.current++; load([]); }} />;

  return (
    <section aria-label="Photos">
      {user && <div role="group" aria-label="Whose photos" className="mb-5 flex gap-5 font-head text-[23px] font-bold tracking-[-.02em] sm:mb-7 sm:gap-8 sm:text-[30px]">{SCOPES.map(([k, l]) => <button key={k} aria-pressed={scope === k} onClick={() => setScope(k)} className={`min-h-11 border-b-[5px] pb-0.5 leading-none transition-colors ${scope === k ? "border-marigold" : "border-transparent font-semibold text-soft hover:text-ink"}`}>{l}</button>)}</div>}
      {!!posts?.length && <div className="flex items-start gap-x-7">{Array.from({ length: Math.min(cols, posts.length) }, (_, c) => <div key={c} className="grid min-w-0 flex-1 gap-9 md:gap-11">{posts.map((p, i) => i % cols === c && card(p, i))}</div>)}</div>}
      {err ? <Problem text={err} retry={() => { setErr(null); load(posts ?? []); }} /> : !posts || (user && !end && posts.length) ? <div className={posts ? "mt-9" : ""}><Loading as="feed" /></div> : null}
      {posts?.length === 0 && !err && <Empty title={scope === "following" ? "Follow people to fill this feed" : scope === "area" ? `No photos from ${user?.area} yet` : "No photos here yet"}><p className="mb-4">{scope === "following" ? "Open someone's profile and tap Follow." : "Be the first. A street dog counts."}</p>{user && (scope === "following" ? <Button href="/nearby/?show=people" variant="primary" label="Find people nearby" /> : <Button href="/create/" variant="primary" label="Post a photo" />)}</Empty>}
      <div ref={foot} />
      {user && end && !!posts?.length && <p className="note py-12 text-center">You have seen everything. Go meet someone new.</p>}
    </section>
  );
}
