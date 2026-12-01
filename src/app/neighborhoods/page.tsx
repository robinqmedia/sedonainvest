import type { Metadata } from "next";
import { AreaGrid } from "@/components/area-grid";
import { Eyebrow } from "@/components/eyebrow";
import { areas } from "@/lib/content";

const shell =
  "mx-auto w-[min(1280px,calc(100%-96px))] max-[850px]:w-[calc(100%-40px)]";

export const metadata: Metadata = {
  title: "Neighborhoods",
  description:
    "Area guides to West Sedona, Uptown Sedona and the Village of Oak Creek. Local rules can differ across city and county lines.",
};

export default function NeighborhoodsPage() {
  return (
    <main>
      <section className={`${shell} pt-12 pb-10`}>
        <Eyebrow>Neighborhoods</Eyebrow>
        <h1 className="mt-4 max-w-4xl text-[clamp(44px,5.8vw,80px)]">
          Different places. Distinct possibilities.
        </h1>
        <p className="mt-5 max-w-2xl text-[17px] text-muted">
          Three ways people talk about living around Sedona. Each guide is a
          place to start looking, with the reminder that city and county rules
          follow the parcel, not the nickname.
        </p>
      </section>
      <section className="bg-pine py-14 text-[#f7f5eb]">
        <div className={shell}>
          <AreaGrid areas={areas} />
        </div>
      </section>
      <section className={`${shell} grid grid-cols-3 gap-8 py-16 max-[850px]:grid-cols-1`}>
        {areas.map((area) => (
          <div key={area.slug}>
            <p className="text-[11px] font-bold tracking-[0.12em] text-clay">
              {area.num} / {area.kicker.toUpperCase()}
            </p>
            <h2 className="mt-3 mb-3 font-sans text-[22px] font-bold tracking-[-0.035em]">
              {area.title}
            </h2>
            <p className="text-muted">{area.lede}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
