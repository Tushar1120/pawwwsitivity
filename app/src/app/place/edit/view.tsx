"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Store } from "lucide-react";
import { Members } from "@/components/Shell";
import { AreaF, CheckF, Form, PhotoField, Picks, SelectF, TextF } from "@/components/form";
import { Empty, Loading, PageHead, Problem } from "@/components/ui";
import { api } from "@/lib/api";
import { useLoad, useMe } from "@/lib/me";
import type { Area, Listing } from "@/lib/types";
import { KINDS } from "@/lib/words";
const SERVICES = { vet: ["Vaccination", "Check-up", "Surgery", "Deworming", "Neutering", "Lab tests", "Emergency", "Home visits", "Street animals"], shop: ["Dog food", "Cat food", "Toys", "Medicines", "Accessories", "Grooming", "Home delivery", "Bird and fish supplies"], care: ["Walking", "Day care", "Boarding", "Grooming", "Training", "Home visits", "Pet taxi"] };

export default function View() { return <Members what="add a listing"><Load /></Members>; }
function Load() {
  const id = useSearchParams().get("id");
  const { data, error, reload } = useLoad(() => Promise.all([id ? api<Listing | null>("listing", { p_id: id }) : null, api<Area[]>("areas")]), [id]);
  if (error) return <Problem text={error} retry={reload} />;
  if (!data) return <><PageHead title={id ? "Edit listing" : "Add a listing"} back /><Loading as="form" /></>;
  if (id && !data[0]?.mine) return <Empty title="You can only edit your own listing" />;
  return <Edit l={data[0]} areas={data[1]} />;
}
function Edit({ l, areas }: { l: Listing | null; areas: Area[] }) {
  const { user, refresh, toast } = useMe(); const router = useRouter();
  const [f, setF] = useState({ kind: l?.kind ?? (user!.role === "care" ? "care" : "vet") as Listing["kind"], name: l?.name ?? "", about: l?.about ?? "", services: l?.services ?? [], address: l?.address ?? "", phone: l?.phone ?? "", whatsapp: l?.whatsapp ?? false, hours: l?.hours ?? "", photo: l?.photo ?? null, area_id: (l?.area_id ?? user!.area_id) as number | null });
  const set = (k: string) => (v: string) => setF((x) => ({ ...x, [k]: v }));
  return (
    <><PageHead title={l ? "Edit listing" : "Add a listing"} back /><p className="mb-5 text-soft">An admin checks each listing before it goes live. Changing anything except opening hours sends it for checking again.</p>
      <Form button={l ? "Save" : "Send for checking"} sticky guard check={() => ({ name: !f.name.trim() && "Add the name people know you by", phone: f.phone.replace(/\D/g, "").length < 10 && "Enter a phone number with at least 10 digits", area: !f.area_id && "Choose an area" })}
        onSend={async () => { const id = await api<string>("save_listing", { p: { ...f, id: l?.id } }); await refresh(); toast("Saved."); router.replace(`/place/?id=${id}`); }}>
        <SelectF name="kind" label="Type" value={f.kind} onChange={(v) => setF((x) => ({ ...x, kind: v as Listing["kind"], services: [] }))} options={Object.entries(KINDS).map(([value, label]) => ({ value, label }))} />
        <TextF name="name" label="Name" max={80} autoCapitalize="words" value={f.name} onChange={set("name")} />
        <PhotoField value={f.photo} onChange={(photo) => setF((x) => ({ ...x, photo }))} fallback={<span className="grid size-full place-items-center text-berry"><Store aria-hidden /></span>} />
        <Picks label="Services" options={SERVICES[f.kind]} value={f.services} max={9} onChange={(services) => setF({ ...f, services })} />
        <div className="grid gap-3"><TextF name="phone" label="Phone" hint="Members can see this number." type="tel" inputMode="tel" autoComplete="tel" value={f.phone} onChange={set("phone")} />
          <CheckF name="whatsapp" label="This number is on WhatsApp" value={f.whatsapp} onChange={(whatsapp) => setF({ ...f, whatsapp })} /></div>
        <AreaF areas={areas} value={f.area_id} onChange={(v) => setF((x) => ({ ...x, area_id: v }))} />
        <TextF name="address" label="Address" optional hint="Leave this empty if you work from home." max={200} value={f.address} onChange={set("address")} />
        <TextF name="hours" label="Opening hours" optional max={100} placeholder="Mon to Sat, 10 am to 7 pm" value={f.hours} onChange={set("hours")} />
        <TextF name="about" label="About" optional rows={3} max={600} value={f.about} onChange={set("about")} />
      </Form></>
  );
}
