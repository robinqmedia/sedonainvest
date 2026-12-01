import type { Metadata } from "next";
import Image from "next/image";
import { Eyebrow } from "@/components/eyebrow";
import { GuideList } from "@/components/guide-list";
import { guides, photos } from "@/lib/content";

const shell =
  "mx-auto w-[min(1280px,calc(100%-96px))] max-[850px]:w-[calc(100%-40px)]";

export const metadata: Metadata = {
  title: "Investment guides",
  description:
    "Independent Sedona guides on buying property, short-term rental rules and how to read Census housing estimates.",
};

export default function GuidesPage() {
  return (
    <main>
      <section className={`${shell} grid grid-cols-[1.1fr_0.9fr] items-center gap-12 pt-12 pb-8 max-[850px]:grid-cols-1`}>
        <div>
          <Eyebrow>The Sedona journal</Eyebrow>
          <h1 className="mt-4 text-[clamp(44px,5.8vw,80px)]">Insights worth reading.</h1>
          <p className="mt-5 max-w-xl text-[17px] text-muted">
            Practical notes for buyers, owners and curious investors. Each guide
            points at a public source and stays inside what that source can
            support.
          </p>
        </div>
        <div className="relative min-h-[280px] overflow-hidden rounded-md">
          <Image
            src={photos.oakCreek.src}
            alt={photos.oakCreek.alt}
            fill
            priority
            sizes="(max-width: 850px) 100vw, 40vw"
            className="object-cover"
          />
        </div>
      </section>
      <section className={`${shell} pt-6 pb-20`}>
        <GuideList guides={guides} />
      </section>
    </main>
  );
}
