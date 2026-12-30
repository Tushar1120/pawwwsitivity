"use client";
import dynamic from "next/dynamic";
import { Camera, X } from "lucide-react";
import { createContext, useContext, useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { AlertDialog } from "@astryxdesign/core/AlertDialog";
import { Banner } from "@astryxdesign/core/Banner";
import { BottomSheet } from "@astryxdesign/core/BottomSheet";
import { Button } from "@astryxdesign/core/Button";
import { CheckboxInput } from "@astryxdesign/core/CheckboxInput";
import { Dialog } from "@astryxdesign/core/Dialog";
import { Selector } from "@astryxdesign/core/Selector";
import { Skeleton } from "@astryxdesign/core/Skeleton";
import { TextArea } from "@astryxdesign/core/TextArea";
import { TextInput } from "@astryxdesign/core/TextInput";
import { ToggleButton } from "@astryxdesign/core/ToggleButton";
import { useMediaQuery } from "@astryxdesign/core/hooks";
import { uploadPhoto } from "@/lib/api";
import { useMe } from "@/lib/me";
import type { Area } from "@/lib/types";
import { Pic } from "./ui";

// The calendar is heavy, and only two forms have a date.
const DateInput = dynamic(() => import("@astryxdesign/core/DateInput").then((m) => m.DateInput), { ssr: false, loading: () => <Skeleton height={72} radius={3} /> });

/* ---------- Overlays ---------- */

/** Slides up on phones, opens in the middle on larger screens. */
export function Sheet({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const [open, setOpen] = useState(true);
  const wide = useMediaQuery("(min-width: 640px)");
  const change = (v: boolean) => { if (!v) { setOpen(false); setTimeout(onClose, 240); } };
  const body = <><div className="mb-4 flex items-start gap-3"><h2 className="flex-1 pt-1.5 text-[23px] [overflow-wrap:anywhere]">{title}</h2><button onClick={() => change(false)} aria-label="Close" className="icon-btn -mt-0.5 -mr-2"><X aria-hidden /></button></div>{children}</>;
  return wide
    ? <Dialog isOpen={open} onOpenChange={change} width={460} maxHeight="86dvh" padding={5} aria-label={title}>{body}</Dialog>
    : <BottomSheet isOpen={open} onOpenChange={change} label={title} height="hug" padding={4}><div className="pb-[env(safe-area-inset-bottom)]">{body}</div></BottomSheet>;
}
/** Asks once before something that cannot be undone. */
export function Confirm({ title, text, button, onYes, onClose }: { title: string; text: string; button: string; onYes: () => Promise<unknown>; onClose: () => void }) {
  const [busy, setBusy] = useState(false);
  const { oops } = useMe();
  return <AlertDialog isOpen onOpenChange={(v) => { if (!v && !busy) onClose(); }} title={title} description={text} actionLabel={button} isActionLoading={busy}
    onAction={async () => { setBusy(true); try { await onYes(); } catch (e) { oops(e); setBusy(false); } }} />;
}

/* ---------- Forms ---------- */

type Errs = Record<string, string | false | null | undefined>;
const FormCx = createContext<Errs>({});
const useStatus = (name?: string) => { const e = useContext(FormCx)[name ?? ""]; return e ? ({ type: "error", message: e } as const) : undefined; };

/**
 * Blocks double sending. `check` returns a message per field name; after the first failed try the
 * messages stay live next to their fields and the first wrong field gets the focus.
 * `guard` warns before unsaved changes are lost.
 */
export function Form({ onSend, button, children, className = "", disabled, check, guard, sticky }: { onSend: () => Promise<unknown>; button: string; children: ReactNode; className?: string; disabled?: boolean; check?: () => Errs; guard?: boolean; sticky?: boolean }) {
  const [busy, setBusy] = useState(false);
  const [tried, setTried] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const ref = useRef<HTMLFormElement>(null);
  const dirty = useRef(false);
  const errs = tried && check ? check() : {};
  useEffect(() => {
    if (!guard) return;
    const f = (e: BeforeUnloadEvent) => { if (dirty.current) e.preventDefault(); };
    addEventListener("beforeunload", f); return () => removeEventListener("beforeunload", f);
  }, [guard]);
  const send = async (e: FormEvent) => {
    e.preventDefault(); e.stopPropagation(); if (busy || disabled) return;
    const bad = Object.entries(check?.() ?? {}).find(([, m]) => m)?.[0];
    if (bad) {
      setTried(true); setErr(null);
      const el = ref.current?.querySelector<HTMLElement>(`[data-f="${bad}"]`);
      el?.scrollIntoView({ block: "center" });
      return el?.querySelector<HTMLElement>("input:not([type=file]), textarea, button, [tabindex]")?.focus({ preventScroll: true });
    }
    setBusy(true); setErr(null);
    try { await onSend(); dirty.current = false; } catch (x) { setErr((x as Error).message); } finally { setBusy(false); }
  };
  return (
    <FormCx.Provider value={errs}>
      <form ref={ref} noValidate onSubmit={send} onInput={() => { dirty.current = true; }} className={`grid gap-5 ${className}`}>{children}
        <div className={`grid gap-3 ${sticky ? "sticky bottom-[calc(4rem+env(safe-area-inset-bottom))] z-10 -mx-4 border-t border-line bg-paper px-4 py-3 md:static md:mx-0 md:border-0 md:bg-transparent md:p-0" : ""}`}>
          {err && <div role="alert"><Banner status="error" title={err} /></div>}
          <Button type="submit" variant="primary" label={button} isLoading={busy} isDisabled={disabled} width="100%" />
        </div>
      </form>
    </FormCx.Provider>
  );
}

type Base = { name: string; label: string; hint?: string; optional?: boolean; hidden?: boolean };
export function TextF({ name, label, hint, optional, hidden, value, onChange, max, rows, ...rest }: Base & { value: string; onChange: (v: string) => void; max?: number; rows?: number; type?: "text" | "email" | "tel" | "search"; placeholder?: string; autoComplete?: string; inputMode?: "text" | "tel" | "email" | "numeric" | "decimal"; autoCapitalize?: "characters" | "words" | "off"; onEnter?: () => void; focus?: boolean; className?: string }) {
  const status = useStatus(name);
  const { focus, className, inputMode, autoCapitalize, onEnter, type, ...shared } = rest;
  const p = { label, description: hint, isOptional: optional, isLabelHidden: hidden, value, onChange: (v: string) => onChange(max ? v.slice(0, max) : v), status, htmlName: name, width: "100%", hasAutoFocus: focus, autoComplete: "off", ...shared };
  return <div data-f={name} className={className}>{rows
    ? <TextArea {...p} rows={rows} />
    : <TextInput {...p} type={type} inputMode={inputMode} autoCapitalize={autoCapitalize} hasSpellCheck={type === "email" || autoCapitalize === "characters" ? false : undefined} hasClear={type === "search"} onEnter={onEnter} />}</div>;
}
export function SelectF({ name, label, hint, optional, clear = optional, hidden, value, onChange, options, search, placeholder }: Base & { /** Lets people go back to "not chosen". */ clear?: boolean; value: string; onChange: (v: string) => void; options: { value: string; label: string }[]; search?: boolean; placeholder?: string }) {
  const status = useStatus(name);
  return <div data-f={name}><Selector label={label} description={hint} isOptional={optional} isLabelHidden={hidden} options={options} placeholder={placeholder ?? "Choose"} status={status} htmlName={name} width="100%"
    hasSearch={search} presentation="adaptive" {...(clear ? { hasClear: true as const, value: value || null } : { value: value || undefined })} onChange={(v: string | null) => onChange(v ?? "")} /></div>;
}
export function AreaF({ areas, value, onChange, label = "Area", hint, hidden }: { areas: Area[]; value: number | null; onChange: (v: number) => void; label?: string; hint?: string; hidden?: boolean }) {
  return <SelectF name="area" label={label} hint={hint} hidden={hidden} search placeholder="Choose your area" options={areas.map((a) => ({ value: String(a.id), label: a.name }))} value={value ? String(value) : ""} onChange={(v) => v && onChange(+v)} />;
}
export function DateF({ name, label, hint, optional, value, onChange, max }: Base & { value: string; onChange: (v: string) => void; max?: string }) {
  const status = useStatus(name);
  return <div data-f={name}><DateInput label={label} description={hint} isOptional={optional} value={(value || undefined) as never} onChange={(v) => onChange(v ?? "")} max={max as never} hasClear status={status} width="100%" /></div>;
}
export function CheckF({ name, label, hint, value, onChange }: { name: string; label: string; hint?: string; value: boolean; onChange: (v: boolean) => void }) {
  const status = useStatus(name);
  return <div data-f={name}><CheckboxInput label={label} description={hint} value={value} onChange={onChange} status={status} htmlName={name} /></div>;
}
export function Picks({ label, options, value, onChange, max = 6 }: { label: string; options: string[]; value: string[]; onChange: (v: string[]) => void; max?: number }) {
  const id = useId();
  return (
    <div role="group" aria-labelledby={id}><p id={id} className="mb-2 font-semibold">{label}</p><div className="flex flex-wrap gap-2">
      {options.map((o) => { const on = value.includes(o); return <ToggleButton key={o} label={o} isPressed={on} isDisabled={!on && value.length >= max} onPressedChange={() => onChange(on ? value.filter((x) => x !== o) : [...value, o])} />; })}
    </div></div>
  );
}

export function PhotoField({ value, onChange, fallback, animal }: { value: string | null; onChange: (p: string | null) => void; fallback: ReactNode; /** Animals get a door, people and places a circle. */ animal?: boolean }) {
  const { oops } = useMe();
  const [busy, setBusy] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  return (
    <div className="flex items-center gap-4">
      <span className={`shrink-0 bg-petal ${animal ? "arch h-30 w-24" : "block size-24 overflow-hidden rounded-full"}`}><Pic path={value} fallback={fallback} /></span>
      <div className="flex flex-wrap gap-2">
        <Button label={value ? "Change photo" : "Add photo"} icon={<Camera size={20} aria-hidden />} isLoading={busy} onClick={() => input.current?.click()} />
        <input ref={input} type="file" accept="image/*" className="hidden" aria-label="Photo" onChange={async (e) => {
          const f = e.target.files?.[0]; e.target.value = ""; if (!f) return;
          setBusy(true); try { onChange(await uploadPhoto(f)); } catch (x) { oops(x); } setBusy(false);
        }} />
        {value && <Button variant="ghost" label="Remove" onClick={() => onChange(null)} />}
      </div>
    </div>
  );
}
