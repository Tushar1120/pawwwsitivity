"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { MapPin, X } from "lucide-react";
import { Button } from "@astryxdesign/core/Button";
import { SegmentedControl, SegmentedControlItem } from "@astryxdesign/core/SegmentedControl";
import { api } from "@/lib/api";
import { useLoad, useMe, useParam } from "@/lib/me";
import type { ActiveMe, Near, Post, Role } from "@/lib/types";
import { count, day, ROLES, SPECIES } from "@/lib/words";
import { RoleArt } from "./art";
import { Lane } from "./Lane";
import { PostCard } from "./PostCard";
import { Empty, Loading, PetPic, PetStrip, Problem } from "./ui";

export function Home() {
  const { me, user, error } = useMe();
  if (me === undefined) return error ? null : <div className="mx-auto max-w-[560px]"><Loading as="feed" /></div>;
  return user ? <MemberHome user={user} /> : <GuestHome />;
}

/* ---------- Members ---------- */

function MemberHome({ user }: { user: ActiveMe }) {
  const { data: near } = useLoad(() => api<Near>("nearby", { p_area: user.area_id }), [user.area_id]);
  const others = near ? [...near.street, ...near.pets].filter((p) => !p.mine) : [];
  return (
    <div className="grid justify-center gap-10 lg:grid-cols-[minmax(0,560px)_280px]">
      <div className="w-full max-w-[560px] min-w-0">
        <h1 className="sr-only">Home feed</h1>
        <Nudge user={user} />
        <div className="mb-5 min-h-[104px] lg:hidden"><PetStrip label={`Animals in ${user.area}`} add={{ href: "/pet/edit/?kind=street", label: "Add one" }} pets={[...user.pets, ...others].slice(0, 20)} /></div>
        <Feed />
      </div>
      <aside aria-label="Your animals and area" className="hidden lg:block"><div className="sticky top-7 grid gap-7">
        <section><h2 className="h-sec mb-2">Your animals</h2>
          {user.pets.map((p) => { const d = p.care?.next_vaccine_on as string | undefined; return <Link key={p.id} href={`/pet/?id=${p.id}`} className="row"><PetPic pet={p} className="size-11" /><span className="min-w-0"><b className="block truncate font-semibold">{p.name}</b><span className="note block truncate">{d ? `Vaccine on ${day(d)}` : p.breed || SPECIES[p.species].one}</span></span></Link>; })}
          <Link href="/pet/edit/?kind=pet" className="link mt-2 inline-block py-1 text-[15px]">Add a pet</Link></section>
        {near && <section className="rounded-2xl bg-mint p-5"><h2 className="h-sec flex items-center gap-1.5"><MapPin size={19} aria-hidden />{near.area}</h2>
          <p className="mt-1 mb-3">{summary(near) || "Nobody here yet. You could be the first to add a street friend."}</p>
          {!!others.length && <div className="mb-4 flex -space-x-2">{others.slice(0, 6).map((p) => <Link key={p.id} href={`/pet/?id=${p.id}`} aria-label={p.name} title={p.name} className="rounded-full transition-transform hover:z-10 hover:-translate-y-0.5"><PetPic pet={p} className="size-10 ring-2 ring-mint" /></Link>)}</div>}
          <Button href="/nearby/" size="sm" label="Open Nearby" className="bg-white" /></section>}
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
    <aside aria-label="Reminder" className="mb-5 flex items-center gap-2 rounded-2xl bg-blush py-2.5 pr-1 pl-4">
      <div className="min-w-0 flex-1"><h2 className="text-[17px]">{n.t}</h2><p className="text-[14px] leading-snug text-soft">{n.s}</p></div>
      <Button href={n.h} variant="primary" size="sm" label={n.b} aria-label={`${n.b}: ${n.t}`} />
      <button aria-label="Not now" onClick={() => setHidden([...hidden, n.k])} className="icon-btn text-soft hover:bg-white/60"><X size={20} aria-hidden /></button></aside>
  );
}

/* ---------- Guests ---------- */

function GuestHome() {
  return (
    <>
      <section className="lg:grid lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-10">
        <h1 className="mt-1 text-[clamp(2.35rem,10vw,3.9rem)] leading-[1.02] font-bold tracking-[-.01em]">Who lives four doors down from you?</h1>
        <div className="mt-3 mb-6 lg:mb-1"><p className="max-w-md text-[18px] text-soft">Meet the pets and street animals of your part of Indore, and the people who love them.</p>
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2"><Button href="/join/" variant="primary" size="lg" label="Join with an invite code" /><span className="note">First 50 members are free for life.</span></div></div>
      </section>
      <div className="lg:mt-8"><Lane /></div>
      <section className="mt-12"><h2 className="mb-4 text-[26px]">There is a place here for you</h2>
        <ul tabIndex={0} aria-label="Four kinds of members" className="strip snap-x snap-mandatory md:grid md:grid-cols-4">{(Object.keys(ROLES) as Role[]).map((r) => <li key={r} className="w-[230px] shrink-0 snap-start md:w-auto"><RoleArt role={r} className="w-full rounded-2xl" /><h3 className="mt-3 text-[19px]">{ROLES[r].title}</h3><p className="note mt-0.5">{ROLES[r].line}</p></li>)}</ul></section>
      <section className="mt-12 grid justify-center gap-10 lg:grid-cols-[minmax(0,560px)_280px]"><div className="w-full max-w-[560px] min-w-0"><h2 className="mb-3 text-[26px]">Fresh from Indore</h2><Feed /></div>
        <aside className="hidden lg:block"><div className="sticky top-7 mt-14 rounded-2xl bg-mint p-5"><h2 className="h-sec">See everyone near you</h2><p className="mt-1 mb-4">Members see every photo, who lives in their area, vets, and feeding spots.</p><Button href="/join/" variant="primary" width="100%" label="Join" /></div></aside></section>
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

  return (
    <section aria-label="Photos">
      {user && <div className="mb-4"><SegmentedControl label="Whose photos" layout="fill" value={scope} onChange={setScope}>{SCOPES.map(([k, l]) => <SegmentedControlItem key={k} value={k} label={l} />)}</SegmentedControl></div>}
      <div className="grid gap-7">{posts?.map((p, i) => <PostCard key={p.id} post={p} first={i === 0} onGone={() => { turn.current++; load([]); }} />)}</div>
      {err ? <Problem text={err} retry={() => { setErr(null); load(posts ?? []); }} /> : !posts || (user && !end && posts.length) ? <div className={posts ? "mt-7" : ""}><Loading as="feed" /></div> : null}
      {posts?.length === 0 && !err && <Empty title={scope === "following" ? "Follow people to fill this feed" : scope === "area" ? `No photos from ${user?.area} yet` : "No photos here yet"}><p className="mb-4">{scope === "following" ? "Open someone's profile and tap Follow." : "Be the first. A street dog counts."}</p>{user && (scope === "following" ? <Button href="/nearby/?show=people" variant="primary" label="Find people nearby" /> : <Button href="/create/" variant="primary" label="Post a photo" />)}</Empty>}
      <div ref={foot} />
      {!!posts?.length && (!user ? <div className="mt-8 rounded-2xl bg-mint p-6 text-center lg:hidden"><h2 className="text-[22px]">Want to see more?</h2><p className="mt-1 mb-4">Members see every photo, and who lives around them.</p><Button href="/join/" variant="primary" label="Join Pawsitivity" /></div>
        : end && <p className="note py-10 text-center">You have seen everything. Go meet someone new.</p>)}
    </section>
  );
}
