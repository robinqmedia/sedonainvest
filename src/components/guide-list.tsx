"use client";

import Link from "next/link";
import { useState } from "react";
import { guideFilters, type Guide } from "@/lib/content";

export function GuideList({ guides }: { guides: Guide[] }) {
  const [filter, setFilter] = useState<(typeof guideFilters)[number]["id"]>("all");
  const visible = guides.filter(
    (guide) => filter === "all" || guide.category === filter,
  );

  return (
    <div>
      <div className="mb-[26px] flex flex-wrap gap-2" aria-label="Filter guides">
        {guideFilters.map((item) => {
          const active = item.id === filter;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(item.id)}
              className={`rounded-full border px-[15px] py-[7px] text-xs ${
                active
                  ? "border-pine bg-pine text-white"
                  : "border-line bg-transparent text-muted"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      <div className="grid grid-cols-3 gap-[26px] max-[850px]:gap-3 max-[600px]:grid-cols-1 max-[600px]:gap-7">
        {visible.map((guide) => (
          <article
            key={guide.slug}
            className="flex flex-col items-start border-t border-line pt-5"
          >
            <span className="text-[11px] font-bold tracking-[0.12em] text-clay uppercase">
              {guide.cardKicker}
            </span>
            <h3 className="my-3 font-bold">{guide.title}</h3>
            <p className="mb-4 text-muted">{guide.excerpt}</p>
            <Link
              href={`/guides/${guide.slug}`}
              className="mt-auto border-b border-line pb-1 text-[13px] font-bold hover:text-clay"
            >
              Read guide ↗
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
