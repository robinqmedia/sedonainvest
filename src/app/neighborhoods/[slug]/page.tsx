import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { StoryFallback } from "@/components/story-fallback";
import { StoryView } from "@/components/story";
import { areas, getArea } from "@/lib/content";

export function generateStaticParams() {
  return areas.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const area = getArea(slug);
  if (!area) return { title: "Neighborhood" };
  return { title: area.title, description: area.lede };
}

export default function NeighborhoodPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <main>
      <Suspense fallback={<StoryFallback />}>
        <NeighborhoodArticle params={params} />
      </Suspense>
    </main>
  );
}

async function NeighborhoodArticle({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = getArea(slug);
  if (!area) notFound();

  const related = areas
    .filter((item) => item.slug !== area.slug)
    .map((item) => ({
      href: `/neighborhoods/${item.slug}`,
      kicker: item.kicker,
      title: item.title,
      excerpt: item.excerpt,
    }));

  return (
    <StoryView
      story={area}
      crumb={{ href: "/neighborhoods", label: "Neighborhoods" }}
      related={related}
    />
  );
}
