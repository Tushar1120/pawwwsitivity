"use client";
import { useSearchParams } from "next/navigation";
import { Members } from "@/components/Shell";
import { Profile } from "@/components/Profile";
export default function View() { const id = useSearchParams().get("id") ?? ""; return <Members what="see people's profiles"><Profile key={id} id={id} /></Members>; }
