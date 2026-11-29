import type { Metadata, Viewport } from "next";
import "./globals.css";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: `${siteConfig.name} | ${siteConfig.positioning}`,
  description:
    "A premium digital preview concept for Paras Enterprises, Indore — bringing building material discovery and project enquiries into one clear experience.",
  keywords: [
    "Paras Enterprises",
    "building materials",
    "building material supplier",
    "construction materials",
    "Indore"
  ],
  openGraph: {
    title: `${siteConfig.name} | Building Material Solutions`,
    description:
      "Explore a considered range of building material categories and send a project enquiry.",
    type: "website",
    locale: "en_IN"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#191b19"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
