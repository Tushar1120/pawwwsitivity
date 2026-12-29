import Link from "next/link";
import { ChevronRight, Footprints, Stethoscope, Store } from "lucide-react";
import type { Listing } from "@/lib/types";
import { KINDS } from "@/lib/words";
import { Pic } from "./ui";
export const KIND_ICON = { vet: Stethoscope, shop: Store, care: Footprints } as const;
export function ListingRow({ l }: { l: Listing }) {
  const I = KIND_ICON[l.kind];
  return (
    <Link href={`/place/?id=${l.id}`} className="row py-3">
      <span className="grid size-14 shrink-0 place-items-center overflow-hidden rounded-xl bg-mint text-leaf"><Pic path={l.photo} fallback={<I aria-hidden />} /></span>
      <span className="min-w-0 flex-1"><b className="block truncate text-[17px] leading-tight font-semibold">{l.name}</b><span className="note block truncate">{KINDS[l.kind]}, {l.area}</span>{!!l.services.length && <span className="block truncate text-[15px]">{l.services.join(", ")}</span>}</span>
      {l.status !== "approved" ? <span className={`chip ${l.status === "pending" ? "bg-brass/50" : "bg-blush text-rose"}`}>{l.status === "pending" ? "Being checked" : "Not approved"}</span> : <ChevronRight aria-hidden className="shrink-0 text-soft" size={20} />}
    </Link>
  );
}
