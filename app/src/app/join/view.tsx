"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { Banner } from "@astryxdesign/core/Banner";
import { Button } from "@astryxdesign/core/Button";
import { GoogleMark, RolePic } from "@/components/art";
import { AreaF, CheckF, Form, TextF } from "@/components/form";
import { Loading, Problem } from "@/components/ui";
import { api, isLocal, sessionReady, signIn, signOut, store } from "@/lib/api";
import { useLoad, useMe } from "@/lib/me";
import type { Area, Role } from "@/lib/types";
import { APP, ROLES } from "@/lib/words";

export default function View() {
  const { me, refresh, error } = useMe();
  const router = useRouter();
  const failed = useSearchParams().get("error");
  useEffect(() => { if (me && me.status !== "new") router.replace("/"); }, [me, router]);
  if (me === undefined) return error ? null : <Loading as="form" />;
  if (me && me.status !== "new") return <Loading as="form" />;
  return me === null ? <Start failed={!!failed} /> : <Finish needCode={me.invite_required} done={async () => { store.set("invite", null); await refresh(); router.replace("/"); }} />;
}

function Steps({ at }: { at: 1 | 2 | 3 }) {
  return <div className="mt-2 mb-6 flex gap-1.5" role="img" aria-label={`Step ${at} of 3`}>{[1, 2, 3].map((k) => <i key={k} className={`h-1.5 flex-1 rounded-full ${k <= at ? "bg-berry" : "bg-line"}`} />)}</div>;
}

function Google() {
  const { oops } = useMe();
  const [email, setEmail] = useState("");
  if (isLocal) return (
    <Form button="Sign in (test)" check={() => ({ email: !/^\S+@\S+\.\S+$/.test(email) && "Enter an email address, like meera@local.test" })} onSend={() => signIn(email)}>
      <TextF name="email" type="email" label="Test email" hint="Google sign-in is off in test mode. Try meera@local.test, admin@local.test, or any new email." value={email} onChange={setEmail} /></Form>);
  return <Button label="Continue with Google" icon={<GoogleMark />} size="lg" width="100%" className="border border-line bg-white" clickAction={async () => { try { await signIn(); } catch (e) { oops(e); } }} />;
}

function Start({ failed }: { failed: boolean }) {
  const [code, setCode] = useState("");
  const [ok, setOk] = useState<null | { email_locked?: boolean }>(null);
  const [member, setMember] = useState(false);
  useEffect(() => {
    const link = new URLSearchParams(location.search).get("invite");
    setCode(link ?? store.get("invite") ?? "");
    api<{ ok: boolean }>("check_invite", { p_code: "" }).then((r) => { if (r.ok) setOk({}); }).catch(() => {});
  }, []);
  const title = member ? "Welcome back" : ok ? "Your code works" : `Join ${APP}`;
  return (
    <div className="mx-auto max-w-md">
      {!member && <Steps at={1} />}
      <h1 className="text-[40px]">{title}</h1>
      {failed && <div role="alert" className="mt-4"><Banner status="error" title="Google sign-in did not finish. Please try again." /></div>}
      {member ? <><p className="mt-1.5 mb-6 text-soft">Use the Google account you joined with.</p><Google /></>
        : !ok ? <>
          <p className="mt-1.5 mb-6 text-soft">We are starting small in Indore, so joining needs an invite code.</p>
          <Form button="Continue" check={() => ({ code: !code.trim() && "Type the code from your invite" })} onSend={async () => {
            const r = await api<{ ok: boolean; email_locked?: boolean }>("check_invite", { p_code: code });
            if (!r.ok) throw new Error("This code is not valid or has already been used. Check the spelling, or ask for a new one.");
            store.set("invite", code.trim().toUpperCase()); setOk(r);
          }}><TextF name="code" label="Invite code" max={20} autoCapitalize="characters" className="[&_input]:text-center [&_input]:text-xl [&_input]:tracking-[.18em] [&_input]:uppercase" value={code} onChange={setCode} /></Form></>
          : <><p className="mt-1.5 mb-6 text-soft">{ok.email_locked ? "This code is for one email address. Use the Google account it was sent to." : "Now sign in. We take only your name and email from Google."}</p><Google /></>}
      <p className="mt-7 border-t border-line pt-4 text-center">{member ? "New here? " : "Already a member? "}<button className="link min-h-11 px-1" onClick={() => setMember(!member)}>{member ? "Use an invite code" : "Sign in"}</button></p>
      <p className="note mt-3 text-center">By joining you agree to the <Link className="underline" href="/terms/">Terms</Link> and <Link className="underline" href="/privacy/">Privacy policy</Link>.</p>
    </div>
  );
}

function Finish({ needCode, done }: { needCode: boolean; done: () => Promise<void> }) {
  const [role, setRole] = useState<Role | null>(null);
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [area, setArea] = useState<number | null>(null);
  const [adult, setAdult] = useState(false);
  const [code, setCode] = useState("");
  const { data: areas, error, reload } = useLoad(() => api<Area[]>("areas"), []);
  useEffect(() => { setCode(store.get("invite") ?? ""); sessionReady().then((s) => setName((n) => n || s.name)); }, []);
  if (step === 1) return (
    <div className="pb-24 sm:pb-0"><Steps at={2} /><h1 className="text-[36px]">What brings you here?</h1><p className="mt-1 mb-5 text-soft">Pick the closest one. You can change it later.</p>
      <div role="radiogroup" aria-label="What brings you here?" className="grid grid-cols-2 gap-3">{(Object.keys(ROLES) as Role[]).map((r, i, all) => { const on = role === r; return (
        <button key={r} role="radio" aria-checked={on} tabIndex={on || (!role && !i) ? 0 : -1} onClick={() => setRole(r)}
          onKeyDown={(e) => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); const k = (i + d + all.length) % all.length; setRole(all[k]); (e.currentTarget.parentElement!.children[k] as HTMLElement).focus(); }}
          className={`relative flex flex-col overflow-hidden rounded-3xl bg-card text-left after:pointer-events-none after:absolute after:inset-0 after:rounded-3xl after:ring-inset ${on ? "after:ring-3 after:ring-berry" : "after:ring-1 after:ring-line hover:after:ring-2 hover:after:ring-berry/50"}`}>
          <RolePic role={r} className="aspect-[4/3] w-full" /><span className="p-3.5"><b className="block font-head text-[21px] leading-tight font-bold">{ROLES[r].title}</b><span className="text-[15px] leading-snug text-soft">{ROLES[r].line}</span></span>
          {on && <span className="absolute top-2.5 right-2.5 grid size-7 place-items-center rounded-full bg-berry text-white"><Check size={18} strokeWidth={3} aria-hidden /></span>}</button>); })}</div>
      <div aria-live="polite">{role && <section key={role} className="mt-5 animate-rise rounded-2xl bg-petal p-5"><h2 className="h-sec">What you get</h2><ul className="mt-2.5 grid gap-2.5">{ROLES[role].gives.map((g) => <li key={g} className="flex gap-2.5"><Check aria-hidden className="mt-0.5 shrink-0 text-berry" size={20} />{g}</li>)}</ul></section>}</div>
      <div className="fixed inset-x-0 bottom-0 z-10 border-t border-line bg-paper p-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:static sm:mt-5 sm:border-0 sm:p-0"><Button variant="primary" size="lg" width="100%" label={role ? `Continue as ${ROLES[role].title.toLowerCase()}` : "Pick one to continue"} isDisabled={!role} onClick={() => { setStep(2); scrollTo(0, 0); }} /></div>
      <p className="mt-4 text-center"><button className="link min-h-11 px-2 text-[15px]" onClick={signOut}>Use a different account</button></p></div>);
  return (
    <div className="mx-auto max-w-md animate-rise"><Steps at={3} /><h1 className="mb-6 text-[36px]">Last thing: about you</h1>
      {error && <Problem text={error} retry={reload} />}
      <Form button="Start exploring" disabled={!areas} check={() => ({ name: !name.trim() && "Tell us what to call you", area: !area && "Choose the area you live in", code: needCode && !code.trim() && "Type the code from your invite", adult: !adult && "Pawsitivity is for people aged 18 and over" })}
        onSend={async () => { await api("join_app", { p_code: code, p_name: name, p_role: role, p_area: area, p_adult: adult }); await done(); }}>
        <TextF name="name" label="Your name" max={60} autoComplete="name" autoCapitalize="words" value={name} onChange={setName} />
        <AreaF label="Your area in Indore" hint="Others see only this area name, never your address." areas={areas ?? []} value={area} onChange={setArea} />
        {needCode && <TextF name="code" label="Invite code" max={20} autoCapitalize="characters" className="[&_input]:uppercase" value={code} onChange={setCode} />}
        <p className="rounded-2xl bg-blush px-4 py-3"><b className="font-semibold">Everything you post is public.</b> There are no private accounts yet, so share animals, not personal details.</p>
        <div><CheckF name="adult" label="I am 18 or older and I accept the Terms and Privacy policy" value={adult} onChange={setAdult} /><p className="note mt-1.5 pl-7">Read the <Link className="link" href="/terms/" target="_blank">Terms</Link> and <Link className="link" href="/privacy/" target="_blank">Privacy policy</Link>.</p></div>
      </Form><div className="mt-2"><Button variant="ghost" width="100%" label="Back" onClick={() => setStep(1)} /></div></div>
  );
}
