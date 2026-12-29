"use client";
import Link from "next/link";
import type { ReactNode } from "react";
import { Theme } from "@astryxdesign/core/theme";
import { LinkProvider } from "@astryxdesign/core/Link";
import { LayerProvider } from "@astryxdesign/core/Layer";
import { MeProvider } from "@/lib/me";
import { pawsitivityTheme } from "@/theme/pawsitivity.js";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <Theme theme={pawsitivityTheme} mode="light">
      <LinkProvider component={Link}>
        {/* The inset keeps messages above the bottom bar on phones. */}
        <LayerProvider toast={{ position: "bottomStart" }} inset={{ blockEnd: "var(--bar, 0px)" }}>
          <MeProvider>{children}</MeProvider>
        </LayerProvider>
      </LinkProvider>
    </Theme>
  );
}
