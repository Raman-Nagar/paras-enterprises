import type { Metadata, Viewport } from "next";
import { DM_Sans, Manrope } from "next/font/google";
import "./globals.css";
import { businessConfig } from "@/data/business";
import { buildPageMetadata, getVerifiedLocalBusinessJsonLd } from "@/lib/seo";
import { MotionProvider } from "@/components/ui/Reveal";
import { QuoteBuilderProvider } from "@/components/products/QuoteBuilderContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingAction } from "@/components/layout/FloatingAction";
import { QuoteBuilderDrawer } from "@/components/products/EnquiryBuilder";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap"
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap"
});

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: `${businessConfig.businessName} | ${businessConfig.positioning}`,
    description: businessConfig.description,
    path: "/"
  }),
  metadataBase: new URL(businessConfig.siteUrl)
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#171B20"
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  const localBusinessJsonLd = getVerifiedLocalBusinessJsonLd();

  return (
    <html lang="en" className={`${manrope.variable} ${dmSans.variable}`}>
      <body className="flex min-h-dvh flex-col bg-[#F7F6F2] text-[#20252B] antialiased">
        {localBusinessJsonLd && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(localBusinessJsonLd)
            }}
          />
        )}
        <MotionProvider>
          <QuoteBuilderProvider>
            <a href="#main-content" className="skip-link">
              Skip to main content
            </a>
            <Header />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
            <FloatingAction />
            <QuoteBuilderDrawer />
          </QuoteBuilderProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
