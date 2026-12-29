"use client";
import { useState } from "react";
import { Ban, Ellipsis, Flag, Trash2 } from "lucide-react";
import { DropdownMenu } from "@astryxdesign/core/DropdownMenu";
import { RadioList, RadioListItem } from "@astryxdesign/core/RadioList";
import { api } from "@/lib/api";
import { useMe } from "@/lib/me";
import { REASONS } from "@/lib/words";
import { Confirm, Form, Sheet, TextF } from "./form";
import type { MenuProps } from "./PostCard";

const DEL = { post: ["delete_post", "post"], pet: ["delete_pet", "profile"], listing: ["delete_listing", "listing"], user: ["", ""] } as const;

/** Delete for your own things; report and block for everyone else's. */
export function Menu({ type, id, mine, person, onGone, extra = [] }: MenuProps) {
  const [shown, setShown] = useState(true);
  const [open, setOpen] = useState<null | "report" | "delete" | "block">(null);
  const { toast } = useMe();
  const close = () => setOpen(null);
  const [fn, word] = DEL[type];
  const items = [...extra, ...(mine
    ? [{ label: `Delete this ${word}`, icon: <Trash2 size={20} />, variant: "destructive" as const, onClick: () => setOpen("delete") }]
    : [{ label: "Report", icon: <Flag size={20} />, onClick: () => setOpen("report") }, ...(person ? [{ label: `Block ${person.name}`, icon: <Ban size={20} />, variant: "destructive" as const, onClick: () => setOpen("block") }] : [])])];
  return (
    <>
      <DropdownMenu isMenuOpen={shown} onOpenChange={setShown} button={{ label: "More options", icon: <Ellipsis aria-hidden />, isIconOnly: true, variant: "ghost" }} hasChevron={false} alignment="end" presentation="adaptive" menuWidth={220} items={items} />
      {open === "report" && <ReportSheet type={type} id={id} onClose={close} />}
      {open === "delete" && <Confirm title={`Delete this ${word}?`} text="This cannot be undone." button="Delete" onClose={close} onYes={async () => { await api(fn, { p_id: id }); close(); toast("Deleted."); onGone?.(); }} />}
      {open === "block" && person && <Confirm title={`Block ${person.name}?`} text="You will not see each other anywhere on Pawsitivity. They are not told. You can undo this in Settings." button="Block" onClose={close}
        onYes={async () => { await api("block_user", { p_user: person.id }); close(); toast(`${person.name} is blocked.`); onGone?.(); }} />}
    </>
  );
}
export function ReportSheet({ type, id, onClose }: { type: string; id: string; onClose: () => void }) {
  const { toast } = useMe();
  const [reason, setReason] = useState(""); const [note, setNote] = useState("");
  return (
    <Sheet title="What is wrong?" onClose={onClose}><Form button="Send report" disabled={!reason} onSend={async () => { await api("report", { p_type: type, p_id: id, p_reason: reason, p_note: note }); toast("Report sent. An admin will look at it."); onClose(); }}>
      <RadioList label="Reason" isLabelHidden value={reason} onChange={(v: string) => setReason(v)}>{REASONS.map((r) => <RadioListItem key={r} value={r} label={r} />)}</RadioList>
      <TextF name="note" label="Anything to add?" optional rows={2} max={500} value={note} onChange={setNote} /></Form></Sheet>
  );
}
