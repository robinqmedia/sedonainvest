import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Eyebrow } from "@/components/eyebrow";
import { links, photos, stats } from "@/lib/content";

const shell =
  "mx-auto w-[min(1280px,calc(100%-96px))] max-[850px]:w-[calc(100%-40px)]";

export const metadata: Metadata = {
  title: "Market overview",
  description:
    "Public Census context for Sedona housing: median owner-occupied value, population and ownership rate. Historical estimates, not live sale prices.",
};

export default function MarketPage() {
  return (
    <main>
      <section className={`${shell} pt-12 pb-8`}>
        <Eyebrow>Market overview</Eyebrow>
        <h1 className="mt-4 max-w-4xl text-[clamp(44px,5.8vw,80px)]">
          The public numbers, kept in their place.
        </h1>
        <p className="mt-5 max-w-2xl text-[17px] text-muted">
          Sedona Invest starts from sources anyone can open. These three Census
          figures describe the city. They do not price a house.
        </p>
      </section>

      <section className={`${shell} pb-6`}>
        <div className="relative min-h-[380px] overflow-hidden rounded-lg max-[600px]:min-h-[240px]">
          <Image
            src={photos.sunset.src}
            alt={photos.sunset.alt}
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover object-[center_60%]"
          />
          <div className="absolute inset-0 bg-linear-to-r from-[rgba(18,30,24,0.72)] to-transparent" />
          <p className="absolute bottom-5 left-6 text-[11px] tracking-[0.12em] text-white uppercase">
            Cathedral Rock · {photos.sunset.author}
          </p>
        </div>
      </section>

      <section className={`${shell} py-10`}>
        <div className="grid grid-cols-3 border-y border-line py-9 max-[600px]:grid-cols-1">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="border-r border-line px-8 first:pl-0 last:border-0 max-[600px]:border-r-0 max-[600px]:border-b max-[600px]:px-0 max-[600px]:py-4 max-[600px]:last:border-0"
            >
              <strong className="block font-serif text-[42px] font-normal tracking-tight max-[600px]:text-[32px]">
                {stat.value}
              </strong>
              <span className="text-[13px] font-semibold">{stat.label}</span>
              <small className="block text-[11px] text-muted">{stat.note}</small>
            </div>
          ))}
        </div>
        <a
          href={links.census}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block text-[13px] font-semibold text-muted underline hover:text-clay"
        >
          Source: U.S. Census Bureau QuickFacts for Sedona city, Arizona ↗
        </a>
      </section>

      <dl className={`${shell} grid grid-cols-3 gap-px border border-line bg-line max-[850px]:grid-cols-2 max-[600px]:grid-cols-1`}>
        {[
          ["What the value is", "A 2020–2024 survey estimate of owner-occupied homes inside the city"],
          ["What it is not", "Today’s median asking price, or the median of recent closed sales"],
          ["Whose population", "People estimated to live in the city on July 1, 2024"],
          ["Whose housing", "Occupied homes in the city; 72.6% of them owner-occupied"],
          ["Left out of the city", "The Village of Oak Creek, which sits outside the city limits"],
          ["Left out of the math", "Financing, rent, permits, condition and the lot in front of you"],
        ].map(([label, value]) => (
          <div key={label} className="bg-paper px-5 py-4">
            <dt className="text-[11px] font-bold tracking-[0.12em] text-clay uppercase">{label}</dt>
            <dd className="mt-1.5 text-sm leading-snug font-semibold">{value}</dd>
          </div>
        ))}
      </dl>

      <section className={`${shell} grid grid-cols-[minmax(0,1.4fr)_minmax(260px,0.75fr)] gap-14 py-16 max-[850px]:grid-cols-1 max-[850px]:gap-8`}>
        <div className="space-y-10">
          <section>
            <h2 className="mb-4 text-[clamp(28px,3vw,40px)]">Three numbers, two programs.</h2>
            <div className="space-y-4 text-muted">
              <p>
                The median value and the owner-occupied rate come from the
                American Community Survey, a sample the Census Bureau pools
                across 2020–2024. They describe those five years together. They
                are not a reading of one spring selling season, and they are
                not updated when a house on Airport Mesa changes price on a
                Thursday.
              </p>
              <p>
                The population figure is a different product: the July 1, 2024
                estimate for the city. It answers how many people were
                estimated to live inside the city limits, not how many were
                visiting, staying the weekend, or driving through on 89A. A
                busy Saturday is not in that 9,778.
              </p>
              <p>
                Keep the dates on the label. Mixing a five-year housing
                estimate with a one-day population estimate is fine as
                background. Treating them as a single live dashboard is how the
                number starts getting quoted as a price.
              </p>
            </div>
          </section>
          <section>
            <h2 className="mb-4 text-[clamp(28px,3vw,40px)]">A median is the middle.</h2>
            <div className="space-y-4 text-muted">
              <p>
                $786,800 is the middle of a distribution of estimated values for
                owner-occupied homes. Half of those homes in the sample sit
                below it and half sit above. It is not an average, so a few
                very expensive view lots do not pull it the way an average
                would. It is also not a typical listing. A condo near 89A, a
                house toward Soldiers Pass and a home above Uptown can all live
                inside one city statistic and still be different markets.
              </p>
              <p>
                Owner-occupied is a second filter people skip. The estimate is
                about homes lived in by their owners, valued by the survey. It
                leaves out vacant homes, many rentals, and anything that was
                not part of that occupied owner stock. Using it as “what houses
                cost in Sedona” adds homes the table never measured and drops
                ones a buyer will actually tour.
              </p>
              <p>
                The survey also lags the week you are shopping. Condition,
                access, a wash, an HOA and a new roof are invisible inside a
                citywide middle. Put the figure next to recent comparable sales
                of the same kind of property. When you need an opinion of
                value, ask someone licensed to give one.
              </p>
            </div>
          </section>
          <section>
            <h2 className="mb-4 text-[clamp(28px,3vw,40px)]">The city line is the frame.</h2>
            <div className="space-y-4 text-muted">
              <p>
                QuickFacts here is for Sedona city. The Village of Oak Creek,
                in the Big Park area, is outside those limits. Bell Rock can
                appear in the same afternoon drive and still be absent from
                this table. A market conversation that says “Sedona” and means
                the Village is using a different map from the Census.
              </p>
              <p>
                Inside the city the ground is not one jurisdiction either.
                Sedona straddles Yavapai and Coconino counties, and a street
                people call West Sedona can still include a parcel outside the
                city. The 9,778 and the $786,800 do not follow a nickname. They
                follow the boundary drawn for the city.
              </p>
              <p>
                That is why the neighborhood guides sit next to this page. West
                Sedona, Uptown and the Village are not three price tiers. They
                are three places, and only two of them are even partly inside
                the statistic above.
              </p>
            </div>
          </section>
          <section>
            <h2 className="mb-4 text-[clamp(28px,3vw,40px)]">Three prices people mix up.</h2>
            <div className="space-y-4 text-muted">
              <p>
                An asking price is what a seller hopes to get, on one house,
                this week. A closed sale is what a buyer paid, after
                negotiation, for a specific house on a specific day. The Census
                figure is neither. It is a historical estimate of value for a
                sample of owner-occupied homes.
              </p>
              <p>
                Those three can sit far apart in a small city with a short list
                of truly comparable houses. A view, a shared road, a septic
                system or a restriction on short stays can move a contract more
                than the distance between the contract and $786,800. Quote the
                Census number as context. Quote a sale only when you can point
                at the sale.
              </p>
            </div>
          </section>
          <section>
            <h2 className="mb-4 text-[clamp(28px,3vw,40px)]">Ownership is not a rental plan.</h2>
            <div className="space-y-4 text-muted">
              <p>
                An owner-occupied rate of 72.6% means that, in the survey,
                most occupied housing in the city was lived in by the owner.
                The rest of the occupied stock was renter-occupied. The rate
                does not say what those rentals earned, whether they were
                long-term or short-term, or whether the house you are looking
                at may be rented at all.
              </p>
              <p>
                A permit, an HOA rule and an insurance form decide the use.
                Inside the city, short stays have their own license and permit
                requirements. Outside the city, a different government writes
                the rules. The percentage on this page is a description of who
                lived in the stock. It is not permission for the next buyer.
              </p>
            </div>
          </section>
          <section>
            <h2 className="mb-4 text-[clamp(28px,3vw,40px)]">How to hold the page.</h2>
            <div className="space-y-4 text-muted">
              <p>
                Read the three figures once, with their dates, and then leave
                them in the background. Use the neighborhood pages to see which
                place you actually mean. Use the housing guide if you need the
                longer version of why $786,800 is not a list price. Use the
                calculator only after you have your own price, rent and costs,
                and only as a scenario you can edit.
              </p>
              <p>
                Sedona Invest does not run a private price index and does not
                forecast where these figures go next. When the Census replaces
                them, the labels on this page should be replaced with them.
                Until then, these are the public numbers, kept in their place.
              </p>
            </div>
          </section>
        </div>
        <aside className="h-fit space-y-4">
          <div className="rounded-md border border-line bg-[#efeee6] p-6">
            <h2 className="font-sans text-lg font-bold tracking-normal">What this page will not do</h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-clay" />
                Quote a live median sale or asking price.
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-clay" />
                Rank neighborhoods by investment return.
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-clay" />
                Forecast appreciation, occupancy or rent.
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-clay" />
                Offer a property, a loan or advice on a purchase.
              </li>
            </ul>
            <div className="mt-6 space-y-3">
              <Link href="/guides/housing-data" className="block border-b border-line pb-1 text-[13px] font-bold hover:text-clay">
                Read the guide to the $786,800 figure ↗
              </Link>
              <a href={links.census} target="_blank" rel="noopener noreferrer" className="block border-b border-line pb-1 text-[13px] font-bold hover:text-clay">
                Open the Census QuickFacts table ↗
              </a>
              <Link href="/neighborhoods" className="block border-b border-line pb-1 text-[13px] font-bold hover:text-clay">
                Compare the three places ↗
              </Link>
              <Link href="/guides/short-term-rentals" className="block border-b border-line pb-1 text-[13px] font-bold hover:text-clay">
                What the ownership rate does not permit ↗
              </Link>
            </div>
          </div>
          <div className="relative h-44 overflow-hidden rounded-md">
            <Image
              src={photos.airportMesa.src}
              alt={photos.airportMesa.alt}
              fill
              sizes="(max-width: 850px) 100vw, 30vw"
              className="object-cover object-center"
            />
          </div>
          <p className="text-[11px] text-muted">
            One citywide figure, seen from the airport mesa. Photo: {photos.airportMesa.author}.
          </p>
        </aside>
      </section>
    </main>
  );
}
