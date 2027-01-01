import { test, before } from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
import { openDb, rpc, addUser } from "../local/db.mjs";
import { setupSql, setupPath } from "../supabase/setup-file.mjs";

let db, admin, asha, ravi, guestCode, area;
const call = (u, n, a) => rpc(db, u, n, a);
const photo = (u) => `${u}/${randomUUID()}.jpg`;
const fails = (p, re) => assert.rejects(p, (e) => re.test(e.message) || assert.fail("wrong error: " + e.message));
const join = async (email, name, code = guestCode, role = "parent") => {
  const id = await addUser(db, email);
  await call(id, "join_app", { p_code: code, p_name: name, p_role: role, p_area: area, p_adult: true });
  return id;
};
const pet = (u, name, kind = "pet", extra = {}) => call(u, "save_pet", { p: { kind, name, species: "dog", ...extra } });
const post = (u, pets, caption = "hi") => call(u, "create_post", { p_caption: caption, p_photos: [photo(u)], p_pets: pets });

before(async () => {
  ({ db } = await openDb());
  area = (await call(null, "areas"))[0].id;
  const code = (await db.query("select app.first_admin_invite('Admin@x.com') c")).rows[0].c;
  admin = await join("admin@x.com", "Admin One", code);
  guestCode = await call(admin, "admin_invite", { p_email: null, p_uses: 500, p_lifetime: false, p_note: null });
  asha = await join("asha@x.com", "Asha Verma");
  ravi = await join("ravi@x.com", "Ravi Jain");
});

test("the browser roles cannot touch tables or helpers", async () => {
  for (const role of ["anon", "authenticated"]) for (const q of [
    "select * from app.profiles", "select * from app.private_locations", "select * from auth.users",
    "select app.first_admin_invite('evil@x.com')", "select app.purge_accounts()", "select public.svc_cleanup()"]) {
    await assert.rejects(db.transaction(async (tx) => { await tx.exec(`set local role ${role}`); await tx.query(q); }), /permission denied/, `${role}: ${q}`);
  }
});

test("guests can only call the read-only list", async () => {
  const { rows } = await db.query(`select p.proname n from pg_proc p join pg_namespace s on s.oid=p.pronamespace
    where s.nspname in ('public','app') and has_function_privilege('anon', p.oid, 'execute') and has_schema_privilege('anon', s.oid, 'usage') order by 1`);
  assert.deepEqual(rows.map((r) => r.n), ["areas", "check_invite", "feed", "listing", "listings", "me", "pet", "post"]);
});

test("invites: required, single use, email locked, switch off", async () => {
  const j = (id, c) => call(id, "join_app", { p_code: c, p_name: "X", p_role: "friend", p_area: area, p_adult: true });
  const a = await addUser(db, "a@x.com"), b = await addUser(db, "b@x.com");
  await fails(j(a, ""), /need an invite/);
  await fails(j(a, "NOPE"), /does not work/);
  const locked = await call(admin, "admin_invite", { p_email: "B@x.com", p_uses: 9, p_lifetime: true, p_note: null });
  await fails(j(a, locked), /does not work/);
  assert.equal((await j(b, locked)).lifetime_free, true);
  const one = await call(admin, "admin_invite", { p_email: null, p_uses: 1, p_lifetime: false, p_note: null });
  assert.equal((await call(null, "check_invite", { p_code: one.toLowerCase() })).ok, true);
  await j(a, one);
  assert.equal((await call(null, "check_invite", { p_code: one })).ok, false);
  await fails(j(await addUser(db, "c@x.com"), one), /does not work/);
  await fails(call(asha, "admin_invite", { p_email: null, p_uses: 1, p_lifetime: false, p_note: null }), /Admins only/);
});

test("under-18 cannot join", async () => {
  const k = await addUser(db, "kid@x.com");
  await fails(call(k, "join_app", { p_code: guestCode, p_name: "K", p_role: "friend", p_area: area, p_adult: false }), /18/);
});

test("pet care details are visible to the owner only", async () => {
  const p = await pet(asha, "Bruno", "pet", { care: { food_type: "Home food", meals_per_day: "3", vaccinated: "true" } });
  assert.equal((await call(asha, "pet", { p_id: p })).care.meals_per_day, 3);
  assert.equal((await call(ravi, "pet", { p_id: p })).care, null);
  assert.equal((await call(null, "pet", { p_id: p })).care, null);
  await fails(call(ravi, "save_pet", { p: { id: p, kind: "pet", name: "Mine now", species: "dog" } }), /only edit/);
  await call(ravi, "delete_pet", { p_id: p });
  assert.ok(await call(asha, "pet", { p_id: p }));
});

test("guests see first name only, no area or photo", async () => {
  const p = await pet(asha, "Goldy"); const id = await post(asha, [p]);
  const g = await call(null, "post", { p_id: id });
  assert.deepEqual([g.author.name, g.author.area, g.author.photo, g.pets[0].area], ["Asha", null, null, null]);
  assert.equal((await call(ravi, "post", { p_id: id })).author.name, "Asha Verma");
  await assert.rejects(call(null, "person", { p_id: asha }), /permission denied/);
});

test("posting: needs a tag, rejects someone else's photo, street friend becomes a pet and followers hear", async () => {
  const s = await pet(asha, "Sheru", "street");
  await fails(post(asha, []), /Tag at least one/);
  await fails(call(asha, "create_post", { p_caption: "", p_photos: [photo(ravi)], p_pets: [s] }), /not valid/);
  await fails(call(asha, "create_post", { p_caption: "", p_photos: ["https://evil.example/x.jpg"], p_pets: [s] }), /not valid/);
  await post(ravi, [s]);
  assert.equal((await call(ravi, "pet", { p_id: s })).friends.length, 1);
  await call(ravi, "toggle_follow", { p_user: asha });
  await pet(asha, "Moti");
  await call(asha, "save_pet", { p: { id: s, kind: "pet", name: "Sheru", species: "dog" } });
  const kinds = (await call(ravi, "activity")).map((n) => n.kind);
  assert.ok(kinds.includes("new_pet") && kinds.includes("adopted"), kinds.join());
  await fails(call(asha, "save_pet", { p: { id: s, kind: "street", name: "Sheru", species: "dog" } }), /cannot become/);
});

test("likes, comments, tag notice, untag", async () => {
  const p = await pet(asha, "Coco"); const id = await post(ravi, [p, await pet(ravi, "Rex")]);
  assert.equal(await call(asha, "toggle_like", { p_post: id }), true);
  assert.equal(await call(asha, "toggle_like", { p_post: id }), false);
  assert.equal(await call(asha, "toggle_like", { p_post: id }), true);
  await call(asha, "add_comment", { p_post: id, p_body: "  so cute " });
  await fails(call(asha, "add_comment", { p_post: id, p_body: "   " }), /fill in/);
  const full = await call(ravi, "post", { p_id: id });
  assert.deepEqual([full.likes, full.comments, full.thread[0].body], [1, 1, "so cute"]);
  const r = (await call(ravi, "activity")).filter((n) => n.post_id === id).map((n) => n.kind).sort();
  assert.deepEqual(r, ["comment", "like"]);
  assert.ok((await call(asha, "activity")).some((n) => n.kind === "tag"));
  assert.equal((await call(ravi, "me")).unread, 0);
  await call(asha, "untag", { p_post: id, p_pet: p });
  assert.equal((await call(ravi, "post", { p_id: id })).pets.length, 1);
  await call(asha, "delete_post", { p_id: id });
  assert.ok(await call(ravi, "post", { p_id: id }), "others cannot delete my post");
});

test("blocking hides both people everywhere", async () => {
  const x = await join("x1@x.com", "Xena Q"), y = await join("y1@x.com", "Yash Q");
  const p = await pet(x, "Xpet"); const id = await post(x, [p]);
  await call(y, "add_comment", { p_post: id, p_body: "hello" });
  await call(y, "toggle_follow", { p_user: x });
  await call(x, "block_user", { p_user: y });
  assert.equal(await call(y, "post", { p_id: id }), null);
  assert.equal(await call(y, "pet", { p_id: p }), null);
  assert.equal(await call(y, "person", { p_id: x }), null);
  assert.equal((await call(y, "feed", {})).some((q) => q.author.id === x), false);
  assert.equal((await call(y, "search", { p_q: "xpet" })).pets.length, 0);
  assert.equal((await call(y, "nearby", {})).people.some((q) => q.id === x), false);
  assert.equal((await call(x, "post", { p_id: id })).comments, 0);
  assert.equal((await call(x, "activity")).length, 0);
  await fails(call(y, "add_comment", { p_post: id, p_body: "still here" }), /no longer/);
  await fails(call(y, "toggle_follow", { p_user: x }), /cannot follow/);
  await call(x, "block_user", { p_user: y, p_undo: true });
  assert.ok(await call(y, "post", { p_id: id }));
});

test("location: rounded, never returned, small groups hidden, limited changes", async () => {
  const me = await join("l0@x.com", "Loc Zero"), far = await join("lf@x.com", "Far Away");
  const at = (u, la, ln) => call(u, "set_location", { p_lat: la, p_lng: ln });
  await at(me, 22.7195687, 75.8577258);
  const saved = (await db.query("select lat::text, lng::text from app.private_locations where user_id=$1", [me])).rows[0];
  assert.deepEqual(saved, { lat: "22.720", lng: "75.858" });
  await at(far, 22.80, 75.95); await pet(far, "Farry");
  for (let i = 1; i <= 2; i++) { const u = await join(`l${i}@x.com`, `Loc ${i}`); await pet(u, `P${i}`); await at(u, 22.721, 75.857); }
  assert.deepEqual((await call(me, "nearby", {})).around, { dog: null });
  const u3 = await join("l3@x.com", "Loc 3"); await pet(u3, "P3"); await at(u3, 22.722, 75.859);
  const n = await call(me, "nearby", {});
  assert.deepEqual(n.around, { dog: 3 });
  assert.doesNotMatch(JSON.stringify(n), /22\.7|75\.8/);
  await call(u3, "save_profile", { p: { nearby_visible: false } });
  const after = await call(me, "nearby", {});
  assert.deepEqual(after.around, { dog: null });
  assert.equal(after.people.some((p) => p.id === u3), false);
  for (let i = 0; i < 4; i++) await at(me, 22.7 + i / 100, 75.8);
  await fails(at(me, 22.9, 75.9), /5 times/);
  await at(me, null, null);
  assert.equal((await call(me, "me")).has_location, false);
  await fails(at(u3, 51.5, 0.1), /outside India/);
});

test("listings: admin check, enquiry, edit goes back to pending", async () => {
  const vet = await join("vet@x.com", "Dr Vet", guestCode, "business");
  const data = { kind: "vet", name: "Happy Paws", phone: "+91 98765 43210", area_id: area, services: ["Vaccination"], hours: "10-6" };
  await fails(call(vet, "save_listing", { p: { ...data, phone: "123" } }), /valid Indian/);
  const id = await call(vet, "save_listing", { p: data });
  assert.equal(await call(asha, "listing", { p_id: id }), null);
  await fails(call(admin, "admin_act", { p_type: "listing", p_id: id, p_action: "approved" }), /what you checked/);
  await call(admin, "admin_act", { p_type: "listing", p_id: id, p_action: "approved", p_note: "Called the clinic" });
  assert.equal((await call(null, "listing", { p_id: id })).phone, undefined);
  assert.equal((await call(asha, "listing", { p_id: id })).phone, "9876543210");
  const ask = () => call(asha, "enquire", { p_listing: id, p_message: "Vaccine?", p_phone: "9999999999" });
  await ask(); await fails(ask(), /already asked/);
  const mine = await call(vet, "listing", { p_id: id });
  assert.equal(mine.enquiries[0].phone, "9999999999");
  assert.equal((await call(ravi, "listing", { p_id: id })).enquiries, undefined);
  await call(ravi, "answer_enquiry", { p_id: mine.enquiries[0].id });
  assert.equal((await call(vet, "listing", { p_id: id })).enquiries[0].status, "new");
  await call(vet, "answer_enquiry", { p_id: mine.enquiries[0].id });
  assert.ok((await call(asha, "activity")).some((n) => n.kind === "answered"));
  await call(vet, "save_listing", { p: { ...data, id, hours: "9-9" } });
  assert.equal((await call(vet, "listing", { p_id: id })).status, "approved");
  await call(vet, "save_listing", { p: { ...data, id, phone: "9876500000" } });
  assert.equal((await call(vet, "listing", { p_id: id })).status, "pending");
});

test("feeding spots appear after approval", async () => {
  await call(asha, "add_spot", { p_area: area, p_landmark: "Near temple gate", p_note: "" });
  assert.equal((await call(ravi, "nearby", { p_area: area })).spots.length, 0);
  const s = (await call(admin, "admin_home")).spots[0];
  await call(admin, "admin_act", { p_type: "spot", p_id: s.id, p_action: "approved" });
  await call(ravi, "fill_spot", { p_id: s.id });
  assert.ok((await call(ravi, "nearby", { p_area: area })).spots[0].filled_at);
});

test("reports: three hide a post, admin restores, suspend works", async () => {
  const bad = await join("bad@x.com", "Bad Actor"); const id = await post(bad, [await pet(bad, "Z")]);
  for (const u of [asha, ravi, admin]) await call(u, "report", { p_type: "post", p_id: id, p_reason: "Spam" });
  assert.equal(await call(asha, "post", { p_id: id }), null);
  await call(admin, "admin_act", { p_type: "report:post", p_id: id, p_action: "dismiss" });
  assert.ok(await call(asha, "post", { p_id: id }));
  await call(asha, "report", { p_type: "user", p_id: bad, p_reason: "Abuse" });
  await fails(call(asha, "admin_act", { p_type: "report:user", p_id: bad, p_action: "remove" }), /Admins only/);
  await call(admin, "admin_act", { p_type: "report:user", p_id: bad, p_action: "remove" });
  assert.equal((await call(bad, "me")).status, "suspended");
  await fails(call(bad, "add_comment", { p_post: id, p_body: "x" }), /suspended/);
  assert.equal(await call(asha, "post", { p_id: id }), null);
});

test("delete account: hidden now, undo, then truly gone with photos queued", async () => {
  const d = await join("del@x.com", "Del Me"); const p = await pet(d, "Dpet"), s = await pet(d, "Dstreet", "street"); const id = await post(d, [p]);
  assert.equal((await call(d, "delete_me", {})).status, "deleting");
  assert.equal(await call(asha, "post", { p_id: id }), null);
  assert.equal((await call(d, "delete_me", { p_undo: true })).status, "active");
  await call(d, "delete_me", {});
  await db.query("update app.profiles set delete_requested_at = now() - interval '15 days' where id=$1", [d]);
  const r = await rpc(db, null, "svc_cleanup", {}, "service_role");
  assert.equal(r.purged, 1); assert.ok(r.paths.some((x) => x.startsWith(d)));
  assert.equal((await db.query("select 1 from auth.users where id=$1", [d])).rows.length, 0);
  assert.equal(await call(asha, "pet", { p_id: p }), null);
  assert.equal((await call(asha, "pet", { p_id: s })).owner, null);
  await rpc(db, null, "svc_cleaned", { p_paths: r.paths }, "service_role");
  assert.equal((await rpc(db, null, "svc_cleanup", {}, "service_role")).paths.length, 0);
});

test("feed pages do not repeat or skip; guests get one page", async () => {
  const w = await join("w@x.com", "Writer"); const p = await pet(w, "W");
  for (let i = 0; i < 14; i++) await post(w, [p], "n" + i);
  const seen = []; let last;
  for (;;) {
    const page = await call(asha, "feed", { p_scope: "all", p_before: last?.at, p_before_id: last?.id });
    if (!page.length) break; seen.push(...page.map((x) => x.id)); last = page.at(-1);
  }
  assert.equal(new Set(seen).size, seen.length); assert.ok(seen.length >= 14);
  const g = await call(null, "feed", {}); assert.equal(g.length, 10);
  assert.equal((await call(null, "feed", { p_before: g.at(-1).at })).length, 0);
});

test("member 51 is not lifetime free", async () => {
  let id; const have = (await call(admin, "admin_home")).members;
  for (let i = have; i < 51; i++) id = await join(`m${i}@x.com`, "M");
  const m = await call(id, "me"); assert.deepEqual([m.member_no, m.lifetime_free], [51, false]);
});

test("the invite-only switch works, and a function added later is private", async () => {
  const flip = (a) => call(admin, "admin_act", { p_type: "invite_required", p_id: "", p_action: a });
  await flip("off"); assert.equal((await call(null, "check_invite", { p_code: "" })).ok, true);
  await flip("on"); assert.equal((await call(null, "check_invite", { p_code: "" })).ok, false);
  await db.exec("create function public.later() returns int language sql as 'select 1'");
  assert.equal((await db.query("select has_function_privilege('anon', 'public.later()', 'execute') ok")).rows[0].ok, false);
});

test("setup.sql is up to date (npm run db:setup-file)", () => {
  assert.equal(readFileSync(setupPath, "utf8").replace(/\r\n/g, "\n"), setupSql());
});

// Supabase blocks these for calls from the website (its "safeupdate" setting). The local database does not.
test("no update or delete without a where", () => {
  for (const s of setupSql().replace(/--.*$/gm, "").split(";"))
    if (/\b(update\s+[\w.]+(\s+\w+)?\s+set|delete\s+from)\b/i.test(s) && !/on conflict/i.test(s)) assert.match(s, /\bwhere\b/i, s);
});
