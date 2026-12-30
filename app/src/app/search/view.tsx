"use client";
import { useEffect, useState } from "react";
import { ListingRow } from "@/components/ListingRow";
import { Members } from "@/components/Shell";
import { TextF } from "@/components/form";
import { Empty, Loading, PageHead, PersonRow, PetGrid, Problem, Section } from "@/components/ui";
import { api } from "@/lib/api";
import { useLoad, useParam } from "@/lib/me";
import type { Listing, Person, PetCard } from "@/lib/types";
type R = { pets: PetCard[]; people: Person[]; listings: Listing[] };
const TRY = ["Indie", "Labrador", "Persian", "Vaccination", "Grooming", "Boarding"];
export default function View() { return <Members what="search"><Search /></Members>; }
function Search() {
  const [find, setFind] = useParam("q", "");
  const [q, setQ] = useState(find);
  useEffect(() => { const t = setTimeout(() => setFind(q.trim()), 300); return () => clearTimeout(t); }, [q, setFind]);
  const { data: r, error, reload } = useLoad(async () => (find ? api<R>("search", { p_q: find }) : null), [find]);
  return (
    <><PageHead title="Search" back /><TextF name="q" hidden type="search" label="Search" focus max={60} placeholder="Name, breed or service…" value={q} onChange={setQ} />
      {!q && <div className="mt-6"><h2 className="h-sec mb-3">Try one of these</h2><div className="flex flex-wrap gap-2">{TRY.map((t) => <button key={t} className="min-h-11 rounded-[14px] bg-petal px-4 font-medium transition-colors hover:bg-blush" onClick={() => setQ(t)}>{t}</button>)}</div></div>}
      <div className="mt-7 grid gap-9" aria-live="polite">{error ? <Problem text={error} retry={reload} /> : find && !r ? <Loading as="rows" /> : r && (
        !r.pets.length && !r.people.length && !r.listings.length ? <Empty title={`Nothing found for “${find}”`}><p>Try a shorter word, or the breed instead of the name.</p></Empty> : <>
          {!!r.pets.length && <Section title="Animals"><PetGrid pets={r.pets} /></Section>}
          {!!r.people.length && <Section title="People">{r.people.map((p) => <PersonRow key={p.id} p={p} />)}</Section>}
          {!!r.listings.length && <Section title="Vets, shops and caretakers"><div className="grid gap-3 md:grid-cols-2">{r.listings.map((l) => <ListingRow key={l.id} l={l} />)}</div></Section>}</>)}</div></>
  );
}
