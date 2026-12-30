"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { House } from "lucide-react";
import { Button } from "@astryxdesign/core/Button";
import { Collapsible } from "@astryxdesign/core/Collapsible";
import { Face } from "@/components/art";
import { Members } from "@/components/Shell";
import { AreaF, DateF, Form, PhotoField, Picks, SelectF, TextF } from "@/components/form";
import { Empty, Loading, PageHead, Problem } from "@/components/ui";
import { api } from "@/lib/api";
import { useLoad, useMe } from "@/lib/me";
import type { Area, Pet, Species } from "@/lib/types";
import { SPECIES } from "@/lib/words";

const opts = (a: string[]) => a.map((x) => ({ value: x.toLowerCase(), label: x }));
const same = (a: string[]) => a.map((x) => ({ value: x, label: x }));
const YESNO = [{ value: "true", label: "Yes" }, { value: "false", label: "No" }];
const BREEDS: Partial<Record<Species, string[]>> = { dog: ["Indie", "Labrador", "Golden Retriever", "German Shepherd", "Pug", "Beagle", "Shih Tzu", "Pomeranian", "Rottweiler", "Husky", "Rajapalayam", "Mudhol Hound"], cat: ["Indian cat", "Persian", "Siamese"], bird: ["Budgerigar", "Parakeet", "Cockatiel"] };
export default function View() { return <Members what="add animals"><Load /></Members>; }
function Load() {
  const q = useSearchParams(); const id = q.get("id"); const { user } = useMe();
  const { data, error, reload } = useLoad(() => Promise.all([id ? api<Pet | null>("pet", { p_id: id }) : null, api<Area[]>("areas")]), [id]);
  if (error) return <><PageHead title="Edit" back /><Problem text={error} retry={reload} /></>;
  if (!data) return <><PageHead title={id ? "Edit" : "Add an animal"} back /><Loading as="form" /></>;
  const [pet, areas] = data;
  if (id && !pet?.mine) return <><PageHead title="Edit" back /><Empty title="You can only edit animals you added" /></>;
  return <Edit pet={pet} areas={areas} kind0={pet?.kind ?? (q.get("kind") === "street" ? "street" : "pet")} area0={pet?.area_id ?? user!.area_id} />;
}
const s = (v: unknown) => (v === null || v === undefined ? "" : String(v));
const num = (v: string | undefined, min: number, max: number, whole = true) => { if (!v) return false; const n = Number(v); return (!Number.isFinite(n) || n < min || n > max || (whole && !Number.isInteger(n))) && `Use a number from ${min} to ${max}`; };

function Edit({ pet, areas, kind0, area0 }: { pet: Pet | null; areas: Area[]; kind0: "pet" | "street"; area0: number }) {
  const router = useRouter(); const { refresh, toast } = useMe();
  const [kind, setKind] = useState(kind0);
  const [f, setF] = useState({ name: s(pet?.name), species: (pet?.species ?? "dog") as Species, breed: s(pet?.breed), sex: s(pet?.sex), born_on: s(pet?.born_on), size: s(pet?.size), bio: s(pet?.bio), photo: pet?.photo ?? null, temperament: pet?.temperament ?? [], good_with: pet?.good_with ?? [], area_id: area0 as number | null });
  const [c, setC] = useState<Record<string, string>>(Object.fromEntries(Object.entries(pet?.care ?? {}).map(([k, v]) => [k, s(v)])));
  const set = (k: string) => (v: string) => setF((x) => ({ ...x, [k]: v }));
  const care = (k: string) => ({ name: k, value: c[k] ?? "", onChange: (v: string) => setC((x) => ({ ...x, [k]: v })) });
  const today = new Date().toISOString().slice(0, 10);
  const street = kind === "street", word = street ? "street friend" : "pet";
  const check = () => ({
    name: !f.name.trim() && "Give them a name", area: !f.area_id && "Choose an area", born_on: f.born_on > today && "This date is in the future",
    ...(street ? {} : { meals_per_day: num(c.meals_per_day, 0, 20), weight_kg: num(c.weight_kg, 0.01, 199, false), walks_per_day: num(c.walks_per_day, 0, 20), potty_per_day: num(c.potty_per_day, 0, 30) }),
  });
  return (
    <><PageHead title={pet ? `Edit ${pet.name}` : `Add a ${word}`} back />
      <Form button={pet ? "Save" : `Add ${word}`} sticky guard check={check} onSend={async () => { const id = await api<string>("save_pet", { p: { ...f, id: pet?.id, kind, care: street ? undefined : c } }); await refresh(); toast("Saved."); router.replace(`/pet/?id=${id}`); }}>
        {pet?.kind === "street" && <div className="flex flex-wrap items-center gap-3 rounded-2xl bg-blush p-4"><p className="min-w-[14rem] flex-1">{street ? <><b className="font-semibold">Has {pet.name} come home with you?</b> Everyone who follows them will hear the good news.</> : `${pet.name} will be introduced as your new pet. This cannot be changed back after you save.`}</p><Button icon={street && <House size={18} aria-hidden />} label={street ? `Make ${pet.name} my pet` : "Undo"} onClick={() => setKind(street ? "pet" : "street")} /></div>}
        <PhotoField animal value={f.photo} onChange={(photo) => setF((x) => ({ ...x, photo }))} fallback={<Face species={f.species} className="size-full p-2" />} />
        <TextF name="name" label="Name" max={40} autoCapitalize="words" value={f.name} onChange={set("name")} />
        <div className="grid gap-5 sm:grid-cols-2">
          <SelectF name="species" label="Animal" value={f.species} onChange={(v) => setF((x) => ({ ...x, species: v as Species }))} options={Object.entries(SPECIES).map(([value, v]) => ({ value, label: v.one }))} />
          <AreaF label={street ? "Area where they live" : "Area"} areas={areas} value={f.area_id} onChange={(v) => setF((x) => ({ ...x, area_id: v }))} />
          <div><TextF name="breed" label="Breed" optional max={60} value={f.breed} onChange={set("breed")} />{!f.breed && BREEDS[f.species] && <div className="strip mt-2 gap-2">{BREEDS[f.species]!.map((b) => <button type="button" key={b} className="min-h-9 shrink-0 rounded-lg bg-petal px-3 text-[15px] hover:bg-line" onClick={() => set("breed")(b)}>{b}</button>)}</div>}</div>
          <SelectF name="sex" label="Male or female" optional value={f.sex} onChange={set("sex")} options={[...opts(["Male", "Female"]), { value: "unknown", label: "Not sure" }]} />
          {!street && <DateF name="born_on" label="Birthday" optional hint="A rough date is fine." max={today} value={f.born_on} onChange={set("born_on")} />}
          <SelectF name="size" label="Size" optional value={f.size} onChange={set("size")} options={opts(["Small", "Medium", "Large"])} />
        </div>
        <TextF name="bio" label="About them" optional rows={2} max={300} placeholder={street ? "Runs the tea stall corner. Loves Parle-G." : "Will trade secrets for paneer."} value={f.bio} onChange={set("bio")} />
        <Picks label="Nature" options={["Playful", "Calm", "Shy", "Curious", "Protective", "Lazy", "Naughty", "Nervous"]} value={f.temperament} onChange={(v) => setF({ ...f, temperament: v })} />
        <Picks label="Good with" options={["Kids", "Dogs", "Cats", "Strangers"]} value={f.good_with} onChange={(v) => setF({ ...f, good_with: v })} />
        {!street && <section className="panel"><Collapsible defaultIsOpen={!!pet} trigger={<span className="font-head text-[20px] font-semibold">Food, health and care</span>}><p className="note mt-1 mb-5">All optional. Only you can see this part.</p>
          <div className="grid gap-5 sm:grid-cols-2">
            <SelectF clear {...care("food_type")} label="Food" options={same(["Home food", "Packaged food", "Both", "Raw food", "Seeds and fruit", "Other"])} />
            <TextF {...care("food_brand")} label="Food brand" max={60} />
            <TextF {...care("meals_per_day")} label="Meals a day" inputMode="numeric" />
            <TextF {...care("weight_kg")} label="Weight in kg" inputMode="decimal" />
            <TextF {...care("walks_per_day")} label="Walks a day" inputMode="numeric" />
            <TextF {...care("potty_per_day")} label="Potty a day" inputMode="numeric" />
            <SelectF clear {...care("vaccinated")} label="Vaccinated" options={YESNO} />
            <SelectF clear {...care("neutered")} label="Neutered or spayed" options={YESNO} />
            <DateF {...care("last_vaccine_on")} label="Last vaccine" max={today} />
            <DateF {...care("next_vaccine_on")} label="Next vaccine" hint="We remind you on the home page." />
            <DateF {...care("dewormed_on")} label="Last dewormed" max={today} />
            <TextF {...care("vet_name")} label="Vet" max={80} />
            <TextF {...care("allergies")} label="Allergies" max={200} />
            <TextF {...care("conditions")} label="Health conditions" max={300} />
            <TextF {...care("notes")} label="Notes" rows={2} max={500} className="sm:col-span-2" />
          </div></Collapsible></section>}
      </Form></>
  );
}
