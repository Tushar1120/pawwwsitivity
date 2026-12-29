"use client";
import { Button } from "@astryxdesign/core/Button";
import { Empty } from "@/components/ui";
/** Shown if a page breaks while drawing, instead of a blank screen. */
export default function Broken({ reset }: { reset: () => void }) { return <Empty level="h1" title="This page did not open"><p className="mb-4">Your data is safe. Try once more, or go back to Home.</p><span className="flex justify-center gap-2"><Button variant="primary" label="Try again" onClick={reset} /><Button label="Go to Home" onClick={() => location.assign("/")} /></span></Empty>; }
