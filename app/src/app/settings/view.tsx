"use client";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@astryxdesign/core/Button";
import { Switch } from "@astryxdesign/core/Switch";
import { Members } from "@/components/Shell";
import { AreaF, Confirm, Form, PhotoField, SelectF, TextF } from "@/components/form";
import { PageHead, Problem } from "@/components/ui";
import { api, signOut } from "@/lib/api";
import { useLoad, useMe } from "@/lib/me";
import type { Area, Role } from "@/lib/types";
import { ROLES } from "@/lib/words";
export default function View() { return <Members what="change settings"><Settings /></Members>; }
function Settings() {
  const me = useMe(); const user = me.user!; const { refresh, toast, oops } = me;
  const [f, setF] = useState({ name: user.name, bio: user.bio ?? "", photo: user.photo, area_id: user.area_id as number | null, role: user.role });
  const [del, setDel] = useState(false);
  const areas = useLoad(() => api<Area[]>("areas"), []); const blocks = useLoad(() => api<{ id: string; name: string }[]>("my_blocks"), []);
  const run = async (fn: () => Promise<unknown>, ok: string) => { try { await fn(); await refresh(); toast(ok); } catch (e) { oops(e); } };
  const part = "border-t border-line pt-7";
  return (
    <><PageHead title="Settings" back />{areas.error && <Problem text={areas.error} retry={areas.reload} />}
      <div className="grid gap-8">
        <Form button="Save profile" guard check={() => ({ name: !f.name.trim() && "Your name cannot be empty", area: !f.area_id && "Choose your area" })} onSend={async () => { await api("save_profile", { p: f }); await refresh(); toast("Saved."); }}>
          <PhotoField value={f.photo} onChange={(photo) => setF((x) => ({ ...x, photo }))} fallback={<span className="grid size-full place-items-center bg-blush font-head text-4xl font-bold text-rose">{f.name[0]?.toUpperCase()}</span>} />
          <TextF name="name" label="Name" max={60} autoComplete="name" value={f.name} onChange={(name) => setF({ ...f, name })} />
          <TextF name="bio" label="About you" optional rows={2} max={200} value={f.bio} onChange={(bio) => setF({ ...f, bio })} />
          <div className="grid gap-5 sm:grid-cols-2"><AreaF areas={areas.data ?? []} value={f.area_id} onChange={(area_id) => setF({ ...f, area_id })} />
            <SelectF name="role" label="I am here as" value={f.role} onChange={(v) => setF({ ...f, role: v as Role })} options={Object.entries(ROLES).map(([value, r]) => ({ value, label: r.title }))} /></div></Form>
        <section className={part}><h2 className="h-sec mb-4">Privacy</h2>
          <Switch label="Show me and my pets in Nearby" description="People see your area name only. Your posts stay public either way." labelPosition="start" labelSpacing="spread" width="100%" value={user.nearby_visible}
            changeAction={(v: boolean) => run(() => api("save_profile", { p: { nearby_visible: v } }), v ? "You are shown in Nearby." : "You are hidden from Nearby.")} />
          {user.has_location && <div className="mt-5 flex flex-wrap items-center justify-between gap-3"><p>We have a rounded location for you.</p><Button label="Delete my location" clickAction={() => run(() => api("set_location", { p_lat: null, p_lng: null }), "Your saved location was deleted.")} /></div>}</section>
        <section className={part}><h2 className="h-sec mb-2">Blocked people</h2>{blocks.error ? <Problem text={blocks.error} retry={blocks.reload} /> : !blocks.data?.length ? <p className="text-soft">You have not blocked anyone.</p> : <ul>{blocks.data.map((b) => <li key={b.id} className="flex items-center justify-between gap-3 py-1.5"><span className="truncate">{b.name}</span><Button size="sm" label="Unblock" aria-label={`Unblock ${b.name}`} clickAction={() => run(async () => { await api("block_user", { p_user: b.id, p_undo: true }); await blocks.reload(); }, "Unblocked.")} /></li>)}</ul>}</section>
        <section className={part}><h2 className="h-sec mb-1">Account</h2><p className="mb-4 text-soft">{user.lifetime_free ? "Your membership is free for life." : "Your membership is free."}</p>
          <div className="flex flex-wrap gap-2"><Button label="Show the tour again" clickAction={() => run(() => api("save_profile", { p: { tour_done: false } }), "The tour will start on Home.")} /><Button label="Sign out" onClick={signOut} /></div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-3"><p className="note flex gap-5"><Link className="link" href="/privacy/">Privacy policy</Link><Link className="link" href="/terms/">Terms</Link></p><button className="min-h-11 font-semibold text-rose underline decoration-rose/40 underline-offset-4 hover:decoration-rose" onClick={() => setDel(true)}>Delete account</button></div></section>
      </div>
      {del && <Confirm title="Delete your account?" button="Delete my account" onClose={() => setDel(false)} text="Your profile, pets, photos and comments are hidden now and deleted for good after 14 days. Street friends you added stay for the community, without your name. Sign in within 14 days to undo." onYes={async () => { await api("delete_me"); await refresh(); }} />}</>
  );
}
