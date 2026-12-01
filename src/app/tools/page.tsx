import type { Metadata } from "next";
import Image from "next/image";
import { Calculator } from "@/components/calculator";
import { Eyebrow } from "@/components/eyebrow";
import { photos } from "@/lib/content";

const shell =
  "mx-auto w-[min(1280px,calc(100%-96px))] max-[850px]:w-[calc(100%-40px)]";

export const metadata: Metadata = {
  title: "Investment tools",
  description:
    "An unlevered rental yield calculator for hypothetical Sedona scenarios. Illustrative figures only, not a forecast.",
};

export default function ToolsPage() {
  return (
    <main>
      <section
        className={`${shell} grid grid-cols-[1.05fr_0.95fr] items-start gap-14 py-14 max-[850px]:grid-cols-1 max-[850px]:gap-8`}
      >
        <div>
          <Eyebrow>Investment tools / 01</Eyebrow>
          <h1 className="mt-4 text-[clamp(44px,5.6vw,76px)]">
            Make the numbers work for you.
          </h1>
          <p className="mt-5 text-[17px] text-muted">
            This calculator relates a purchase price, potential rent and a few
            operating costs. It is a scratch pad. Change every input.
          </p>
          <div className="mt-8 space-y-4 text-muted">
            <p>
              Net operating income is twelve months of rent, reduced by the
              vacancy allowance, minus the annual operating costs you enter.
              The cap rate is that income divided by the purchase price.
            </p>
            <p>
              Financing, income taxes, closing costs and capital projects are
              left out on purpose. Adding them would imply a deal. This tool
              only shows how sensitive a simple yield is to the assumptions you
              type.
            </p>
            <p>
              Nothing here is a rent estimate for Sedona, a typical expense
              ratio, or a recommendation to buy.
            </p>
          </div>
        </div>
        <Calculator />
      </section>
      <section className={`${shell} grid grid-cols-3 gap-6 pb-20 max-[850px]:grid-cols-1`}>
        {[
          {
            title: "Start from the property",
            body: "Use a real asking price only as a scenario. Confirm taxes, insurance, utilities and any association dues before you trust the cost field.",
          },
          {
            title: "Vacancy is a choice",
            body: "The 8% default is a round number, not a Sedona occupancy study. Raise it if the use is seasonal. Lower it only if you can defend why.",
          },
          {
            title: "Then leave the page",
            body: "A permitted use, a lender and a local property manager will change the math. The calculator’s job is to make the first version visible.",
          },
        ].map((item) => (
          <article key={item.title} className="border-t border-line pt-5">
            <h2 className="mb-3 font-sans text-[22px] font-bold tracking-[-0.035em]">
              {item.title}
            </h2>
            <p className="text-muted">{item.body}</p>
          </article>
        ))}
      </section>
      <div className={`${shell} pb-16`}>
        <div className="relative h-48 overflow-hidden rounded-md">
          <Image
            src={photos.landscape.src}
            alt={photos.landscape.alt}
            fill
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover object-[center_40%]"
          />
        </div>
      </div>
    </main>
  );
}
