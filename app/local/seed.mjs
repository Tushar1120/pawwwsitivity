// Made-up people and animals, for local testing only.
import { copyFileSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { rpc, addUser } from "./db.mjs";

const BG = ["#DCE9DC", "#F4DCE0", "#E8E6D3", "#D5E5E3", "#EFE0D6"];
function animal(kind, fur, dark, bg, scene) {
  const ears = kind === "cat"
    ? `<path d="M210 250 L225 130 L310 205Z M590 250 L575 130 L490 205Z" fill="${fur}"/><path d="M233 215 L240 165 L280 200Z M567 215 L560 165 L520 200Z" fill="#E7A9B2"/>`
    : `<path d="M235 220 C150 190 130 330 175 410 C215 430 250 350 265 290Z M565 220 C650 190 670 330 625 410 C585 430 550 350 535 290Z" fill="${dark}"/>`;
  const sc = scene === "park" ? `<path d="M0 560 Q400 480 800 560 V800 H0Z" fill="#9DBF9F"/><circle cx="660" cy="130" r="55" fill="#F3C98B"/>`
    : scene === "lane" ? `<path d="M0 300 H190 V600 H0Z M640 240 H800 V600 H640Z" fill="#fff" opacity=".55"/><path d="M0 600 H800 V800 H0Z" fill="#C9C4B4"/>`
    : `<path d="M0 620 H800 V800 H0Z" fill="#D99BA6"/><rect x="80" y="80" width="190" height="210" rx="12" fill="#fff" opacity=".6"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800"><rect width="800" height="800" fill="${bg}"/>${sc}
<path d="M230 800 C220 610 300 540 400 540 C500 540 580 610 570 800Z" fill="${fur}"/><path d="M330 800 C330 680 360 610 400 610 C440 610 470 680 470 800Z" fill="#fff" opacity=".6"/>
${ears}<ellipse cx="400" cy="360" rx="195" ry="185" fill="${fur}"/><ellipse cx="400" cy="430" rx="100" ry="82" fill="#fff" opacity=".85"/>
<circle cx="325" cy="335" r="23" fill="#26332C"/><circle cx="475" cy="335" r="23" fill="#26332C"/><circle cx="333" cy="327" r="7" fill="#fff"/><circle cx="483" cy="327" r="7" fill="#fff"/>
<path d="M370 395 h60 q0 38 -30 38 q-30 0 -30 -38Z" fill="#26332C"/><path d="M400 433 v22 M400 455 q-32 30 -58 4 M400 455 q32 30 58 4" fill="none" stroke="#26332C" stroke-width="8" stroke-linecap="round"/>
<path d="M270 528 Q400 600 530 528" fill="none" stroke="#B4566A" stroke-width="24" stroke-linecap="round"/><circle cx="400" cy="588" r="27" fill="#F0C46B"/></svg>`;
}

export async function seed(db, dir) {
  const call = (u, n, a) => rpc(db, u, n, a);
  const areas = await call(null, "areas");
  const area = (n) => areas.find((a) => a.name === n).id;
  mkdirSync(join(dir, "seed"), { recursive: true });
  // A real photo from local/photos when there is one, otherwise a drawing.
  const pic = (name, ...a) => { const to = join(dir, "seed", name + ".jpg"), from = fileURLToPath(new URL(`photos/${name}.jpg`, import.meta.url)); if (existsSync(from)) copyFileSync(from, to); else writeFileSync(to, animal(...a)); return `seed/${name}.jpg`; };

  const code = (await db.query("select app.first_admin_invite('admin@local.test') c")).rows[0].c;
  const join1 = async (email, name, role, ar, c) => {
    const id = await addUser(db, email);
    await call(id, "join_app", { p_code: c, p_name: name, p_role: role, p_area: area(ar), p_adult: true });
    await call(id, "save_profile", { p: { tour_done: true } });
    return id;
  };
  const admin = await join1("admin@local.test", "Admin Demo", "parent", "Vijay Nagar", code);
  await db.query("insert into app.invites (code, max_uses, note) values ('DEMO', 1000, 'Local testing')");
  const u = {};
  for (const [k, n, r, a] of [["meera", "Meera Joshi", "parent", "Vijay Nagar"], ["kabir", "Kabir Khan", "parent", "Vijay Nagar"],
    ["nisha", "Nisha Patel", "friend", "Vijay Nagar"], ["arjun", "Arjun Solanki", "care", "Palasia"], ["vet", "Dr. Farah Ali", "business", "Vijay Nagar"]])
    u[k] = await join1(`${k}@local.test`, n, r, a, "DEMO");

  const pets = {};
  const add = async (key, owner, kind, name, species, look, more = {}) => {
    pets[key] = await call(owner, "save_pet", { p: { kind, name, species, ...more } });
    await db.query("update app.pets set photo=$1 where id=$2", [pic(key, species, ...look, BG[Object.keys(pets).length % 5], "home"), pets[key]]);
    pets[key + "_look"] = [species, ...look];
  };
  await add("bruno", u.meera, "pet", "Bruno", "dog", ["#D9A566", "#A8713B"], { breed: "Labrador", sex: "male", born_on: "2023-04-01", size: "large", bio: "Will trade secrets for paneer.", temperament: ["Playful", "Calm"], good_with: ["Kids", "Dogs"], care: { food_type: "Home food", meals_per_day: 2, vaccinated: true } });
  await add("simba", u.meera, "pet", "Simba", "cat", ["#E8B27A", "#C98A4E"], { breed: "Indian cat", sex: "male", bio: "Owner of the sofa." });
  await add("zoya", u.kabir, "pet", "Zoya", "dog", ["#EDE6DA", "#BFAF98"], { breed: "Indie", sex: "female", size: "medium", bio: "Adopted from the lane behind our house." });
  await add("sheru", u.nisha, "street", "Sheru", "dog", ["#C08A5B", "#7F5636"], { bio: "Runs the tea stall corner. Loves Parle-G." });
  await add("kaali", u.nisha, "street", "Kaali", "dog", ["#5B5550", "#38332F"], { bio: "Shy at first. Best friend after two rotis." });
  await add("mishti", u.arjun, "pet", "Mishti", "cat", ["#C9CCD0", "#8F959B"], { breed: "Persian" });

  const post = async (by, key, scene, caption, hours, more = []) => {
    const id = (await db.query(`insert into app.posts (author_id, caption, photos, area_id, created_at)
      select $1, $2, $3, area_id, now() - make_interval(hours => $4) from app.profiles where id = $1 returning id`,
      [by, caption, [pic(`${key}-${scene}`, ...pets[key + "_look"], BG[hours % 5], scene)], hours])).rows[0].id;
    for (const k of [key, ...more]) await db.query("insert into app.post_pets values ($1,$2)", [id, pets[k]]);
    return id;
  };
  const p1 = await post(u.nisha, "sheru", "lane", "Sheru waited outside the tea stall till I finished work. Every single day.", 2);
  const p2 = await post(u.meera, "bruno", "park", "Bruno found a puddle. The puddle lost.", 5);
  await post(u.kabir, "zoya", "home", "One year since Zoya came home.", 21);
  await post(u.meera, "simba", "home", "He sat on my laptop, so the meeting is cancelled.", 30);
  await post(u.nisha, "kaali", "lane", "First time Kaali let me sit next to her.", 50);
  await call(u.kabir, "toggle_follow", { p_user: u.nisha }); await call(u.nisha, "toggle_follow", { p_user: u.meera });
  for (const x of [u.meera, u.kabir, u.arjun]) await call(x, "toggle_like", { p_post: p1 });
  await call(u.nisha, "toggle_like", { p_post: p2 });
  await call(u.kabir, "add_comment", { p_post: p1, p_body: "Sheru is the real manager of that stall." });

  const lid = await call(u.vet, "save_listing", { p: { kind: "vet", name: "Sample Pet Clinic", phone: "9000000001", area_id: area("Vijay Nagar"), about: "A made-up clinic for testing.", services: ["Vaccination", "Check-up", "Deworming"], hours: "Mon to Sat, 10 am to 7 pm", address: "Sample Road", whatsapp: true } });
  await call(admin, "admin_act", { p_type: "listing", p_id: lid, p_action: "approved", p_note: "Sample check: called the number" });
  await call(u.arjun, "save_listing", { p: { kind: "care", name: "Arjun Dog Walks", phone: "9000000002", area_id: area("Palasia"), services: ["Walking", "Day care"], about: "Morning and evening walks." } });
  await call(u.nisha, "add_spot", { p_area: area("Vijay Nagar"), p_landmark: "Bowl near the garden gate", p_note: "Water and dry food" });
  await db.query("update app.feeding_spots set status='approved'");
}
