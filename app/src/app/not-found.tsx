import { Button } from "@astryxdesign/core/Button";
import { Empty } from "@/components/ui";
export default function NotFound() { return <Empty level="h1" title="This page wandered off"><p className="mb-4">The link may be old or mistyped.</p><Button href="/" variant="primary" label="Go to Home" /></Empty>; }
