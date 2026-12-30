"use client";
import Link from "next/link";
import { useEffect } from "react";
import { Bell, Heart, House, MessageCircle, PawPrint, PhoneCall, TagIcon, UserPlus } from "lucide-react";
import { Button } from "@astryxdesign/core/Button";
import { Logo } from "@/components/art";
import { Members } from "@/components/Shell";
import { Avatar, Empty, Loading, PageHead, PetPic, Pic, Problem } from "@/components/ui";
import { api } from "@/lib/api";
import { useLoad, useMe } from "@/lib/me";
import type { Person, PetCard } from "@/lib/types";
import { ago } from "@/lib/words";

type N = { id: string; kind: string; at: string; unread: boolean; actor: Person | null; post_id: string | null; post_photo: string | null; pet: PetCard | null; listing: { id: string; name: string } | null };
function line(n: N): [string, string] {
  const post = `/post/?id=${n.post_id}`, pet = `/pet/?id=${n.pet?.id}`, place = `/place/?id=${n.listing?.id}`;
  switch (n.kind) {
    case "like": return ["liked your photo", post];
    case "comment": return ["commented on your photo", post];
    case "tag": return [`tagged ${n.pet?.name ?? "your pet"} in a photo`, post];
    case "follow": return ["started following you", `/u/?id=${n.actor?.id}`];
    case "new_pet": return [`added ${n.pet?.name ?? "a new animal"}`, pet];
    case "adopted": return [`gave ${n.pet?.name ?? "a street friend"} a home`, pet];
    case "enquiry": return [`asked for a call back from ${n.listing?.name}`, place];
    case "answered": return ["has answered your request", place];
    case "listing_approved": return [`${n.listing?.name} is now live`, place];
    default: return [`${n.listing?.name} was not approved. Edit it and send it again.`, place];
  }
}
export default function View() { return <Members what="see your activity"><Activity /></Members>; }
const ICON: Record<string, [typeof Bell, string]> = { like: [Heart, "bg-rose"], comment: [MessageCircle, "bg-berry"], tag: [TagIcon, "bg-berry"], follow: [UserPlus, "bg-berry"], new_pet: [PawPrint, "bg-berry"], adopted: [House, "bg-rose"], enquiry: [PhoneCall, "bg-berry"], answered: [PhoneCall, "bg-berry"] };
const group = (iso: string) => { const d = (Date.now() - Date.parse(iso)) / 864e5; return d < 1 ? "Last 24 hours" : d < 7 ? "This week" : "Earlier"; };
function Activity() {
  const { refresh } = useMe();
  const { data, error, reload } = useLoad(() => api<N[]>("activity"), []);
  useEffect(() => { if (data) refresh(); }, [data, refresh]);
  const groups = [...new Set(data?.map((n) => group(n.at)))];
  return (
    <><PageHead title="Activity" />{error && <Problem text={error} retry={reload} />}{!data && !error && <Loading as="rows" />}
      {data?.length === 0 && <Empty title="Quiet for now"><p className="mb-4">Likes, comments, followers and new animals from people you follow show up here.</p><Button href="/nearby/?show=people" variant="primary" label="Find people nearby" /></Empty>}
      <div className="grid gap-6">{groups.map((g) => <section key={g}><h2 className="note mb-1 font-sans font-semibold">{g}</h2>
        <ul className="grid gap-0.5">{data!.filter((n) => group(n.at) === g).map((n) => { const [t, h] = line(n); const [I, bg] = ICON[n.kind] ?? [Bell, "bg-berry"]; return <li key={n.id}><Link href={h} className={`row ${n.unread ? "bg-petal hover:bg-blush" : ""}`}>
          <span className="relative shrink-0">{n.actor ? <Avatar p={n.actor} className="size-12" /> : <Logo className="size-12" />}<span aria-hidden className={`absolute -right-1 -bottom-1 grid size-5.5 place-items-center rounded-full text-white ring-2 ring-paper ${bg}`}><I size={12} strokeWidth={2.8} /></span></span>
          <span className="min-w-0 flex-1 leading-snug [overflow-wrap:anywhere]">{n.actor && <b className="font-semibold">{n.actor.name} </b>}{t}{n.unread && <span className="sr-only"> (new)</span>}<span className="block text-[14px] text-soft">{ago(n.at)}</span></span>
          {n.post_photo ? <span className="size-12 shrink-0 overflow-hidden rounded-lg bg-petal"><Pic path={n.post_photo} fallback={null} /></span> : n.pet && <PetPic pet={n.pet} className="h-[60px] w-12" />}</Link></li>; })}</ul></section>)}</div></>
  );
}
