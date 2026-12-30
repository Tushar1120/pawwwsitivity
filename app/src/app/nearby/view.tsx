"use client";
import { useState } from "react";
import { Bone, LocateFixed, Plus, Soup } from "lucide-react";
import { Button } from "@astryxdesign/core/Button";
import { Tab, TabList } from "@astryxdesign/core/TabList";
import { ToggleButton } from "@astryxdesign/core/ToggleButton";
import { counted, listed, summary } from "@/components/Home";
import { ListingRow } from "@/components/ListingRow";
import { ReportSheet } from "@/components/PostCard";
import { Members } from "@/components/Shell";
import { AreaF, Form, Sheet, TextF } from "@/components/form";
import { Empty, Loading, PageHead, PersonRow, PetGrid, Problem, Section } from "@/components/ui";
import { api } from "@/lib/api";
import { useLoad, useMe, useParam } from "@/lib/me";
import type { Area, Listing, Near } from "@/lib/types";
import { ago, KINDS } from "@/lib/words";

const TABS = [["animals", "Animals"], ["people", "People"], ["places", "Vets & shops"], ["spots", "Feeding"]] as const;

export default function View() { return <Members what="see what is nearby"><Nearby /></Members>; }
function Nearby() {
  const { user, toast, oops, refresh } = useMe();
  const [areaQ, setAreaQ] = useParam("area", String(user!.area_id));
  const area = +areaQ || user!.area_id;
  const [tab, setTab] = useParam("show", "animals");
  const [kindQ, setKind] = useParam("kind", "");
  const kind = (kindQ in KINDS ? kindQ : null) as Listing["kind"] | null;
  const [adding, setAdding] = useState(false); const [rep, setRep] = useState<string | null>(null); const [busy, setBusy] = useState(false);
  const areas = useLoad(() => api<Area[]>("areas"), []);
  const { data: n, error, reload } = useLoad(() => api<Near>("nearby", { p_area: area }), [area]);
  const places = useLoad(() => api<Listing[]>("listings", { p_kind: kind, p_area: null }), [kind]);

  const locate = () => {
    if (!navigator.geolocation) return oops(new Error("This browser cannot share a location."));
    setBusy(true);
    navigator.geolocation.getCurrentPosition(async (p) => {
      // Rounded to about 100 m here, before anything is sent.
      const r = (v: number) => Math.round(v * 1000) / 1000;
      try { await api("set_location", { p_lat: r(p.coords.latitude), p_lng: r(p.coords.longitude) }); await Promise.all([reload(), refresh()]); } catch (e) { oops(e); }
      setBusy(false);
    }, () => { setBusy(false); oops(new Error("Location is off for this site. You can allow it in your browser settings.")); }, { timeout: 15000, maximumAge: 300000 });
  };
  const here = n ? summary(n) : "";
  const local = places.data?.filter((l) => l.area_id === area) ?? [], other = places.data?.filter((l) => l.area_id !== area) ?? [];
  const stale = !!n && n.area_id !== area;

  return (
    <><PageHead title="Nearby" />
      <div className="max-w-md"><AreaF hidden areas={areas.data ?? []} value={area} onChange={(v) => setAreaQ(String(v))} /></div>
      {error ? <Problem text={error} retry={reload} /> : !n ? <div className="mt-5"><Loading as="grid" /></div> : <div aria-busy={stale} className={`transition-opacity ${stale ? "opacity-50" : ""}`}>
        <section className="mt-4 grid gap-x-10 gap-y-3 rounded-3xl bg-blush p-6 md:grid-cols-[1.2fr_1fr] md:items-end md:p-8"><p className="font-head text-[clamp(1.75rem,4.4vw,2.9rem)] leading-[1.04] font-bold tracking-[-.025em] text-balance">{here ? `${here[0].toUpperCase()}${here.slice(1)} in ${n.area}` : `Nobody in ${n.area} yet`}</p>
          {n.has_location ? <p>{n.around ? `Within about 1 km of you: ${listed(counted(n.around))}.` : "No other pets within about 1 km of you yet."} <button className="link min-h-11" disabled={busy} onClick={locate}>{busy ? "Finding you…" : "Update my location"}</button></p>
            : <div><p className="mb-4">Want to know how many live within 1 km of you? Your location is rounded to about 100&nbsp;m and is never shown to anyone.</p><Button variant="primary" icon={<LocateFixed size={20} aria-hidden />} label="Use my location" isLoading={busy} onClick={locate} /></div>}</section>
        <div className="-mx-4 my-6 sm:mx-0"><TabList value={tab} onChange={setTab} hasDivider edge="bleed" aria-label="What to show">{TABS.map(([k, l]) => <Tab key={k} value={k} label={l} panelId="near-panel" />)}</TabList></div>
        <div id="near-panel">
          {tab === "animals" && (n.pets.length + n.street.length ? <div className="grid gap-12">
            {!!n.street.length && <Section title="Street friends" action={{ href: "/pet/edit/?kind=street", label: "Add one" }}><PetGrid pets={n.street} /></Section>}
            {!!n.pets.length && <Section title="Pets"><PetGrid pets={n.pets} /></Section>}</div>
            : <Empty title={`No animals in ${n.area} yet`}><p className="mb-4">Know a dog or cat here? Add the first one.</p><Button href="/pet/edit/?kind=street" variant="primary" label="Add a street friend" /></Empty>)}
          {tab === "people" && (n.people.length ? <div className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">{n.people.map((p) => <PersonRow key={p.id} p={p} />)}</div> : <Empty title={`No other members in ${n.area} yet`}><p>Know someone here who loves animals? Tell them about Pawsitivity.</p></Empty>)}
          {tab === "places" && <>
            <div role="group" aria-label="Kind of place" className="strip mb-3 gap-2"><ToggleButton size="sm" label="All" isPressed={!kind} onPressedChange={() => setKind("")} />{(Object.keys(KINDS) as Listing["kind"][]).map((k) => <ToggleButton size="sm" key={k} label={KINDS[k]} isPressed={kind === k} onPressedChange={() => setKind(k)} />)}</div>
            {places.error ? <Problem text={places.error} retry={places.reload} /> : !places.data ? <Loading as="rows" /> : <>
              <div className="grid gap-3 md:grid-cols-2">{local.map((l) => <ListingRow key={l.id} l={l} />)}</div>{!local.length && <p className="py-3 text-soft">None in {n.area} yet.</p>}
              {!!other.length && <><h2 className="h-sec mt-7 mb-1">In other areas</h2><div className="mt-3 grid gap-3 md:grid-cols-2">{other.map((l) => <ListingRow key={l.id} l={l} />)}</div></>}</>}
            <div className="mt-6 border-t border-line pt-5"><p className="mb-3">Run a clinic or shop, or look after pets? A listing is free.</p><Button href="/place/edit/" icon={<Plus size={20} aria-hidden />} label="Add your listing" /></div></>}
          {tab === "spots" && <>
            {n.spots.length ? <ul className="grid gap-3 md:grid-cols-2 md:gap-4">{n.spots.map((s) => { const fresh = s.filled_at && Date.now() - Date.parse(s.filled_at) < 12 * 36e5; return <li key={s.id} className="panel"><div className="flex gap-3.5"><span aria-hidden className={`grid size-12 shrink-0 place-items-center rounded-xl ${fresh ? "bg-ink text-paper" : "bg-marigold text-ink"}`}>{fresh ? <Soup /> : <Bone />}</span><div className="min-w-0 flex-1"><h2 className="text-[19px] [overflow-wrap:anywhere]">{s.landmark}</h2>{s.note && <p>{s.note}</p>}
              <p className="note">{s.status === "pending" ? "Being checked. Only you can see this." : s.filled_at ? `Last filled ${ago(s.filled_at)}` : "Not filled yet"}</p></div></div>
              {s.status === "approved" && <div className="mt-3 flex gap-2"><Button variant={fresh ? "secondary" : "primary"} label="I filled it now" clickAction={async () => { try { await api("fill_spot", { p_id: s.id }); await reload(); toast("Thank you for feeding them."); } catch (e) { oops(e); } }} /><Button variant="ghost" label="Report" onClick={() => setRep(s.id)} /></div>}</li>; })}</ul>
              : <Empty title={`No feeding spots in ${n.area} yet`}><p>A feeding spot is a bowl or place where people leave food and water for street animals.</p></Empty>}
            <div className="mt-4 flex justify-center"><Button icon={<Plus size={20} aria-hidden />} label="Add a feeding spot" onClick={() => setAdding(true)} /></div></>}
        </div></div>}
      {adding && n && <AddSpot area={n.area_id} name={n.area} onClose={() => setAdding(false)} onDone={() => { setAdding(false); reload(); toast("Sent. An admin will check it first."); }} />}
      {rep && <ReportSheet type="spot" id={rep} onClose={() => setRep(null)} />}</>
  );
}
function AddSpot({ area, name, onClose, onDone }: { area: number; name: string; onClose: () => void; onDone: () => void }) {
  const [a, setA] = useState(""); const [b, setB] = useState("");
  return <Sheet title={`Feeding spot in ${name}`} onClose={onClose}><Form button="Send for checking" check={() => ({ where: a.trim().length < 3 && "Name a public landmark, like a temple or park gate" })} onSend={async () => { await api("add_spot", { p_area: area, p_landmark: a, p_note: b }); onDone(); }}>
    <TextF name="where" label="Where is it?" hint="Use a public landmark. Do not write anyone's house number." max={100} value={a} onChange={setA} />
    <TextF name="what" label="What is kept there?" optional max={200} value={b} onChange={setB} /></Form></Sheet>;
}
