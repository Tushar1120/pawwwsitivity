"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useRef, useState } from "react";
import { Camera, ChevronLeft, ChevronRight, Ellipsis, Heart, MessageCircle, Share2, TagIcon } from "lucide-react";
import { api, photoUrl } from "@/lib/api";
import { useMe } from "@/lib/me";
import type { PetCard, Post } from "@/lib/types";
import { ago, count } from "@/lib/words";
import { Avatar, Pic } from "./ui";

const Lightbox = dynamic(() => import("@astryxdesign/core/Lightbox").then((m) => m.Lightbox), { ssr: false });

export function TagChip({ pet }: { pet: PetCard }) {
  return <Link href={`/pet/?id=${pet.id}`} className={`tag ${pet.kind === "street" ? "tag-street" : ""}`}><span className="truncate">{pet.name}</span></Link>;
}

/** Phone share sheet where there is one, otherwise the link is copied. */
export function useShare() {
  const { toast } = useMe();
  return async (path: string, title: string) => {
    const url = location.origin + path;
    if (navigator.share && matchMedia("(pointer: coarse)").matches) { try { await navigator.share({ title, url }); } catch { /* closed by the person */ } return; }
    try { await navigator.clipboard.writeText(url); toast("Link copied."); } catch { toast(url); }
  };
}

/** Swipe on phones, arrow buttons with a mouse or keyboard. */
function Photos({ post, alt, first, zoom, square, onLike, children }: { post: Post; alt: string; first?: boolean; zoom?: boolean; square?: boolean; onLike: () => void; children: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0); const [pop, setPop] = useState(0); const [big, setBig] = useState(false);
  const n = post.photos.length;
  const go = (k: number) => box.current?.scrollTo({ left: k * box.current.clientWidth, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  const at = i; const label = (k: number) => (n > 1 ? `${alt}, ${k + 1} of ${n}` : alt);
  const img = (p: string, k: number) => <Pic path={p} alt={label(k)} eager={first && k === 0} fallback={<span className="grid size-full place-items-center text-soft"><Camera size={34} aria-hidden /><span className="sr-only">This photo did not load</span></span>} />;
  return (
    <div className="group relative overflow-hidden rounded-3xl bg-petal" onDoubleClick={() => { if (zoom) return; setPop((x) => x + 1); if (!post.liked) onLike(); }}>
      <div ref={box} onScroll={(e) => setI(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))} className={`flex snap-x ${square ? "aspect-square" : "aspect-[4/5]"} snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden`} tabIndex={n > 1 ? 0 : undefined} role={n > 1 ? "group" : undefined} aria-label={n > 1 ? `${n} photos` : undefined}>
        {post.photos.map((p, k) => <div key={p} className="size-full shrink-0 snap-center snap-always">{zoom ? <button className="size-full cursor-zoom-in focus-visible:-outline-offset-4" aria-label={`Open ${label(k)}`} onClick={() => setBig(true)}>{img(p, k)}</button> : img(p, k)}</div>)}
      </div>
      {!!pop && <Heart key={pop} aria-hidden className="heart pointer-events-none absolute inset-0 m-auto size-28 fill-rose text-white" strokeWidth={1.2} />}
      {n > 1 && <>
        {at > 0 && <button aria-label="Previous photo" onClick={() => go(at - 1)} className="absolute top-1/2 left-3 hidden size-11 -translate-y-1/2 place-items-center rounded-xl bg-card/90 transition-colors hover:bg-card pointer-fine:grid"><ChevronLeft aria-hidden /></button>}
        {at < n - 1 && <button aria-label="Next photo" onClick={() => go(at + 1)} className="absolute top-1/2 right-3 hidden size-11 -translate-y-1/2 place-items-center rounded-xl bg-card/90 transition-colors hover:bg-card pointer-fine:grid"><ChevronRight aria-hidden /></button>}
        <span aria-hidden className="absolute top-4 left-4 flex gap-1 rounded-lg bg-ink/60 px-2 py-1.5">{post.photos.map((p, k) => <i key={p} className={`size-1.5 rounded-full ${k === at ? "bg-white" : "bg-white/45"}`} />)}</span></>}
      <div className="absolute bottom-4 left-4 flex max-w-[calc(100%-2rem)] flex-wrap gap-1.5" onDoubleClick={(e) => e.stopPropagation()}>{children}</div>
      {big && <Lightbox isOpen={big} onOpenChange={setBig} hasZoom index={at} onIndexChange={(k) => { setI(k); box.current?.scrollTo({ left: k * box.current.clientWidth }); }} media={post.photos.map((p, k) => ({ src: photoUrl(p)!, alt: label(k) }))} />}
    </div>
  );
}

export function PostCard({ post, onGone, first, full, square }: { post: Post; onGone?: () => void; first?: boolean; full?: boolean; /** A shorter photo, to stagger two columns. */ square?: boolean }) {
  const { user, asMember, toast, oops } = useMe();
  const share = useShare();
  const [liked, setLiked] = useState(post.liked);
  const [likes, setLikes] = useState(post.likes);
  const [pets, setPets] = useState(post.pets);
  const [more, setMore] = useState(false);
  const busy = useRef(false);
  const like = () => asMember("like photos", async () => {
    if (busy.current) return; busy.current = true;
    const was = liked; const set = (v: boolean) => { setLiked(v); setLikes((n) => n + (v ? 1 : -1)); };
    set(!was);
    try { if ((await api<boolean>("toggle_like", { p_post: post.id })) === was) set(was); } catch (e) { set(was); oops(e); }
    busy.current = false;
  });
  const names = pets.map((p) => p.name).join(", ");
  const long = !full && (post.caption?.length ?? 0) > 150;
  const short = (post.caption?.length ?? 0) <= 90;
  const who = <><Avatar p={post.author} className="size-10" /><span className="min-w-0"><b className="block truncate leading-snug font-semibold">{post.author.name}</b><span className="block truncate text-[14px] leading-snug text-soft">{[post.author.area, ago(post.at)].filter(Boolean).join(", ")}</span></span></>;
  const act = "flex min-h-11 min-w-10 items-center justify-center gap-1.5 rounded-xl px-2 font-semibold tabular-nums transition-colors hover:bg-petal";
  return (
    <article aria-label={`${post.author.name}${names ? ` with ${names}` : ""}`}>
      <div className="relative">
        <Photos post={{ ...post, liked }} alt={names ? `Photo of ${names}` : "Photo"} first={first} zoom={full} square={square} onLike={like}>{pets.map((p) => <TagChip key={p.id} pet={p} />)}</Photos>
        {user && <span className="absolute top-3 right-3 rounded-xl bg-card/90"><MoreMenu type="post" id={post.id} mine={post.mine} person={post.mine ? undefined : post.author} onGone={onGone}
          extra={post.mine ? [] : pets.filter((p) => p.mine && p.kind === "pet").map((p) => ({ label: `Remove ${p.name}'s tag`, icon: <TagIcon size={20} />, onClick: async () => { try { await api("untag", { p_post: post.id, p_pet: p.id }); setPets(pets.filter((x) => x.id !== p.id)); toast(`${p.name}'s tag was removed.`); } catch (e) { oops(e); } } }))} /></span>}
      </div>
      {post.caption && <p className={`mt-3.5 [overflow-wrap:anywhere] whitespace-pre-line ${short ? "font-head text-[21px] leading-[1.2] font-semibold tracking-[-.02em] text-pretty" : "text-[17px]"} ${long && !more ? "line-clamp-3" : ""}`}>{post.caption}</p>}
      {long && !more && <button className="link min-h-9 text-[15px]" onClick={() => setMore(true)}>Read more</button>}
      <div className="mt-2.5 -mr-2 flex items-center">
        {user ? <Link href={`/u/?id=${post.author.id}`} className="flex min-w-0 flex-1 items-center gap-2.5 rounded-xl">{who}</Link> : <div className="flex min-w-0 flex-1 items-center gap-2.5">{who}</div>}
        <button onClick={like} aria-pressed={liked} aria-label={`Like, ${count(likes, "like")}`} className={act}><Heart aria-hidden className={`transition-transform ${liked ? "scale-110 fill-rose text-rose" : ""}`} />{likes || ""}</button>
        <Link href={`/post/?id=${post.id}#comments`} aria-label={`Comments, ${post.comments}`} className={act}><MessageCircle aria-hidden />{post.comments || ""}</Link>
        <button onClick={() => share(`/post/?id=${post.id}`, names ? `${names} on Pawsitivity` : "Pawsitivity")} aria-label="Share" className={act}><Share2 aria-hidden size={21} /></button>
      </div>
    </article>
  );
}

const Menu = dynamic(() => import("./Menu").then((m) => m.Menu), { ssr: false, loading: () => <Dots busy /> });
export const ReportSheet = dynamic(() => import("./Menu").then((m) => m.ReportSheet), { ssr: false });
const Dots = ({ busy, onClick }: { busy?: boolean; onClick?: () => void }) => <button aria-label="More options" aria-haspopup="menu" aria-busy={busy} onClick={onClick} className="icon-btn"><Ellipsis aria-hidden /></button>;

export type MenuProps = { type: "post" | "pet" | "user" | "listing"; id: string; mine: boolean; person?: { id: string; name: string }; onGone?: () => void; extra?: { label: string; icon: React.ReactNode; onClick: () => void }[] };
/** The three dots. The menu itself is fetched on the first tap. */
export function MoreMenu(p: MenuProps) {
  const [on, setOn] = useState(false);
  return on ? <Menu {...p} /> : <Dots onClick={() => setOn(true)} />;
}
