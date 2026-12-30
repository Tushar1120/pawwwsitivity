"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { SendHorizontal } from "lucide-react";
import { Button } from "@astryxdesign/core/Button";
import { IconButton } from "@astryxdesign/core/IconButton";
import { PostCard, ReportSheet } from "@/components/PostCard";
import { Confirm } from "@/components/form";
import { Avatar, Empty, Loading, PageHead, Problem } from "@/components/ui";
import { api } from "@/lib/api";
import { useLoad, useMe } from "@/lib/me";
import type { Comment, Post } from "@/lib/types";
import { ago, count } from "@/lib/words";

export default function View() {
  const id = useSearchParams().get("id") ?? "";
  const { me, user, toast, oops } = useMe();
  const { data: p, error, reload } = useLoad(async () => (me === undefined ? undefined : api<(Post & { thread: Comment[] }) | null>("post", { p_id: id })), [id, me === undefined, user?.id]);
  const [body, setBody] = useState(""); const [busy, setBusy] = useState(false); const [rep, setRep] = useState<string | null>(null); const [del, setDel] = useState<string | null>(null);
  const box = useRef<HTMLTextAreaElement>(null); const jumped = useRef(false);
  useEffect(() => { if (p && !jumped.current) { jumped.current = true; if (location.hash === "#comments") document.getElementById("comments")?.scrollIntoView(); } }, [p]);
  const head = <PageHead title={p ? `${p.author.name.split(" ")[0]}'s post` : "Post"} back />;
  if (error) return <>{head}<Problem text={error} retry={reload} /></>;
  if (p === undefined) return <>{head}<Loading as="feed" /></>;
  if (p === null) return <>{head}<Empty title="This post is not available"><p className="mb-4">It may have been deleted.</p><Button href="/" label="Go to Home" /></Empty></>;
  const send = async (e?: React.FormEvent) => {
    e?.preventDefault(); if (!body.trim() || busy) return; setBusy(true);
    try { await api("add_comment", { p_post: p.id, p_body: body }); setBody(""); if (box.current) box.current.style.height = ""; await reload(); requestAnimationFrame(() => document.querySelector("#comments li:last-child")?.scrollIntoView({ block: "center" })); } catch (x) { oops(x); } setBusy(false);
  };
  return (
    <div className="mx-auto max-w-[600px] lg:max-w-none">{head}<div className="lg:grid lg:grid-cols-[minmax(0,560px)_minmax(0,1fr)] lg:items-start lg:gap-14"><PostCard key={p.id} post={p} first full onGone={() => location.assign("/")} /><div>
      <section id="comments" className="mt-6 scroll-mt-24 border-t border-line pt-5 lg:mt-0 lg:border-0 lg:pt-1"><h2 className="h-sec mb-2">{p.thread.length ? count(p.thread.length, "comment") : "Comments"}</h2>
        {!p.thread.length && <p className="text-soft">No comments yet. Say something kind.</p>}
        <ul>{p.thread.map((c) => { const face = <Avatar p={c.author} className="size-10" />; return <li key={c.id} className="flex gap-3 py-2.5">{user ? <Link href={`/u/?id=${c.author.id}`} aria-label={c.author.name} className="self-start rounded-full">{face}</Link> : face}<div className="min-w-0 flex-1"><p className="w-fit max-w-full rounded-2xl rounded-tl-md bg-card px-3.5 py-2 [overflow-wrap:anywhere] whitespace-pre-line"><b className="block text-[15px] leading-snug font-semibold">{c.author.name}</b>{c.body}</p>
          <p className="flex items-center gap-1 pl-3.5 text-[14px] text-soft">{ago(c.at)}{c.can_delete && <button className="min-h-9 px-2 font-semibold hover:underline" onClick={() => setDel(c.id)}>Delete</button>}{user && c.author.id !== user.id && <button className="min-h-9 px-2 font-semibold hover:underline" onClick={() => setRep(c.id)}>Report</button>}</p></div></li>; })}</ul>
      </section>
      {user ? <form onSubmit={send} className="sticky bottom-[calc(4rem+env(safe-area-inset-bottom))] z-10 -mx-4 mt-3 flex items-end gap-2 border-t border-line bg-paper px-4 py-2.5 sm:-mx-8 sm:px-8 md:bottom-0 md:mx-0 md:px-0 md:py-4">
        <span className="py-0.5"><Avatar p={user} className="size-10" /></span>
        <textarea ref={box} aria-label="Your comment" name="comment" rows={1} maxLength={500} placeholder="Say something kind…" value={body} onChange={(e) => { setBody(e.target.value); e.target.style.height = "auto"; e.target.style.height = Math.min(e.target.scrollHeight + 2, 140) + "px"; }}
          onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey && matchMedia("(pointer: fine)").matches && !e.nativeEvent.isComposing) { e.preventDefault(); send(); } }}
          className="min-h-11 min-w-0 flex-1 resize-none rounded-xl border border-[#a3676e] bg-card px-3.5 py-2.5 leading-snug placeholder:text-soft" />
        <IconButton type="submit" variant="primary" label="Send comment" icon={<SendHorizontal size={20} aria-hidden />} isLoading={busy} isDisabled={!body.trim()} /></form>
        : <div className="mt-4"><Button href="/join/" variant="primary" label="Join to comment" /></div>}</div></div>
      {rep && <ReportSheet type="comment" id={rep} onClose={() => setRep(null)} />}
      {del && <Confirm title="Delete this comment?" text="This cannot be undone." button="Delete" onClose={() => setDel(null)} onYes={async () => { await api("delete_comment", { p_id: del }); setDel(null); toast("Deleted."); await reload(); }} />}</div>
  );
}
