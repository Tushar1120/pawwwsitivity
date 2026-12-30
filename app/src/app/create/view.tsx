"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Camera, Check, Plus, Search, X } from "lucide-react";
import { Button } from "@astryxdesign/core/Button";
import { SegmentedControl, SegmentedControlItem } from "@astryxdesign/core/SegmentedControl";
import { Spinner } from "@astryxdesign/core/Spinner";
import { Members } from "@/components/Shell";
import { Form, SelectF, TextF } from "@/components/form";
import { Loading, PageHead, PetPic, Pic, Problem } from "@/components/ui";
import { api, uploadPhoto } from "@/lib/api";
import { useLoad, useMe } from "@/lib/me";
import type { PetCard, Species } from "@/lib/types";
import { SPECIES } from "@/lib/words";

export default function View() { return <Members what="post photos"><Create /></Members>; }

type Option = PetCard & { owner?: string | null };
function Create() {
  const { refresh, toast, oops } = useMe();
  const router = useRouter();
  const start = useSearchParams().get("pet");
  const [photos, setPhotos] = useState<string[]>([]);
  const [busy, setBusy] = useState(0);
  const [tags, setTags] = useState<Option[]>([]);
  const [q, setQ] = useState(""); const [find, setFind] = useState("");
  const [caption, setCaption] = useState("");
  const [adding, setAdding] = useState(false);
  const file = useRef<HTMLInputElement>(null);
  const { data: options, error, reload } = useLoad(() => api<Option[]>("tag_options", { p_q: find || null }), [find]);
  useEffect(() => { const t = setTimeout(() => setFind(q.trim()), 300); return () => clearTimeout(t); }, [q]);
  const used = useRef(false);
  useEffect(() => { if (start && options && !used.current) { used.current = true; const p = options.find((o) => o.id === start); if (p) setTags([p]); else api<Option | null>("pet", { p_id: start }).then((x) => x && setTags([x])).catch(() => {}); } }, [start, options]);
  const toggle = (p: Option) => setTags((t) => (t.some((x) => x.id === p.id) ? t.filter((x) => x.id !== p.id) : [...t, p].slice(0, 10)));

  const add = async (files: File[]) => {
    const room = 4 - photos.length - busy; const take = files.slice(0, room);
    if (files.length > room) toast("A post can have 4 photos. The rest were left out.");
    setBusy((b) => b + take.length);
    for (const f of take) { try { const p = await uploadPhoto(f); setPhotos((x) => [...x, p]); } catch (e) { oops(e); } setBusy((b) => b - 1); }
  };
  const empty = !photos.length && !busy;
  return (
    <><PageHead title="New post" />
      <Form button="Post" sticky guard disabled={busy > 0} check={() => ({ photos: !photos.length && "Add at least one photo", tags: !tags.length && "Tag at least one animal" })}
        onSend={async () => { await api("create_post", { p_caption: caption, p_photos: photos, p_pets: tags.map((t) => t.id) }); await refresh(); toast("Posted."); router.push("/"); }}>
        <Need name="photos" ok={!!photos.length}>
          <input ref={file} type="file" accept="image/*" multiple className="hidden" aria-label="Photos" onChange={(e) => { const f = [...(e.target.files ?? [])]; e.target.value = ""; add(f); }} />
          {empty ? <button type="button" onClick={() => file.current?.click()} onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); add([...e.dataTransfer.files].filter((f) => f.type.startsWith("image/"))); }} className="grid aspect-[4/3] w-full place-content-center justify-items-center gap-1 rounded-3xl border-2 border-dashed border-rose bg-card text-center transition-colors hover:bg-petal/60"><span className="mb-1 grid size-16 place-items-center rounded-2xl bg-petal text-berry"><Camera size={30} aria-hidden /></span><b className="font-head text-[24px] font-bold">Add photos</b><span className="note">Up to 4</span></button>
            : <ul className="grid grid-cols-2 gap-2">
              {photos.map((p, i) => <li key={p} className="relative aspect-square overflow-hidden rounded-2xl bg-petal"><Pic path={p} alt={`Chosen photo ${i + 1}`} fallback={null} />{i === 0 && photos.length > 1 && <span className="chip absolute bottom-2 left-2 bg-ink/75 text-white">Shown first</span>}<button type="button" aria-label={`Remove photo ${i + 1}`} onClick={() => setPhotos(photos.filter((x) => x !== p))} className="absolute top-2 right-2 grid size-9 place-items-center rounded-lg bg-card/90 after:absolute after:-inset-2 hover:bg-card"><X size={20} aria-hidden /></button></li>)}
              {Array.from({ length: busy }, (_, i) => <li key={`b${i}`} role="status" className="grid aspect-square place-content-center justify-items-center gap-2 rounded-2xl bg-petal text-soft"><Spinner size="md" />Uploading…</li>)}
              {photos.length + busy < 4 && <li><button type="button" onClick={() => file.current?.click()} className="grid aspect-square w-full place-content-center justify-items-center gap-1 rounded-3xl border-2 border-dashed border-rose bg-card font-semibold text-berry hover:bg-petal/60"><Plus size={26} aria-hidden />Add more</button></li>}</ul>}
        </Need>
        <Need name="tags" ok={!!tags.length}><h2 className="h-sec">Who is in the photo?</h2><p className="note mb-3">Their profile collects every photo they are in.</p>
          {!!tags.length && <div className="mb-3 flex flex-wrap gap-2">{tags.map((t) => <button type="button" key={t.id} onClick={() => toggle(t)} aria-label={`Remove tag ${t.name}`} className={`tag min-h-11 ${t.kind === "street" ? "tag-street" : ""}`}>{t.name}<X size={16} aria-hidden /></button>)}</div>}
          <TextF name="find" hidden type="search" label="Find an animal" placeholder="Search Bruno, Sheru…" value={q} onChange={setQ} onEnter={() => {}} />
          {error ? <Problem text={error} retry={reload} /> : !options ? <Loading as="rows" />
            : <ul className="mt-2 max-h-[19rem] overflow-y-auto overscroll-contain px-2">{options.map((o) => { const on = tags.some((t) => t.id === o.id); return <li key={o.id}><button type="button" aria-pressed={on} onClick={() => toggle(o)} className="row w-[calc(100%+1rem)] py-2 text-left"><PetPic pet={o} className="h-[52px] w-[42px]" /><span className="min-w-0 flex-1"><b className="block truncate font-semibold">{o.name}</b><span className="note block truncate">{o.kind === "street" ? `Street friend, ${o.area}` : o.mine ? "Your pet" : `With ${o.owner ?? "their family"}`}</span></span><span aria-hidden className={`grid size-6 shrink-0 place-items-center rounded-lg border-2 ${on ? "border-berry bg-berry text-white" : "border-line"}`}>{on && <Check size={16} strokeWidth={3} />}</span></button></li>; })}</ul>}
          {options?.length === 0 && <p className="flex items-center gap-2 py-3 text-soft"><Search size={18} aria-hidden />Nobody by that name yet.</p>}
          {adding ? <NewTag name={q} onClose={() => setAdding(false)} onDone={(p) => { toggle(p); setAdding(false); setQ(""); reload(); }} /> : <div className="mt-2"><Button icon={<Plus size={20} aria-hidden />} label={q.trim() ? `Make a new tag for “${q.trim()}”` : "Make a new tag"} onClick={() => setAdding(true)} /></div>}
        </Need>
        <TextF name="caption" label="Caption" optional rows={3} max={1000} placeholder="What were they up to?" value={caption} onChange={setCaption} />
        <p className="note">Everyone can see this post, including guests. We remove hidden location data from your photos.</p>
      </Form></>
  );
}

/** A part of the form that is not a normal input but still has to be filled. */
function Need({ name, ok, children }: { name: string; ok: boolean; children: React.ReactNode }) {
  const [show, setShow] = useState(false);
  const ref = useRef<HTMLElement>(null);
  useEffect(() => { const f = ref.current?.closest("form"); const s = () => setShow(true); f?.addEventListener("submit", s, true); return () => f?.removeEventListener("submit", s, true); }, []);
  return <section ref={ref} data-f={name}>{show && !ok && <p role="alert" className="mb-2 font-semibold text-rose">{name === "photos" ? "Add at least one photo." : "Tag at least one animal. If they are new, make a tag."}</p>}{children}</section>;
}

function NewTag({ name: n0, onDone, onClose }: { name: string; onDone: (p: Option) => void; onClose: () => void }) {
  const { oops } = useMe();
  const [name, setName] = useState(n0.trim()); const [species, setSpecies] = useState<Species>("dog"); const [kind, setKind] = useState<"street" | "pet">("street"); const [busy, setBusy] = useState(false);
  const save = async () => {
    if (!name.trim()) return oops(new Error("Give them a name first.")); setBusy(true);
    try { const id = await api<string>("save_pet", { p: { kind, name, species } }); onDone({ id, name: name.trim(), kind, species, breed: null, photo: null, mine: true, area: null }); }
    catch (e) { oops(e); setBusy(false); }
  };
  return (
    <div className="mt-3 grid animate-rise gap-4 rounded-2xl bg-petal p-4"><h3 className="text-[19px]">New tag</h3>
      <SegmentedControl label="Whose animal" layout="fill" value={kind} onChange={(v) => setKind(v as "street" | "pet")}><SegmentedControlItem value="street" label="Street friend" /><SegmentedControlItem value="pet" label="My pet" /></SegmentedControl>
      <TextF name="tagname" label="Name" focus max={40} value={name} onChange={setName} onEnter={save} />
      <SelectF name="species" label="Animal" value={species} onChange={(v) => setSpecies(v as Species)} options={Object.entries(SPECIES).map(([value, v]) => ({ value, label: v.one }))} />
      <p className="note">People who follow you will see that you added a new animal.</p>
      <div className="flex gap-2"><Button variant="primary" label="Add tag" isLoading={busy} onClick={save} /><Button variant="ghost" label="Cancel" onClick={onClose} /></div></div>
  );
}
