import Link from "next/link";
import { ChevronRight, Footprints, Stethoscope, Store } from "lucide-react";
import type { Listing } from "@/lib/types";
import { KINDS } from "@/lib/words";
import { Pic } from "./ui";
export const KIND_ICON = { vet: Stethoscope, shop: Store, care: Footprints } as const;
export function ListingRow({ l }: { l: Listing }) {
  const I = KIND_ICON[l.kind];
  return (
    <Link href={`/place/?id=${l.id}`} className="flex items-center gap-4 rounded-3xl bg-card p-4 transition-colors hover:bg-petal">
      <span className="grid size-16 shrink-0 place-items-center overflow-hidden rounded-2xl bg-marigold text-ink"><Pic path={l.photo} fallback={<I aria-hidden />} /></span>
      <span className="min-w-0 flex-1"><b className="-mb-1 block truncate pb-1 font-head text-[19px] leading-tight font-bold">{l.name}</b><span className="note block truncate">{KINDS[l.kind]}, {l.area}</span>{!!l.services.length && <span className="block truncate text-[15px]">{l.services.join(", ")}</span>}</span>
      {l.status !== "approved" ? <span className={`chip ${l.status === "pending" ? "bg-marigold/50" : "bg-blush text-ink"}`}>{l.status === "pending" ? "Being checked" : "Not approved"}</span> : <ChevronRight aria-hidden className="shrink-0 text-soft" size={20} />}
    </Link>
  );
}
