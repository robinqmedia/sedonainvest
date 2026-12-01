import type { Metadata } from "next";
import { Suspense } from "react";
import { SiteFooter } from "@/components/site-footer";
import { HeaderFallback, SiteHeader } from "@/components/site-header";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Sedona Invest — A deeper perspective on Sedona real estate",
    template: "%s · Sedona Invest",
  },
  description:
    "Explore Sedona real estate, neighborhoods, market data and practical property investment guides. Independent insights into Arizona's red rock country.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased" data-scroll-behavior="smooth">
      <body className="min-h-full bg-paper text-ink">
        <div className="bg-pine text-[10px] tracking-[0.13em] text-foam uppercase">
          <div className="mx-auto flex w-[min(1280px,calc(100%-96px))] justify-between py-2 max-[850px]:w-[calc(100%-40px)] max-[600px]:justify-center">
            <span>Independent insight · Red rock country, Arizona</span>
            <span className="max-[600px]:hidden">Real estate / Markets / Lifestyle</span>
          </div>
        </div>
        <Suspense fallback={<HeaderFallback />}>
          <SiteHeader />
        </Suspense>
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
