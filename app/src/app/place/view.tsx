"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Clock, MapPin, MessageCircle, Pencil, Phone, PhoneCall, ShieldCheck } from "lucide-react";
import { Banner } from "@astryxdesign/core/Banner";
import { Button } from "@astryxdesign/core/Button";
import { KIND_ICON } from "@/components/ListingRow";
import { MoreMenu } from "@/components/PostCard";
import { Form, SelectF, Sheet, TextF } from "@/components/form";
import { Empty, Loading, PageHead, Pic, Problem, Section } from "@/components/ui";
import { api } from "@/lib/api";
import { useLoad, useMe } from "@/lib/me";
import type { Listing } from "@/lib/types";
import { ago, count, day, KINDS } from "@/lib/words";

const tel = (p: string) => `tel:+91${p.replace(/^0/, "")}`;
export default function View() {
  const id = useSearchParams().get("id") ?? "";
  const { me, user, asMember, toast, oops } = useMe();
  const { data: l, error, reload } = useLoad(async () => (me === undefined ? undefined : api<Listing | null>("listing", { p_id: id })), [id, me === undefined, user?.id]);
  const [ask, setAsk] = useState(false);
  const head = <PageHead title={l ? KINDS[l.kind] : "Listing"} back right={l && user && <MoreMenu type="listing" id={l.id} mine={l.mine} onGone={() => location.assign("/you/")} />} />;
  if (error) return <>{head}<Problem text={error} retry={reload} /></>;
  if (l === undefined) return <>{head}<Loading /></>;
  if (l === null) return <>{head}<Empty title="This listing is not available" /></>;
  const I = KIND_ICON[l.kind];
  return (
    <>{head}
      <div className="grid gap-8">
        <header>
          {l.photo && <div className="mb-5 aspect-video overflow-hidden rounded-3xl bg-petal"><Pic path={l.photo} eager alt={l.name} fallback={null} /></div>}
          <div className="flex items-center gap-4">{!l.photo && <span aria-hidden className="grid size-16 shrink-0 place-items-center rounded-2xl bg-marigold text-ink"><I size={30} /></span>}<div className="min-w-0"><p className="font-head text-[32px] leading-[1.05] font-bold tracking-[-.02em] [overflow-wrap:anywhere]">{l.name}</p><p className="text-soft">{l.area}</p></div></div>
          {l.status === "approved" ? <p className="mt-4 flex gap-2.5"><ShieldCheck aria-hidden className="shrink-0 text-berry" /><span><b className="font-semibold">Checked by us on {day(l.checked_at!)}.</b> {l.checked_note}</span></p>
            : <div className="mt-4"><Banner status={l.status === "pending" ? "warning" : "error"} title={l.status === "pending" ? "An admin is checking this listing" : "This listing was not approved"} description={l.status === "pending" ? "Only you can see it until then." : l.checked_note ?? "Please edit it and send it again."} /></div>}
          {l.mine ? <div className="mt-5 flex flex-wrap items-center gap-4"><Button href={`/place/edit/?id=${l.id}`} icon={<Pencil size={18} aria-hidden />} label="Edit listing" /><span className="text-soft">Opened {count(l.views ?? 0, "time")}</span></div>
            : <div className="mt-5 grid gap-2"><Button variant="primary" size="lg" width="100%" icon={<PhoneCall size={20} aria-hidden />} isDisabled={l.asked} label={l.asked ? "Call back requested" : "Ask for a call back"} onClick={() => asMember("ask for a call back", () => setAsk(true))} />
              {l.phone && <div className="flex gap-2 *:flex-1"><Button href={tel(l.phone)} as={"a" as never} icon={<Phone size={20} aria-hidden />} label="Call" />{l.whatsapp && <Button href={`https://wa.me/91${l.phone}`} as={"a" as never} target="_blank" rel="noopener noreferrer" icon={<MessageCircle size={20} aria-hidden />} label="WhatsApp" />}</div>}
              {l.kind === "vet" && <p className="note mt-1">In an emergency, call the clinic directly. Do not wait for a call back.</p>}</div>}
        </header>
        {(l.hours || l.address) && <dl className="grid gap-4 border-y border-line py-5">{l.hours && <div><dt className="note flex items-center gap-3"><Clock aria-hidden className="text-berry" size={20} />Open</dt><dd className="pl-8">{l.hours}</dd></div>}{l.address && <div><dt className="note flex items-center gap-3"><MapPin aria-hidden className="text-berry" size={20} />Address</dt><dd className="pl-8">{l.address}, {l.area}</dd></div>}</dl>}
        {!!l.services.length && <Section title="Services"><ul className="flex flex-wrap gap-2">{l.services.map((s) => <li key={s} className="rounded-xl bg-petal px-3.5 py-1.5 font-medium">{s}</li>)}</ul></Section>}
        {l.about && <Section title="About"><p className="[overflow-wrap:anywhere] whitespace-pre-line">{l.about}</p></Section>}
        {l.mine && <Section title="Call-back requests">{!l.enquiries?.length && <p className="text-soft">No requests yet. They will appear here and in Activity.</p>}
          <ul className="grid gap-3">{l.enquiries?.map((e) => <li key={e.id} className="panel"><div className="flex justify-between gap-3"><b className="font-semibold">{e.from.name}</b><span className="note">{ago(e.at)}</span></div>{e.pet && <p className="text-soft">About <Link className="link" href={`/pet/?id=${e.pet.id}`}>{e.pet.name}</Link></p>}<p className="my-3 [overflow-wrap:anywhere]">{e.message}</p>
            <div className="flex flex-wrap items-center gap-2"><Button variant={e.status === "new" ? "primary" : "secondary"} href={tel(e.phone)} as={"a" as never} icon={<Phone size={20} aria-hidden />} label={e.phone} />{e.status === "new" ? <Button label="Mark as answered" clickAction={async () => { try { await api("answer_enquiry", { p_id: e.id }); await reload(); } catch (x) { oops(x); } }} /> : <span className="chip bg-petal text-berry-dark">Answered</span>}</div></li>)}</ul></Section>}
      </div>
      {ask && user && <Ask l={l} onClose={() => setAsk(false)} onDone={() => { setAsk(false); toast("Request sent. They will call you."); reload(); }} />}</>
  );
}
function Ask({ l, onClose, onDone }: { l: Listing; onClose: () => void; onDone: () => void }) {
  const { user } = useMe();
  const [m, setM] = useState(""); const [ph, setPh] = useState(""); const [pet, setPet] = useState(user!.pets[0]?.id ?? "other");
  return <Sheet title="Ask for a call back" onClose={onClose}><Form button="Send request" check={() => ({ need: !m.trim() && "Tell them in a line what you need", phone: ph.replace(/\D/g, "").length < 10 && "Enter your 10-digit phone number" })} onSend={async () => { await api("enquire", { p_listing: l.id, p_message: m, p_phone: ph, p_pet: pet === "other" ? null : pet }); onDone(); }}>
    {!!user!.pets.length && <SelectF name="pet" label="Which pet?" value={pet} onChange={setPet} options={[...user!.pets.map((p) => ({ value: p.id, label: p.name })), { value: "other", label: "Another animal" }]} />}
    <TextF name="need" label="What do you need?" rows={3} max={500} value={m} onChange={setM} />
    <TextF name="phone" label="Your phone number" hint={`Only ${l.name} will see it.`} type="tel" inputMode="tel" autoComplete="tel" value={ph} onChange={setPh} /></Form></Sheet>;
}
