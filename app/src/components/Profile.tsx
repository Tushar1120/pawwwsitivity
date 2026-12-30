"use client";
import Link from "next/link";
import { useState } from "react";
import { Settings } from "lucide-react";
import { Button } from "@astryxdesign/core/Button";
import { api } from "@/lib/api";
import { useLoad, useMe } from "@/lib/me";
import type { Listing, Person, PetCard, Thumb } from "@/lib/types";
import { count, ROLES } from "@/lib/words";
import { ListingRow } from "./ListingRow";
import { MoreMenu } from "./PostCard";
import { Avatar, Empty, Loading, PageHead, PetStrip, PhotoGrid, Problem, Section } from "./ui";

type P = Person & { bio: string | null; mine: boolean; member_no: number; founder: boolean; followers: number; following: number; followed: boolean; pets: PetCard[]; listings: Listing[]; posts: Thumb[] };
export function Profile({ id, own }: { id: string; own?: boolean }) {
  const { user, oops } = useMe();
  const { data: p, error, reload, setData } = useLoad(() => api<P | null>("person", { p_id: id }), [id]);
  const [busy, setBusy] = useState(false);
  const head = !own && <PageHead title={p?.name ?? "Profile"} back quiet={!!p} right={p && !p.mine && <MoreMenu type="user" id={p.id} mine={false} person={p} onGone={() => location.assign("/")} />} />;
  if (error) return <>{head}<Problem text={error} retry={reload} /></>;
  if (p === undefined) return <>{head}<Loading /></>;
  if (p === null) return <>{head}<Empty title="This profile is not available" /></>;
  const pets = p.pets.filter((x) => x.kind === "pet"), street = p.pets.filter((x) => x.kind === "street");
  const follow = async () => {
    setBusy(true); setData({ ...p, followed: !p.followed, followers: p.followers + (p.followed ? -1 : 1) });
    try { await api("toggle_follow", { p_user: p.id }); await reload(); } catch (e) { setData(p); oops(e); } setBusy(false);
  };
  const stat = (n: number, l: string) => <span><b className="font-head text-[22px] font-bold tabular-nums">{n}</b> <span className="text-soft">{l}</span></span>;
  const mix = (n: number, one: string) => stat(n, count(n, one).replace(/^\d+ /, ""));
  return (
    <>{head}
      <div className="grid gap-9">
        <header className="rounded-3xl bg-blush p-5 sm:p-8">
          <div className="flex items-center gap-4 sm:gap-6"><Avatar p={p} className="size-[84px] bg-card text-4xl sm:size-28 sm:text-5xl" /><div className="min-w-0 flex-1">{own ? <h1 className="text-[29px] sm:text-[40px] [overflow-wrap:anywhere]">{p.name}</h1> : <p className="font-head text-[27px] leading-tight font-bold sm:text-[36px] [overflow-wrap:anywhere]">{p.name}</p>}<p className="text-soft">{ROLES[p.role].title}, {p.area}</p>
            {p.founder && <span className="chip mt-1.5 bg-marigold">Founding member {p.member_no}</span>}</div>
            {own && <Link href="/settings/" aria-label="Settings" className="icon-btn self-start hover:bg-card/60 active:bg-card"><Settings aria-hidden /></Link>}</div>
          {p.bio && <p className="mt-4 [overflow-wrap:anywhere]">{p.bio}</p>}
          <p className="mt-4 flex flex-wrap gap-x-6">{mix(p.followers, "follower")}{stat(p.following, "following")}</p>
          <div className="mt-4 flex gap-2 *:flex-1 sm:*:flex-none">{p.mine ? <><Button href="/settings/" label="Edit profile" className="bg-card" />{user?.is_admin && <Button href="/admin/" label="Admin" className="bg-card" />}</>
            : <Button variant={p.followed ? "secondary" : "primary"} label={p.followed ? "Following" : "Follow"} aria-pressed={p.followed} isDisabled={busy} onClick={follow} />}</div>
        </header>
        {(p.mine || !!pets.length) && <Section title="Pets"><PetStrip label="Pets" pets={pets} add={p.mine ? { href: "/pet/edit/?kind=pet", label: "Add a pet" } : undefined} /></Section>}
        {(p.mine || !!street.length) && <Section title="Street friends">{p.mine && !street.length && <p className="note -mt-2 mb-3">Know a dog or cat on your lane? Give them a profile.</p>}<PetStrip label="Street friends" pets={street} add={p.mine ? { href: "/pet/edit/?kind=street", label: "Add one" } : undefined} /></Section>}
        {(!!p.listings.length || (p.mine && (p.role === "care" || p.role === "business"))) && <Section title="Listings" action={p.mine && { href: "/place/edit/", label: "Add a listing" }}>{p.listings.length ? <div className="grid gap-3 md:grid-cols-2">{p.listings.map((l) => <ListingRow key={l.id} l={l} />)}</div> : <p className="text-soft">Tell people nearby about your work. It is free.</p>}</Section>}
        <Section title="Photos" action={p.mine && !!p.posts.length && { href: "/create/", label: "New post" }}>{p.posts.length ? <PhotoGrid posts={p.posts} /> : p.mine ? <Empty title="Your first photo goes here"><p className="mb-4">Your own pet, or a street dog you met today.</p><Button href="/create/" variant="primary" label="Post a photo" /></Empty> : <p className="text-soft">No photos yet.</p>}</Section>
      </div></>
  );
}
