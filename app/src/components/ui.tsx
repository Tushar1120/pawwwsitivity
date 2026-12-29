"use client";
import Link from "next/link";
import { Camera, ChevronLeft } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Banner } from "@astryxdesign/core/Banner";
import { Button } from "@astryxdesign/core/Button";
import { Skeleton } from "@astryxdesign/core/Skeleton";
import { photoUrl } from "@/lib/api";
import type { Person, PetCard, Species, Thumb } from "@/lib/types";
import { Face, Napping } from "./art";

/* ---------- Pictures ---------- */

/** A photo that shows its stand-in if it is missing or fails to load. */
export function Pic({ path, alt = "", fallback, eager, className = "size-full object-cover" }: { path: string | null | undefined; alt?: string; fallback: ReactNode; eager?: boolean; className?: string }) {
  const u = photoUrl(path);
  const [bad, setBad] = useState<string | null>(null);
  if (!u || bad === u) return <>{fallback}</>;
  return <img src={u} alt={alt} width={800} height={800} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} decoding="async" className={className} onError={() => setBad(u)} />;
}
export function PetPic({ pet, className = "" }: { pet: { photo: string | null; species: Species; name: string }; className?: string }) {
  return <span className={`block shrink-0 overflow-hidden rounded-full bg-mint ${className}`}><Pic path={pet.photo} fallback={<Face species={pet.species} className="size-full p-[8%]" />} /></span>;
}
export function Avatar({ p, className = "size-10" }: { p: { name: string; photo: string | null }; className?: string }) {
  return <span className={`grid shrink-0 place-items-center overflow-hidden rounded-full bg-blush font-head font-semibold text-rose ${className}`} aria-hidden="true"><Pic path={p.photo} fallback={p.name.trim()[0]?.toUpperCase()} /></span>;
}

/* ---------- Lists ---------- */

export function PersonRow({ p, right }: { p: Person; right?: ReactNode }) {
  return (
    <div className="flex items-center gap-2">
      <Link href={`/u/?id=${p.id}`} className="row min-w-0 flex-1">
        <Avatar p={p} className="size-11" /><span className="min-w-0"><b className="block truncate font-semibold">{p.name}</b><span className="note block">{p.area}</span></span>
      </Link>{right}
    </div>
  );
}
export function PetGrid({ pets }: { pets: PetCard[] }) {
  return (
    <ul className="grid grid-cols-3 gap-x-3 gap-y-5 sm:grid-cols-4">
      {pets.map((p) => (
        <li key={p.id} className="min-w-0"><Link href={`/pet/?id=${p.id}`} className="group block rounded-2xl text-center">
          <PetPic pet={p} className="mx-auto aspect-square w-full max-w-28 transition-transform group-hover:scale-[1.03] group-active:scale-95" />
          <b className="mt-1.5 block truncate font-head font-semibold">{p.name}</b>
          <span className="note block truncate">{p.kind === "street" ? "Street friend" : p.breed || p.area}</span>
        </Link></li>
      ))}
    </ul>
  );
}
/** A sideways row of faces with an optional first "add" circle. */
export function PetStrip({ pets, add, label }: { pets: PetCard[]; add?: { href: string; label: string }; label: string }) {
  return (
    <ul className="strip" aria-label={label}>
      {add && <li className="w-[72px] shrink-0"><Link href={add.href} className="group block text-center"><span className="grid size-[72px] place-items-center rounded-full border-2 border-dashed border-leaf/45 bg-white font-head text-3xl text-leaf transition-colors group-hover:bg-mint" aria-hidden>+</span><span className="mt-1 block text-[14px] leading-tight font-semibold text-leaf">{add.label}</span></Link></li>}
      {pets.map((p) => <li key={p.id} className="w-[72px] shrink-0"><Link href={`/pet/?id=${p.id}`} className="group block text-center">
        <PetPic pet={p} className={`size-[72px] ring-2 ring-offset-2 ring-offset-paper transition-transform group-active:scale-95 ${p.kind === "street" ? "ring-rose/60" : "ring-leaf/50"}`} />
        <span className="mt-1.5 block truncate text-[14px] leading-tight font-semibold">{p.name}</span>{p.kind === "street" && <span className="sr-only">, street friend</span>}</Link></li>)}
    </ul>
  );
}
export function PhotoGrid({ posts }: { posts: Thumb[] }) {
  return (
    <ul className="-mx-4 grid grid-cols-3 gap-0.5 overflow-hidden sm:mx-0 sm:gap-1 sm:rounded-2xl">
      {posts.map((p, i) => <li key={p.id}><Link href={`/post/?id=${p.id}`} aria-label={`Open photo ${i + 1}`} className="block aspect-square overflow-hidden bg-mint transition-opacity hover:opacity-85 focus-visible:-outline-offset-4">
        <Pic path={p.photo} fallback={<span className="grid size-full place-items-center text-soft"><Camera aria-hidden /></span>} /></Link></li>)}
    </ul>
  );
}

/* ---------- Page parts ---------- */

/** The page title. With `back` it becomes the top bar on phones. */
export function PageHead({ title, back, right }: { title: string; back?: boolean; right?: ReactNode }) {
  return (
    <header className={`mb-4 flex min-h-14 items-center gap-1 ${back ? "sticky top-0 z-10 -mx-4 bg-paper px-4 pt-[env(safe-area-inset-top)] md:static md:mx-0 md:bg-transparent md:px-0" : ""}`}>
      {back && <button onClick={() => (history.length > 1 ? history.back() : location.assign("/"))} aria-label="Go back" className="icon-btn -ml-2.5"><ChevronLeft aria-hidden /></button>}
      <h1 className={`min-w-0 flex-1 ${back ? "truncate text-[21px] md:text-[32px] md:whitespace-normal" : "h-page"}`}>{title}</h1>{right}
    </header>
  );
}
export function Section({ title, action, children, className = "" }: { title: string; action?: { href: string; label: string } | null | false; children: ReactNode; className?: string }) {
  return <section className={className}><div className="mb-3 flex min-h-9 items-center justify-between gap-3"><h2 className="h-sec">{title}</h2>{action && <Link href={action.href} className="link -my-2 py-2 text-[15px]">{action.label}</Link>}</div>{children}</section>;
}

const Bar = ({ w, h = 14, i = 0 }: { w: number | string; h?: number; i?: number }) => <Skeleton width={w} height={h} radius={1} index={i} />;
/** Grey shapes in the layout of what is coming, so nothing jumps when it arrives. */
export function Loading({ as = "page" }: { as?: "page" | "feed" | "grid" | "rows" | "form" }) {
  const box = <span className="sr-only">Loading…</span>;
  if (as === "feed") return <div role="status" className="grid gap-6">{box}{[0, 1].map((k) => <div key={k} aria-hidden><div className="flex items-center gap-3 py-3"><Skeleton width={42} height={42} radius="rounded" index={k} /><div className="grid gap-2"><Bar w={130} i={k} /><Bar w={90} h={11} i={k} /></div></div><div className="-mx-4 aspect-square sm:mx-0"><Skeleton radius="none" index={k} /></div></div>)}</div>;
  if (as === "grid") return <div role="status" className="grid grid-cols-3 gap-4 py-2 sm:grid-cols-4">{box}{[0, 1, 2, 3, 4, 5].map((k) => <div key={k} aria-hidden className="grid justify-items-center gap-2"><span className="block aspect-square w-full max-w-28"><Skeleton radius="rounded" index={k} /></span><Bar w="60%" i={k} /></div>)}</div>;
  if (as === "rows") return <div role="status" className="grid gap-4 py-2">{box}{[0, 1, 2, 3].map((k) => <div key={k} aria-hidden className="flex items-center gap-3"><Skeleton width={46} height={46} radius="rounded" index={k} /><div className="grid flex-1 gap-2"><Bar w="45%" i={k} /><Bar w="70%" h={11} i={k} /></div></div>)}</div>;
  if (as === "form") return <div role="status" className="grid gap-6 py-4">{box}{[0, 1, 2, 3].map((k) => <div key={k} aria-hidden className="grid gap-2"><Bar w={110} i={k} /><Skeleton height={44} radius={3} index={k} /></div>)}</div>;
  return <div role="status" className="grid gap-6 py-4">{box}<div aria-hidden className="flex items-center gap-4"><Skeleton width={84} height={84} radius="rounded" /><div className="grid flex-1 gap-2.5"><Bar w="55%" h={22} /><Bar w="35%" /></div></div><div aria-hidden className="grid gap-2"><Bar w="90%" i={1} /><Bar w="70%" i={1} /></div><div aria-hidden className="grid grid-cols-3 gap-1">{[0, 1, 2].map((k) => <span key={k} className="block aspect-square"><Skeleton radius={2} index={k + 1} /></span>)}</div></div>;
}
export function Problem({ text, retry }: { text: string; retry?: () => void }) {
  return <div role="alert" className="my-4"><Banner status="error" title={text} endContent={retry && <Button label="Try again" size="sm" onClick={retry} />} /></div>;
}
export function Empty({ title, children, level: H = "h2" }: { title: string; children?: ReactNode; level?: "h1" | "h2" }) {
  return <div className="px-4 py-8 text-center"><Napping className="mx-auto mb-3 w-40" /><H className="text-xl">{title}</H>{children && <div className="mx-auto mt-1.5 max-w-sm text-soft">{children}</div>}</div>;
}
