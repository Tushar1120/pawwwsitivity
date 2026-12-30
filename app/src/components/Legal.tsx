import type { ReactNode } from "react";
import { CONTACT } from "@/lib/words";
const id = (h: string) => h.toLowerCase().replace(/[^a-z0-9]+/g, "-");
export function Legal({ title, items }: { title: string; items: [string, ReactNode][] }) {
  return <article className="max-w-[62ch]"><h1 className="h-page">{title}</h1><p className="note mt-1 mb-5">Last changed: 29 December 2026</p>
    <nav aria-label="On this page" className="mb-8 rounded-2xl bg-petal p-4"><ul className="grid gap-x-6 sm:grid-cols-2">{[...items.map(([h]) => h), "Contact and complaints"].map((h) => <li key={h}><a className="link inline-block py-1.5 text-[15px]" href={`#${id(h)}`}>{h}</a></li>)}</ul></nav>
    {items.map(([h, t]) => <section key={h} id={id(h)} className="mb-7 scroll-mt-6"><h2 className="h-sec mb-1.5">{h}</h2><div className="grid gap-2">{t}</div></section>)}
    <section id="contact-and-complaints" className="scroll-mt-6"><h2 className="h-sec mb-1.5">Contact and complaints</h2><p>{CONTACT ? <>Write to <a className="link" href={`mailto:${CONTACT}`}>{CONTACT}</a>.</> : "Contact address will be added before launch."}</p></section></article>;
}
