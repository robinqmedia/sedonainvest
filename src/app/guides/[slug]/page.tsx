import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { StoryFallback } from "@/components/story-fallback";
import { StoryView } from "@/components/story";
import { getGuide, guides } from "@/lib/content";

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return { title: "Guide" };
  return { title: guide.title, description: guide.lede };
}

export default function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <main>
      <Suspense fallback={<StoryFallback />}>
        <GuideArticle params={params} />
      </Suspense>
    </main>
  );
}

async function GuideArticle({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const related = guides
    .filter((item) => item.slug !== guide.slug)
    .map((item) => ({
      href: `/guides/${item.slug}`,
      kicker: item.cardKicker,
      title: item.title,
      excerpt: item.excerpt,
    }));

  return (
    <StoryView
      story={guide}
      crumb={{ href: "/guides", label: "Investment guides" }}
      related={related}
    />
  );
}
