"use client";
import { useState } from "react";
import { Copy } from "lucide-react";
import { Button } from "@astryxdesign/core/Button";
import { Switch } from "@astryxdesign/core/Switch";
import { Tab, TabList } from "@astryxdesign/core/TabList";
import { Members } from "@/components/Shell";
import { CheckF, Confirm, Form, Sheet, TextF } from "@/components/form";
import { Empty, Loading, PageHead, Pic, Problem, Section } from "@/components/ui";
import { api } from "@/lib/api";
import { useLoad, useMe, useParam } from "@/lib/me";
import { ago, count, KINDS } from "@/lib/words";
type A = { invite_required: boolean; members: number; new_week: number; today: number; pets: number; street: number; posts: number; posts_week: number; days: { day: string; n: number }[]; areas: { name: string; n: number }[];
  invites: { id: string; code: string; email: string | null; used: number; max_uses: number; lifetime: boolean; active: boolean; note: string | null }[];
  listings: { id: string; kind: keyof typeof KINDS; name: string; about: string | null; services: string[]; address: string | null; phone: string; area: string; owner: string }[];
  spots: { id: string; landmark: string; note: string | null; area: string }[];
  reports: { type: string; id: string; n: number; reasons: string[]; at: string; preview: { text: string; photo?: string | null; by?: string } | null }[] };
export default function View() { return <Members what="open admin"><Admin /></Members>; }
const short = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
function Admin() {
  const { user, toast, oops } = useMe();
  const { data: a, error, reload } = useLoad(async () => (user!.is_admin ? api<A>("admin_home") : null), []);
  const [tab, setTab] = useParam("tab", "check"); const [ok, setOk] = useState<A["listings"][0] | null>(null); const [ban, setBan] = useState<A["reports"][0] | null>(null); const [note, setNote] = useState("");
  const [inv, setInv] = useState({ email: "", uses: "50", lifetime: false, note: "" }); const [area, setArea] = useState("");
  const head = <PageHead title="Admin" back />;
  if (error) return <>{head}<Problem text={error} retry={reload} /></>;
  if (a === undefined) return <>{head}<Loading as="rows" /></>;
  if (a === null) return <>{head}<Empty title="This page is for admins" /></>;
  const act = async (t: string, id: string, action: string, n?: string) => { try { await api("admin_act", { p_type: t, p_id: id, p_action: action, p_note: n ?? null }); await reload(); toast("Done."); return true; } catch (e) { oops(e); return false; } };
  const waiting = a.reports.length + a.listings.length + a.spots.length; const top = Math.max(1, ...a.days.map((d) => d.n)); const most = Math.max(1, ...a.areas.map((x) => x.n));
  const copy = async (c: string) => { try { await navigator.clipboard.writeText(`${location.origin}/join/?invite=${c}`); toast("Invite link copied."); } catch { toast(`Code: ${c}`); } };
  return (
    <>{head}<div className="-mx-4 mb-6 sm:mx-0"><TabList value={tab} onChange={setTab} hasDivider edge="bleed" aria-label="Admin parts"><Tab value="check" label={waiting ? `To check (${waiting})` : "To check"} /><Tab value="invites" label="Invites" /><Tab value="numbers" label="Numbers" /></TabList></div>
      {tab === "check" && <div className="grid gap-9">{!waiting && <Empty title="Nothing to check" />}
        {!!a.reports.length && <Section title="Reports"><ul className="grid gap-3">{a.reports.map((r) => <li key={r.type + r.id} className="panel"><p className="note">{r.type[0].toUpperCase() + r.type.slice(1)}, {count(r.n, "report")}, {ago(r.at)}</p>
          <div className="my-2 flex gap-3">{r.preview?.photo && <span className="size-24 shrink-0 overflow-hidden rounded-xl bg-petal"><Pic path={r.preview.photo} alt="Reported photo" fallback={null} /></span>}<p className="min-w-0 [overflow-wrap:anywhere]">{r.preview ? <>{r.preview.by && <b className="font-semibold">{r.preview.by}: </b>}{r.preview.text}</> : "Already deleted by its owner."}</p></div>
          <ul className="mb-4 list-disc pl-5">{r.reasons.map((x) => <li key={x}>{x}</li>)}</ul>
          <div className="flex flex-wrap gap-2"><Button variant="destructive" label={r.type === "user" ? "Suspend person" : "Remove"} clickAction={async () => { if (r.type === "user") setBan(r); else await act(`report:${r.type}`, r.id, "remove"); }} /><Button label="Keep it" clickAction={async () => { await act(`report:${r.type}`, r.id, "dismiss"); }} /></div></li>)}</ul></Section>}
        {!!a.listings.length && <Section title="Listings"><ul className="grid gap-3">{a.listings.map((l) => <li key={l.id} className="panel"><h3 className="text-[19px]">{l.name}</h3><p className="text-soft">{KINDS[l.kind]}, {l.area}, added by {l.owner}</p><p><a className="link" href={`tel:+91${l.phone}`}>{l.phone}</a> {l.address}</p>{l.about && <p className="[overflow-wrap:anywhere]">{l.about}</p>}<p className="note">{l.services.join(", ")}</p>
          <div className="mt-4 flex flex-wrap gap-2"><Button variant="primary" label="Approve" onClick={() => { setNote(""); setOk(l); }} /><Button label="Reject" clickAction={async () => { await act("listing", l.id, "rejected"); }} /></div></li>)}</ul></Section>}
        {!!a.spots.length && <Section title="Feeding spots"><ul className="grid gap-3">{a.spots.map((s) => <li key={s.id} className="panel"><h3 className="text-[19px]">{s.landmark}</h3><p className="text-soft">{s.area}</p>{s.note && <p>{s.note}</p>}<div className="mt-4 flex gap-2"><Button variant="primary" label="Approve" clickAction={async () => { await act("spot", s.id, "approved"); }} /><Button label="Reject" clickAction={async () => { await act("spot", s.id, "rejected"); }} /></div></li>)}</ul></Section>}</div>}
      {tab === "invites" && <div className="grid gap-9">
        <Switch label="People need an invite code to join" description="Turn this off when you are ready for everyone." labelPosition="start" labelSpacing="spread" width="100%" value={a.invite_required} changeAction={async (v: boolean) => { await act("invite_required", "all", v ? "on" : "off"); }} />
        <section className="panel"><h2 className="h-sec mb-4">New code</h2><Form button="Make code and copy link" check={() => ({ email: !!inv.email && !/^\S+@\S+\.\S+$/.test(inv.email) && "This does not look like an email address", uses: !inv.email && !(+inv.uses >= 1 && +inv.uses <= 1000 && Number.isInteger(+inv.uses)) && "Use a number from 1 to 1000" })} onSend={async () => { const c = await api<string>("admin_invite", { p_email: inv.email || null, p_uses: +inv.uses || 1, p_lifetime: inv.lifetime, p_note: inv.note }); setInv({ ...inv, email: "", note: "" }); await reload(); await copy(c); }}>
          <TextF name="email" type="email" optional label="For one email only" hint="Leave empty for a code anyone can use." value={inv.email} onChange={(email) => setInv({ ...inv, email })} />
          {!inv.email && <TextF name="uses" label="How many people can use it" inputMode="numeric" value={inv.uses} onChange={(uses) => setInv({ ...inv, uses })} />}
          <TextF name="note" label="Note for yourself" optional max={100} value={inv.note} onChange={(note) => setInv({ ...inv, note })} />
          <CheckF name="lifetime" label="Free for life, even after the first 50" value={inv.lifetime} onChange={(lifetime) => setInv({ ...inv, lifetime })} /></Form></section>
        <Section title="Codes"><ul>{a.invites.map((i) => <li key={i.id} className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-line py-3 last:border-0"><span className="min-w-0 flex-1 basis-48"><b className={`text-[17px] font-semibold tracking-wider ${i.active ? "" : "text-soft line-through"}`}>{i.code}</b><span className="note block [overflow-wrap:anywhere]">{[`${i.used} of ${i.max_uses} used`, i.email, i.lifetime && "free for life", i.note].filter(Boolean).join(", ")}</span></span><Button size="sm" icon={<Copy size={16} aria-hidden />} label="Copy link" onClick={() => copy(i.code)} /><Button size="sm" variant="ghost" label={i.active ? "Turn off" : "Turn on"} clickAction={async () => { await act("invite", i.id, i.active ? "off" : "on"); }} /></li>)}</ul></Section></div>}
      {tab === "numbers" && <div className="grid gap-9"><dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-b border-line pb-7 sm:grid-cols-3">{([["Members", a.members], ["New this week", a.new_week], ["Active today", a.today], ["Pets", a.pets], ["Street friends", a.street], ["Posts this week", a.posts_week]] as const).map(([l, n]) => <div key={l} className="flex flex-col-reverse"><dt className="text-soft">{l}</dt><dd className="font-head text-[34px] leading-none font-semibold tabular-nums">{n}</dd></div>)}</dl>
        <Section title="Active members, last 14 days"><ol className="flex h-44 items-end gap-1 border-b border-line">{a.days.map((d) => <li key={d.day} className="group flex h-full flex-1 flex-col items-center justify-end" title={`${short(d.day)}: ${d.n}`}><span className="sr-only">{short(d.day)}: {d.n}</span><span aria-hidden className="text-[13px] font-semibold tabular-nums">{d.n || ""}</span><span aria-hidden className="w-full max-w-7 rounded-t bg-berry transition-colors group-hover:bg-berry-dark" style={{ height: `${(d.n / top) * 80}%`, minHeight: d.n ? 3 : 0 }} /></li>)}</ol><p aria-hidden className="note mt-1.5 flex justify-between"><span>{a.days.length ? short(a.days[0].day) : ""}</span><span>{a.days.length ? short(a.days.at(-1)!.day) : ""}</span></p></Section>
        <Section title="Members by area"><ul className="grid gap-3">{a.areas.map((x) => <li key={x.name}><span className="flex justify-between"><span>{x.name}</span><b className="font-semibold tabular-nums">{x.n}</b></span><span aria-hidden className="mt-1 block h-2 rounded bg-berry" style={{ width: `${(x.n / most) * 100}%` }} /></li>)}</ul>
          <Form className="mt-7" button="Add area" check={() => ({ area: !area.trim() && "Type the area's name" })} onSend={async () => { if (await act("area", area, "add")) setArea(""); }}><TextF name="area" label="Add an area to the list" max={60} value={area} onChange={setArea} /></Form></Section></div>}
      {ok && <Sheet title={`Approve ${ok.name}`} onClose={() => setOk(null)}><Form button="Approve" check={() => ({ note: !note.trim() && "Write what you checked. Everyone will see it." })} onSend={async () => { if (await act("listing", ok.id, "approved", note)) setOk(null); }}><TextF name="note" label="What did you check?" hint="Everyone sees this. Write only what you really did." max={200} placeholder="Called the number and spoke to the clinic" value={note} onChange={setNote} /></Form></Sheet>}
      {ban && <Confirm title={`Suspend ${ban.preview?.text ?? "this person"}?`} text="They cannot use the app and everything they posted is hidden." button="Suspend" onClose={() => setBan(null)} onYes={async () => { if (await act("report:user", ban.id, "remove")) setBan(null); }} />}</>
  );
}
