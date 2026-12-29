import "./globals.css"; // first: it sets the style layer order
import type { Metadata, Viewport } from "next";
import { Baloo_2, Mukta } from "next/font/google";
import { Providers } from "@/components/Providers";
import { Shell } from "@/components/Shell";

const baloo = Baloo_2({ subsets: ["latin", "devanagari"], variable: "--font-baloo", weight: ["600", "700"] });
const mukta = Mukta({ subsets: ["latin", "devanagari"], variable: "--font-mukta", weight: ["400", "600"] });

const title = "Pawsitivity: every animal on your lane";
const description = "Meet the pets and street animals around you in Indore. Share their photos, find vets and people who care.";
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: { default: title, template: "%s | Pawsitivity" },
  description,
  openGraph: { type: "website", siteName: "Pawsitivity", locale: "en_IN", title, description, images: [{ url: "/og.png", width: 1200, height: 630, alt: "A lane in Indore with four front doors and the animals who live there" }] },
  twitter: { card: "summary_large_image" },
  appleWebApp: { capable: true, title: "Pawsitivity", statusBarStyle: "default" },
  formatDetection: { telephone: false },
};
export const viewport: Viewport = { themeColor: "#f5f8f2", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${baloo.variable} ${mukta.variable}`}>
      <body><Providers><Shell>{children}</Shell></Providers></body>
    </html>
  );
}
