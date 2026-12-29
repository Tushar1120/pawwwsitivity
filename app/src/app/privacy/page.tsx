import type { Metadata } from "next";
import { Legal } from "@/components/Legal";
export const metadata: Metadata = { title: "Privacy policy" };
export default function Page() {
  return <Legal title="Privacy policy" items={[
    ["What we collect", <><p key="1">From Google: your name and email address. From you: your area, your role, your animals, photos, comments, and care notes if you add them.</p><p key="2">If you allow it, your location. It is rounded to about 100 metres on your phone before it is sent.</p><p key="3">The days on which you used the app, so we know how many people are active.</p></>],
    ["What others can see", <><p key="1">Posts, comments and animal profiles are public. Guests who have not joined see your first name only, without your photo or area. Members see your full name, photo and area name.</p><p key="2">Nobody sees your email, your location, or your pet&apos;s care notes. A phone number you send in a call-back request goes only to that listing. A phone number on a listing is shown to members.</p></>],
    ["What we use location for", <p key="1">Only to count how many pets are within about 1 km of you. Groups smaller than three are not shown as a number. You can delete your location in Settings.</p>],
    ["Photos", <p key="1">Your phone makes a smaller copy before uploading, which removes hidden details such as where the photo was taken. Anyone who has a photo&apos;s link can open it until it is deleted.</p>],
    ["Who stores the data", <p key="1">Supabase runs our database and sign-in, Google handles your Google account, and Cloudflare delivers the website and may store photos. We do not sell your data and we show no ads.</p>],
    ["Deleting your data", <p key="1">You can delete your account in Settings. It is hidden at once and removed for good after 14 days, with your pets, photos and comments. Copies in backups can last a little longer. Street animals you added stay, without your name.</p>],
    ["Children", <p key="1">Pawsitivity is for people aged 18 and over.</p>]]} />;
}
