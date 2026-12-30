"use client";
import { useEffect, useState } from "react";

const LANE = [
  { name: "Bruno", line: "Labrador at number 1. Hears the fridge open from two floors up.", photo: "bruno", tall: "h-[84%]", door: "bg-coral", at: "object-[50%_75%]" },
  { name: "Mishti", line: "Cat at number 2. The scooter seat is hers.", photo: "mishti", tall: "h-full", door: "bg-marigold", at: "" },
  { name: "Tota", line: "Parrot at number 3. Says “chai” at 5 pm.", photo: "tota", tall: "h-[77%]", door: "bg-berry text-paper", at: "object-[60%_50%]" },
  { name: "Sheru", line: "Belongs to number 4, and to everyone else.", photo: "sheru", tall: "h-[93%]", door: "bg-paper", at: "", street: true },
];

/** The example lane on the guest page: knock on a door and see who opens. */
export function useLane() {
  const [met, setMet] = useState<number[]>([]);
  // Two doors open by themselves, so nobody has to guess what the others do.
  useEffect(() => { const t = setTimeout(() => setMet((m) => (m.length ? m : [0, 3])), 450); return () => clearTimeout(t); }, []);
  return { met, open: (i: number) => setMet((m) => [...m.filter((x) => x !== i), i]) };
}

export function Doors({ met, open, className = "" }: ReturnType<typeof useLane> & { className?: string }) {
  return (
    <div className={`grid grid-cols-4 items-end gap-1.5 sm:gap-4 ${className}`}>
      {LANE.map((h, i) => { const on = met.includes(i); return (
        <button key={h.name} aria-pressed={on} aria-label={on ? `Door ${i + 1}: ${h.name}` : `Knock on door ${i + 1}`} onClick={() => open(i)} className={`knock relative block overflow-hidden rounded-t-full bg-ink focus-visible:-outline-offset-4 ${on ? "is-open" : ""} ${h.tall}`}>
          <img src={`/lane/${h.photo}.webp`} alt="" width={480} height={800} fetchPriority={i === 0 || i === 3 ? "high" : undefined} decoding="async" className={`absolute inset-0 size-full object-cover ${h.at}`} />
          <span aria-hidden className={`door absolute -inset-px ${h.door} ${on ? "door-open" : ""}`}>
            <b className="absolute inset-x-0 top-[24%] text-center font-head text-[clamp(1.7rem,4.6vw,4.2rem)] leading-none font-bold">{i + 1}</b>
            <i className="absolute inset-x-[18%] top-[46%] h-[20%] rounded-lg bg-ink/13 sm:rounded-xl" /><i className="absolute inset-x-[18%] top-[71%] h-[21%] rounded-lg bg-ink/13 sm:rounded-xl" />
            <i className={`absolute top-[67%] right-[6%] size-2 rounded-full sm:size-4 ${i === 2 ? "bg-marigold" : "bg-ink"}`} />
          </span>
        </button>); })}
    </div>
  );
}

export function WhoOpened({ met }: { met: number[] }) {
  const last = met.at(-1); const all = met.length === LANE.length;
  return (
    <div className="bg-ink text-paper"><div aria-live="polite" className="mx-auto flex min-h-24 max-w-[1360px] flex-col justify-center gap-x-6 gap-y-2 px-4 py-4 sm:px-8 lg:flex-row lg:items-center lg:justify-start">
      {last !== undefined && <p className="flex items-center gap-3.5 text-read leading-snug "><span key={last} className={`tag swing shrink-0 ${LANE[last].street ? "tag-street" : ""}`}>{LANE[last].name}</span>{LANE[last].line}</p>}
      <p className={`text-blush ${last !== undefined ? "text-small lg:ml-auto lg:text-read" : "text-read"}`}>{all ? "That is all four. Now meet the real ones." : "This lane is made up. Yours is not. Knock on a door."}</p>
    </div></div>
  );
}
