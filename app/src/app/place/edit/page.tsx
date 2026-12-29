import type { Metadata } from "next";
import { Suspense } from "react";
import { Loading } from "@/components/ui";
import View from "./view";
export const metadata: Metadata = { title: "Edit listing" };
export default function Page() { return <Suspense fallback={<Loading as="form" />}><View /></Suspense>; }
