"use client";
import { Members } from "@/components/Shell";
import { Profile } from "@/components/Profile";
import { useMe } from "@/lib/me";
export default function View() { return <Members what="have a profile"><Mine /></Members>; }
function Mine() { const { user } = useMe(); return <Profile id={user!.id} own />; }
