"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Camera, Lock, Pencil, Share2, Syringe } from "lucide-react";
import { Button } from "@astryxdesign/core/Button";
import { MetadataList, MetadataListItem } from "@astryxdesign/core/MetadataList";
import { Face } from "@/components/art";
import { MoreMenu, useShare } from "@/components/PostCard";
import { Avatar, Empty, Loading, PageHead, PhotoGrid, Pic, Problem, Section } from "@/components/ui";
import { api } from "@/lib/api";
import { useLoad, useMe } from "@/lib/me";
import type { Pet } from "@/lib/types";
import { age, day, SPECIES } from "@/lib/words";

const CARE: [string, string, (v: never) => string][] = [["weight_kg", "Weight", (v) => `${v} kg`], ["food_type", "Food", String], ["food_brand", "Food brand", String], ["meals_per_day", "Meals a day", String], ["walks_per_day", "Walks a day", String], ["potty_per_day", "Potty a day", String],
  ["neutered", "Neutered or spayed", (v) => (v ? "Yes" : "No")], ["vaccinated", "Vaccinated", (v) => (v ? "Yes" : "No")], ["last_vaccine_on", "Last vaccine", day], ["dewormed_on", "Dewormed on", day], ["allergies", "Allergies", String], ["conditions", "Health conditions", String], ["vet_name", "Vet", String], ["notes", "Notes", String]];

export default function View() {
  const id = useSearchParams().get("id") ?? "";
  const { me, user } = useMe();
  const share = useShare();
  const { data: p, error, reload } = useLoad(async () => (me === undefined ? undefined : api<Pet | null>("pet", { p_id: id })), [id, me === undefined, user?.id]);
  const head = <PageHead title={p?.name ?? "Animal"} back quiet={!!p} right={p && user && <MoreMenu type="pet" id={p.id} mine={p.mine} onGone={() => location.assign("/you/")} />} />;
  if (error) return <>{head}<Problem text={error} retry={reload} /></>;
  if (p === undefined) return <>{head}<Loading /></>;
  if (p === null) return <>{head}<Empty title="This profile is not available" /></>;
  const street = p.kind === "street";
  const facts = [p.sex && p.sex !== "unknown" && (p.sex === "male" ? "Male" : "Female"), p.born_on && age(p.born_on), p.size && `${p.size[0].toUpperCase()}${p.size.slice(1)} size`].filter(Boolean) as string[];
  const care = CARE.filter(([k]) => p.care?.[k] !== null && p.care?.[k] !== undefined);
  const next = p.care?.next_vaccine_on as string | undefined;
  return (
    <>{head}
      <div className="grid gap-10 md:gap-12">
        <header className="md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:items-center md:gap-x-12">
          <div className={`-mx-4 -mt-4 px-4 pt-2 sm:-mx-8 md:row-span-2 md:mx-0 md:mt-0 md:overflow-hidden md:rounded-[2rem] md:px-8 md:pt-10 ${street ? "bg-blush" : "bg-petal"}`}><div className="mx-auto aspect-[4/5] w-[min(70vw,17.5rem)] overflow-hidden rounded-t-full bg-card md:w-full md:max-w-88"><Pic path={p.photo} eager alt={p.name} fallback={<Face species={p.species} className="mx-auto size-full p-[8%]" />} /></div></div>
          <p aria-hidden className="relative z-[1] -mt-7 text-center md:mt-0 md:self-end md:text-left"><span className={`tag swing min-h-14 px-6 text-[30px] leading-none ring-[5px] ring-paper before:size-4 md:min-h-20 md:px-9 md:text-[48px] md:before:size-6 md:before:border-4 ${street ? "tag-street" : ""}`}><span className="truncate pb-0.5">{p.name}</span></span></p>
          <div className="text-center md:mt-1 md:self-start md:text-left"><p className="mt-4 text-[18px] md:text-[21px] font-semibold">{[street ? `Street ${SPECIES[p.species].one.toLowerCase()}` : p.breed || SPECIES[p.species].one, p.area].filter(Boolean).join(", ")}</p>
          {!!facts.length && <p className="text-soft">{facts.join(", ")}</p>}{p.bio && <p className="mx-auto mt-3 max-w-md text-[17px] text-pretty md:mx-0 md:text-[19px] [overflow-wrap:anywhere]">{p.bio}</p>}
          <div className="mt-5 flex flex-wrap justify-center gap-2 md:mt-7 md:justify-start">{user && <Button href={`/create/?pet=${p.id}`} variant="primary" icon={<Camera size={20} aria-hidden />} label="Post a photo" />}{p.mine && <Button href={`/pet/edit/?id=${p.id}`} icon={<Pencil size={18} aria-hidden />} label="Edit" />}<Button icon={<Share2 size={18} aria-hidden />} label="Share" onClick={() => share(`/pet/?id=${p.id}`, `${p.name} on Pawsitivity`)} /></div></div>
        </header>
        {(!!p.temperament.length || !!p.good_with.length) && <dl className="grid gap-5 rounded-3xl bg-petal p-5 sm:grid-cols-2 sm:p-6">{!!p.temperament.length && <div><dt className="note">Nature</dt><dd className="font-head text-[21px] leading-tight font-bold">{p.temperament.join(", ")}</dd></div>}{!!p.good_with.length && <div><dt className="note">Good with</dt><dd className="font-head text-[21px] leading-tight font-bold">{p.good_with.join(", ")}</dd></div>}</dl>}
        {p.mine && !street && <section className="panel"><div className="flex items-start justify-between gap-3"><div><h2 className="h-sec">Care notes</h2><p className="note mb-4 flex items-center gap-1.5"><Lock size={14} aria-hidden />Only you can see this.</p></div></div>
          {next && <p className={`mb-4 flex items-center gap-3 rounded-xl px-4 py-3 ${Date.parse(next) < Date.now() + 14 * 864e5 ? "bg-blush" : "bg-petal"}`}><Syringe aria-hidden className="shrink-0" size={22} /><span><span className="note block leading-tight">Next vaccine</span><b className="font-semibold">{day(next)}</b></span></p>}
          {care.length ? <MetadataList>{care.map(([k, l, f]) => <MetadataListItem key={k} label={l}><span className="[overflow-wrap:anywhere]">{f(p.care![k] as never)}</span></MetadataListItem>)}</MetadataList> : <Button href={`/pet/edit/?id=${p.id}`} label="Add food and vaccine details" />}</section>}
        {p.owner && user && <Section title={street ? "Added by" : "Family"}><Link href={`/u/?id=${p.owner.id}`} className="row"><Avatar p={p.owner} className="size-11" /><span><b className="block font-semibold">{p.owner.name}</b>{p.owner.area && <span className="note block">{p.owner.area}</span>}</span></Link></Section>}
        {!!p.friends.length && <Section title={`Friends of ${p.name}`}><ul className="strip">{p.friends.map((f) => <li key={f.id} className="w-16 shrink-0"><Link href={`/u/?id=${f.id}`} className="block text-center text-[14px]"><Avatar p={f} className="mx-auto size-14 text-xl" /><span className="mt-1 block truncate">{f.name.split(" ")[0]}</span></Link></li>)}</ul></Section>}
        <Section title={`Photos of ${p.name}`}>{p.posts.length ? <PhotoGrid posts={p.posts} /> : <p className="text-soft">No photos yet.</p>}</Section></div></>
  );
}
