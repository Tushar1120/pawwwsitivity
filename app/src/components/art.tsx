import type { Role, Species } from "@/lib/types";

const FUR: Record<Species, [string, string]> = {
  dog: ["#d9a566", "#a8713b"], cat: ["#c9ccd0", "#8f959b"], bird: ["#8dbf8a", "#5f9560"], rabbit: ["#efe5da", "#d3bfac"], fish: ["#eba087", "#c9715a"], other: ["#cbb79c", "#9c8566"],
};

/** Stand-in face for animals without a photo. */
export function Face({ species, className = "", fur, inner }: { species: Species; className?: string; fur?: [string, string]; /** Only the shapes, for use inside another drawing. */ inner?: boolean }) {
  const [a, b] = fur ?? FUR[species];
  const face = (
    <>
      {species === "dog" && <path d="M22 32C8 26 6 52 14 64c8 3 12-10 14-20ZM78 32c14-6 16 20 8 32-8 3-12-10-14-20Z" fill={b} />}
      {species === "cat" && <path d="M22 42 24 12 44 28ZM78 42 76 12 56 28Z" fill={a} stroke={b} strokeWidth="2" />}
      {species === "rabbit" && <path d="M34 36C24 4 40-4 44 32ZM66 36C76 4 60-4 56 32Z" fill={a} stroke={b} strokeWidth="2" />}
      {species === "bird" && <path d="M50 22q-4-14 6-18 0 8 4 18Z" fill={b} />}
      {species === "fish" && <path d="M78 54 98 34v40Z" fill={b} />}
      <ellipse cx="50" cy="55" rx="33" ry="31" fill={a} />
      {species !== "fish" && species !== "bird" && <ellipse cx="50" cy="67" rx="17" ry="14" fill="#fff" opacity=".85" />}
      <circle cx="37" cy="50" r="4" fill="#42182a" /><circle cx="63" cy="50" r="4" fill="#42182a" />
      {species === "bird" ? <path d="M43 58h14l-7 12Z" fill="#f0c46b" />
        : species === "fish" ? <circle cx="50" cy="68" r="4" fill="none" stroke="#42182a" strokeWidth="2.5" />
        : <path d="M45 60h10q0 6-5 6t-5-6ZM50 66v4m0 0q-5 5-9 1m9-1q5 5 9 1" fill="#42182a" stroke="#42182a" strokeWidth="1.6" strokeLinecap="round" />}
    </>
  );
  return inner ? face : <svg viewBox="0 0 100 100" className={className} aria-hidden="true">{face}</svg>;
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="9" r="6" fill="none" stroke="#42182a" strokeWidth="4" /><circle cx="32" cy="38" r="24" fill="#a52843" />
      <g fill="#fbe0d8"><ellipse cx="32" cy="45" rx="10" ry="8" /><circle cx="19" cy="36" r="4.5" /><circle cx="27" cy="27.5" r="4.5" /><circle cx="37" cy="27.5" r="4.5" /><circle cx="45" cy="36" r="4.5" /></g>
    </svg>
  );
}

/** A real animal for each kind of member. Decorative: the words beside it say the same. */
export function RolePic({ role, className = "" }: { role: Role; className?: string }) {
  return <img src={`/lane/${role}.webp`} alt="" width={640} height={640} loading="lazy" decoding="async" className={`object-cover ${role === "business" ? "object-[50%_20%]" : "object-[50%_45%]"} ${className}`} />;
}

/** A dog asleep on a gunny sack: nothing to see here yet. */
export function Napping({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 84" className={className} aria-hidden="true">
      <path d="M8 72q72-12 144 0-2 9-10 9H18q-8 0-10-9Z" fill="#f7c8c0" /><path d="M24 76h112" stroke="#e39a94" strokeWidth="2" strokeDasharray="5 5" />
      <path d="M46 70q-4-34 34-34 40 0 42 34Z" fill="#c08a5b" /><path d="M118 66q20 2 16-12" fill="none" stroke="#c08a5b" strokeWidth="8" strokeLinecap="round" />
      <ellipse cx="46" cy="58" rx="24" ry="17" fill="#c08a5b" /><path d="M52 42q18 0 14 22-14 2-18-12Z" fill="#7f5636" /><ellipse cx="29" cy="64" rx="11" ry="8" fill="#fff" opacity=".85" />
      <ellipse cx="21" cy="60" rx="4" ry="3" fill="#42182a" /><path d="M36 53q4 3 8 0" fill="none" stroke="#42182a" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M58 66q8 5 13-2" stroke="#d85c74" strokeWidth="4.5" fill="none" strokeLinecap="round" />
      <path d="M22 34h8l-8 9h8M36 18h6l-6 7h6" fill="none" stroke="#a3676e" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
/** Google's own four-colour mark, as their sign-in button rules ask. */
export function GoogleMark() {
  return <svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.700 1.200 9.200 3.600l6.900-6.900C35.900 2.400 30.500 0 24 0 14.600 0 6.500 5.400 2.600 13.200l8 6.200C12.400 13.700 17.700 9.500 24 9.500Z" /><path fill="#4285F4" d="M47 24.600c0-1.600-.2-3.100-.4-4.600H24v9h12.900c-.6 3-2.300 5.500-4.800 7.200l7.700 6C44.400 38 47 31.900 47 24.600Z" /><path fill="#FBBC05" d="M10.500 28.600a14.500 14.500 0 0 1 0-9.200l-8-6.200a24 24 0 0 0 0 21.600l8-6.200Z" /><path fill="#34A853" d="M24 48c6.500 0 11.900-2.100 15.900-5.800l-7.700-6c-2.200 1.500-4.900 2.300-8.200 2.300-6.300 0-11.600-4.200-13.500-9.900l-8 6.200C6.500 42.600 14.600 48 24 48Z" /></svg>;
}
