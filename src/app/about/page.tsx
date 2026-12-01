import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Eyebrow } from "@/components/eyebrow";
import { links, photos } from "@/lib/content";

const shell =
  "mx-auto w-[min(1280px,calc(100%-96px))] max-[850px]:w-[calc(100%-40px)]";

export const metadata: Metadata = {
  title: "About",
  description:
    "Sedona Invest is an independent editorial project about property, markets and life in Sedona, Arizona. Not a brokerage or investment adviser.",
};

const resources = [
  {
    href: links.census,
    title: "U.S. Census Bureau QuickFacts",
    body: "Population, owner-occupied housing and the median value estimate used on this site.",
  },
  {
    href: links.housing,
    title: "City of Sedona housing",
    body: "The city’s own doorway into housing programs and community development.",
  },
  {
    href: links.rentals,
    title: "City vacation rental rules",
    body: "Official permit and operating information for short-term rentals inside the city.",
  },
  {
    href: links.visit,
    title: "Visit Sedona neighborhood notes",
    body: "A visitor bureau introduction to calling the area home. Orientation, not a listing.",
  },
];

export default function AboutPage() {
  return (
    <main>
      <section
        className={`${shell} grid grid-cols-2 items-center gap-14 py-14 max-[850px]:grid-cols-1 max-[850px]:gap-8`}
      >
        <div className="relative min-h-[460px] overflow-hidden rounded-md max-[600px]:min-h-[280px]">
          <Image
            src={photos.landscape.src}
            alt={photos.landscape.alt}
            fill
            priority
            sizes="(max-width: 850px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div>
          <Eyebrow>Independent by design</Eyebrow>
          <h1 className="mt-4 text-[clamp(44px,5.6vw,76px)]">A place worth understanding.</h1>
          <p className="mt-5 text-[17px] text-muted">
            Sedona Invest is an independent editorial project about real estate,
            local markets and life in Arizona&apos;s red rock country. The work
            is context. It is not a shop window.
          </p>
          <p className="mt-4 text-muted">
            We are not a brokerage, not a property manager and not an investment
            adviser. No home on this site is offered for sale. When you are
            ready to act, use a licensed local professional and the public
            record.
          </p>
        </div>
      </section>

      <section className={`${shell} grid grid-cols-3 gap-8 pb-16 max-[850px]:grid-cols-1`}>
        {[
          {
            title: "Public first",
            body: "Figures on the market page are labeled with their Census vintage. If a number cannot be opened at the source, it does not lead the page.",
          },
          {
            title: "Place before product",
            body: "West Sedona, Uptown and the Village of Oak Creek are described as places with different rules, not as products with different returns.",
          },
          {
            title: "Scenarios, not promises",
            body: "The yield calculator starts from numbers you can edit. Defaults are illustrations. They are not a rent survey.",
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

      <section className="bg-pine py-16 text-[#f7f5eb]">
        <div className={shell}>
          <Eyebrow light>Official sources</Eyebrow>
          <h2 className="mt-4 mb-8 max-w-xl text-[clamp(32px,4vw,52px)]">
            Leave this site for the record.
          </h2>
          <div className="grid grid-cols-2 gap-4 max-[600px]:grid-cols-1">
            {resources.map((resource) => (
              <a
                key={resource.href}
                href={resource.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-white/15 p-5 transition hover:bg-white/5"
              >
                <h3 className="font-serif text-[26px] font-normal text-white">
                  {resource.title}
                </h3>
                <p className="mt-2 text-sm text-mist">{resource.body}</p>
                <span className="mt-4 inline-block text-[13px] font-semibold">Open source ↗</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className={`${shell} py-16`}>
        <h2 className="text-[clamp(32px,4vw,48px)]">What to do with it</h2>
        <p className="mt-4 max-w-2xl text-muted">
          Read the market note, walk the neighborhood guides, and run a scenario
          only after you know the use is allowed. Then take the questions — not
          our sentences — to someone who is licensed where the property sits.
        </p>
        <div className="mt-6 flex flex-wrap gap-6">
          <Link href="/market" className="border-b border-line pb-1 text-[13px] font-bold hover:text-clay">
            Market overview ↗
          </Link>
          <Link
            href="/guides/buying-property"
            className="border-b border-line pb-1 text-[13px] font-bold hover:text-clay"
          >
            Buying guide ↗
          </Link>
        </div>
      </section>
    </main>
  );
}
