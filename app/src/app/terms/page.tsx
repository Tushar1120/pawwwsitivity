import type { Metadata } from "next";
import { Legal } from "@/components/Legal";
export const metadata: Metadata = { title: "Terms" };
export default function Page() {
  return <Legal title="Terms" items={[
    ["Who can join", <p key="1">You must be 18 or older. Use your own Google account and your real first name.</p>],
    ["What you may post", <><p key="1">Post photos you took or have permission to share. Do not show people&apos;s faces, homes or number plates without their permission.</p><p key="2">Do not post cruelty, threats, nudity, hate, scams, or the sale of animals. Do not post anything meant to help someone harm an animal or a person who feeds them.</p></>],
    ["Reports", <p key="1">Anyone can report a post, comment, profile, listing or feeding spot. We may remove content or suspend an account that breaks these terms.</p>],
    ["Vets, shops and caretakers", <p key="1">Each listing says exactly what we checked. We do not check medical skill or the quality of any service. You deal with them directly, and we are not part of that agreement.</p>],
    ["Not medical advice", <p key="1">Nothing here replaces a vet. In an emergency, call a clinic directly.</p>],
    ["Street animals", <p key="1">Keep a safe distance from animals you do not know, feed in clean and permitted places, and follow local rules.</p>],
    ["Cost", <p key="1">Pawsitivity is free today. The first 50 members stay free for life. If we ever charge others, we will tell them before it starts.</p>],
    ["Your content", <p key="1">Your photos stay yours. You let us show them inside Pawsitivity until you delete them.</p>]]} />;
}
