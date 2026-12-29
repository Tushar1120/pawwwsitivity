import type { Role, Species } from "./types";
export const APP = "Pawsitivity";
export const CONTACT = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "";

export const ROLES: Record<Role, { title: string; line: string; gives: string[] }> = {
  parent: { title: "Pet parent", line: "I have a pet at home", gives: [
    "See how many dogs and cats live around you", "A profile for each pet, with food and vaccine dates kept private to you", "A feed that is only about animals"] },
  friend: { title: "Street friend", line: "No pet, but I love the ones on my lane", gives: [
    "Give your lane's Sheru a profile of his own", "See who else feeds and knows the same animals", "Find and add feeding spots nearby"] },
  care: { title: "Caretaker", line: "I walk, groom or look after pets", gives: [
    "A free listing that pet parents near you can find", "Call-back requests with the pet's details", "No appointments to manage: you call them when free"] },
  business: { title: "Vet or shop", line: "I run a clinic or a pet shop", gives: [
    "A free listing in your area", "Call-back requests from pet parents nearby", "Nothing to run daily: requests wait in one list"] },
};
export const SPECIES: Record<Species, { one: string; many: string }> = {
  dog: { one: "Dog", many: "dogs" }, cat: { one: "Cat", many: "cats" }, bird: { one: "Bird", many: "birds" },
  rabbit: { one: "Rabbit", many: "rabbits" }, fish: { one: "Fish", many: "fish" }, other: { one: "Other", many: "others" },
};
export const KINDS = { vet: "Vet", shop: "Pet shop", care: "Caretaker" } as const;
export const REASONS = ["Not about animals", "Cruelty or harm to an animal", "Abuse or harassment", "Nudity or violence", "Shows private details", "Spam or fake", "Something else"];

export function ago(iso: string) {
  const m = Math.floor((Date.now() - Date.parse(iso)) / 60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m} min ago`;
  if (m < 1440) return `${Math.floor(m / 60)} h ago`;
  if (m < 10080) return `${Math.floor(m / 1440)} d ago`;
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}
export function age(born: string) {
  const b = new Date(born), n = new Date();
  const m = (n.getFullYear() - b.getFullYear()) * 12 + n.getMonth() - b.getMonth();
  if (m < 1) return "under 1 month";
  return m < 24 ? `${m} month${m === 1 ? "" : "s"}` : `${Math.floor(m / 12)} years`;
}
export const day = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
export const count = (n: number, one: string, many = one + "s") => `${n} ${n === 1 ? one : many}`;
