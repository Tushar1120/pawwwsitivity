"use client";
import { useState } from "react";
import type { Species } from "@/lib/types";
import { Face } from "./art";

type House = { name: string; line: string; species: Species; fur?: [string, string] };
const LANE: House[] = [
  { name: "Bruno", line: "Labrador at number 1. Hears the fridge open from two floors up.", species: "dog" },
  { name: "Mishti", line: "Cat at number 2. The scooter seat is hers.", species: "cat" },
  { name: "Tota", line: "Parrot at number 3. Says “chai” at 5 pm.", species: "bird" },
  { name: "Sheru", line: "Belongs to number 4, and to everyone else.", species: "dog", fur: ["#8a6244", "#5b3f2b"] },
];

/** One house front, 100 wide and 200 tall, standing on y = 200. Each has its own roof, windows and clutter. */
function Front({ n }: { n: number }) {
  if (n === 0) return <>{/* flat terrace, water tank, washing line */}
    <path d="M64 26h22v20H64Z" fill="#21352b" /><path d="M61 22h28v6H61Z" fill="#21352b" /><path d="M8 32v14M50 30v16M8 33q21 6 42-2" stroke="#54665b" strokeWidth="1.5" fill="none" />
    <path d="M14 35h9v10h-9Z" fill="#f0c46b" /><path d="M27 36l11-1v12l-11-1Z" fill="#a13f57" />
    <path d="M0 46h100v154H0Z" fill="#f3cfd5" /><path d="M0 46h100v9H0Z" fill="#e3aeb8" />
    <Window x={12} y={68} /><Window x={58} y={68} /></>;
  if (n === 1) return <>{/* tiled roof, balcony with pots */}
    <path d="M6 66 22 40h56l16 26Z" fill="#a13f57" /><path d="M14 53h72M22 41v25M36 40v26M50 40v26M64 40v26M78 41v25" stroke="#8a3249" strokeWidth="1.5" />
    <path d="M3 66h94v134H3Z" fill="#fff" /><path d="M32 74h36v32H32Z" fill="#bcd3cf" /><path d="M50 74v32" stroke="#fff" strokeWidth="2.5" />
    <path d="M14 92h72M14 108h72M18 92v16M27 92v16M36 92v16M45 92v16M55 92v16M64 92v16M73 92v16M82 92v16" stroke="#33694c" strokeWidth="2.4" />
    <path d="M18 91q-5-10 1-14 5 5 2 14ZM80 91q6-9 1-15-5 5-3 15Z" fill="#6d9a6b" /></>;
  if (n === 2) return <>{/* tall yellow house with jali and a stepped top */}
    <path d="M14 14h72v14H14Z" fill="#e6b95c" /><path d="M4 28h92v172H4Z" fill="#f6dfa8" /><path d="M4 28h92v7H4Z" fill="#e6b95c" />
    <path d="M30 14q20-16 40 0Z" fill="#e6b95c" />
    <path d="M22 48h56v30H22Z" fill="#8a5d1f" /><path d="M31 48v30M40 48v30M50 48v30M60 48v30M69 48v30M22 58h56M22 68h56" stroke="#f6dfa8" strokeWidth="2.6" />
    <path d="M18 96h64" stroke="#e6b95c" strokeWidth="4" /></>;
  return <>{/* one floor over a little shop front with an awning */}
    <path d="M2 58h96v142H2Z" fill="#c4dcd8" /><path d="M0 52h100v8H0Z" fill="#8fb8b2" />
    <path d="M70 52V34M64 34h12M66 28h8" stroke="#54665b" strokeWidth="2" fill="none" />
    <Window x={12} y={72} /><Window x={58} y={72} />
    <path d="M2 100h96l-6 14H8Z" fill="#fff" /><path d="M2 100h14l-3 14H8ZM30 100h14v14H31ZM58 100h13l-1 14H58ZM86 100h12l-6 14h-7Z" fill="#a13f57" /></>;
}
function Window({ x, y }: { x: number; y: number }) {
  return <><path d={`M${x} ${y}h30v24h-30Z`} fill="#fff" /><path d={`M${x + 3} ${y + 3}h11v18h-11ZM${x + 16} ${y + 3}h11v18h-11Z`} fill="#5d8a86" /></>;
}

/** The example lane on the guest page: knock on a door and see who opens. */
export function Lane() {
  const [met, setMet] = useState<number[]>([]);
  const last = met.at(-1);
  return (
    <div className="-mx-4 overflow-hidden bg-[#dcebe0] sm:mx-0 sm:rounded-3xl">
      <div className="relative px-1.5 pt-7 sm:px-8 sm:pt-10">
        {/* overhead wires, as on every lane */}
        <svg viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden className="absolute inset-x-0 top-2 h-9 w-full sm:h-12"><path d="M0 8q100 22 200 8t200 2M0 14q110 20 210 8t190 0" fill="none" stroke="#54665b" strokeWidth="1" vectorEffect="non-scaling-stroke" /></svg>
        <div className="relative grid grid-cols-4 items-end sm:gap-1">
          {LANE.map((h, i) => { const on = met.includes(i); return (
            <button key={h.name} aria-pressed={on} aria-label={on ? `Door ${i + 1}: ${h.name}` : `Knock on door ${i + 1}`} onClick={() => setMet([...met.filter((x) => x !== i), i])} className="group relative block focus-visible:z-10 focus-visible:-outline-offset-4">
              <svg viewBox="0 0 100 200" className="block w-full" aria-hidden>
                <Front n={i} />
                <path d="M26 200v-52q0-24 24-24t24 24v52Z" fill="#fff" /><clipPath id={`d${i}`}><path d="M30 200v-50q0-21 20-21t20 21v50Z" /></clipPath>
                <g clipPath={`url(#d${i})`}><path d="M30 126h40v74H30Z" fill="#21352b" />
                  {on && <svg x="29" y="152" width="42" height="48" viewBox="0 0 100 114"><g className="peek"><Face species={h.species} fur={h.fur} inner /></g></svg>}
                  <g className="door" style={{ transform: on ? "scaleX(.14)" : undefined }}>
                    <path d="M30 126h40v74H30Z" fill="#33694c" /><path d="M35 152h12v18H35ZM53 152h12v18H53ZM35 176h12v20H35ZM53 176h12v20H53Z" fill="#28543d" />
                    <text x="50" y="147" textAnchor="middle" fontSize="13" fontWeight="600" fill="#fff" style={{ fontFamily: "var(--font-baloo)" }}>{i + 1}</text><circle cx="65" cy="173" r="2.2" fill="#f0c46b" />
                  </g></g>
                {/* step and a marigold string that brightens when you point at the door */}
                <path d="M22 200h56v-4H22Z" fill="#bccbbb" /><path d="M22 154v-6q0-28 28-28t28 28v6" fill="none" stroke="#e2952f" strokeWidth="3.4" strokeDasharray=".1 4.4" strokeLinecap="round" className="opacity-70 transition-opacity group-hover:opacity-100" />
              </svg>
            </button>); })}
        </div>
      </div>
      <div className="flex min-h-24 items-center gap-4 bg-ink px-5 py-4 text-white sm:px-8" aria-live="polite">
        {last === undefined ? <p className="text-[17px]">This lane is made up. Yours is not. Knock on a door.</p>
          : <><span key={last} className={`tag swing shrink-0 ${last === 3 ? "tag-street" : ""}`}>{LANE[last].name}</span><p>{LANE[last].line}{met.length === 4 && <b className="block font-semibold text-brass">That is all four. Now meet the real ones.</b>}</p></>}
      </div>
    </div>
  );
}
