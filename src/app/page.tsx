import Image from "next/image";
import Link from "next/link";
import { AreaGrid } from "@/components/area-grid";
import { Calculator } from "@/components/calculator";
import { Eyebrow } from "@/components/eyebrow";
import { GuideList } from "@/components/guide-list";
import { areas, guides, links, photos, stats } from "@/lib/content";

const shell =
  "mx-auto w-[min(1280px,calc(100%-96px))] max-[850px]:w-[calc(100%-40px)]";

export default function HomePage() {
  return (
    <main>
      <section className={`${shell} pt-[18px]`}>
        <div className="relative flex min-h-[580px] items-center overflow-hidden rounded-lg max-[850px]:min-h-[550px] max-[600px]:min-h-[510px]">
          <Image
            src={photos.hero.src}
            alt={photos.hero.alt}
            fill
            priority
            loading="eager"
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover object-[center_53%] max-[600px]:object-[60%_center]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(18,30,24,.94) 0%, rgba(18,30,24,.65) 43%, rgba(18,30,24,.04) 100%)",
            }}
          />
          <div className="relative max-w-[760px] px-[7%] py-[70px] text-white max-[850px]:px-[6%] max-[850px]:py-12">
            <Eyebrow light>A new perspective on red rock country</Eyebrow>
            <h1 className="my-[22px] text-[clamp(49px,6.6vw,94px)] max-[600px]:text-[54px]">
              Invest in a place
              <br />
              like <em className="font-normal text-sand">no other.</em>
            </h1>
            <p className="max-w-[480px] text-[17px] text-[#e5e5dd] max-[600px]:text-[15px]">
              Discover Sedona&apos;s property market, distinctive neighborhoods
              and the essential insights behind every informed investment
              decision.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/market"
                className="inline-flex items-center justify-center gap-5 rounded-[4px] border border-paper bg-paper px-5 py-[13px] text-[13px] font-semibold text-pine transition duration-200 hover:-translate-y-0.5"
              >
                Explore the market <span aria-hidden="true">↗</span>
              </Link>
              <Link
                href="/guides"
                className="inline-flex items-center justify-center gap-5 rounded-[4px] border border-white/80 bg-transparent px-5 py-[13px] text-[13px] font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-white/10"
              >
                Read the guides
              </Link>
            </div>
          </div>
          <span className="absolute right-[26px] bottom-[22px] text-[11px] tracking-[0.12em] text-white max-[600px]:text-[9px]">
            SEDONA, ARIZONA · USA
          </span>
        </div>

        <div className="grid grid-cols-3 border-b border-line py-[35px] max-[600px]:grid-cols-1 max-[600px]:gap-[13px] max-[600px]:py-[22px]">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`border-r border-line px-[30px] first:pl-0 last:border-0 max-[850px]:px-[15px] max-[600px]:border-r-0 max-[600px]:border-b max-[600px]:px-0 max-[600px]:pb-3 max-[600px]:last:border-0 max-[600px]:last:pb-0 ${
                index === 0 ? "pl-0" : ""
              }`}
            >
              <strong className="block font-serif text-[40px] leading-tight font-normal tracking-[-1px] max-[850px]:text-[32px] max-[600px]:text-[30px]">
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
          className="mt-0 inline-block py-3 text-[11px] text-muted underline"
        >
          Source: U.S. Census Bureau QuickFacts. Historical estimates, not live
          asking or sale prices. ↗
        </a>
      </section>

      <section className={`${shell} py-[83px] max-[850px]:py-[55px] max-[600px]:py-[46px]`}>
        <Eyebrow>Explore Sedona</Eyebrow>
        <div className="mt-[15px] mb-[30px] flex items-end justify-between gap-[30px] max-[600px]:block">
          <h2>Look beyond the listing.</h2>
          <p className="max-w-[390px] text-muted max-[600px]:mt-[15px]">
            Get to know the fundamentals of the market, the places that make it
            unique and the practical considerations of ownership.
          </p>
        </div>
        <div className="grid grid-cols-3 border-y border-line max-[600px]:grid-cols-1">
          <Link href="/guides/buying-property" className="border-r border-line px-7 py-8 transition hover:bg-[#eeeee6] first:pl-0 max-[850px]:px-[15px] max-[850px]:py-[23px] max-[600px]:border-r-0 max-[600px]:border-b max-[600px]:px-0 max-[600px]:py-6">
            <span className="text-[11px] font-bold tracking-[0.12em] text-clay">01 / REAL ESTATE</span>
            <h3 className="mt-[17px] mb-2 text-[26px] font-bold">Buy with perspective.</h3>
            <p className="min-h-[70px] text-muted max-[600px]:min-h-0">
              Understand ownership costs, due diligence and the local housing
              landscape before you begin.
            </p>
            <span className="mt-4 inline-flex border-b border-line pb-1 text-[13px] font-bold">
              Explore real estate ↗
            </span>
          </Link>
          <Link href="/neighborhoods" className="border-r border-line px-7 py-8 transition hover:bg-[#eeeee6] max-[850px]:px-[15px] max-[850px]:py-[23px] max-[600px]:border-r-0 max-[600px]:border-b max-[600px]:px-0 max-[600px]:py-6">
            <span className="text-[11px] font-bold tracking-[0.12em] text-clay">02 / DESTINATIONS</span>
            <h3 className="mt-[17px] mb-2 text-[26px] font-bold">Find your place.</h3>
            <p className="min-h-[70px] text-muted max-[600px]:min-h-0">
              Explore the character of West Sedona, Uptown and the Village of
              Oak Creek.
            </p>
            <span className="mt-4 inline-flex border-b border-line pb-1 text-[13px] font-bold">
              Discover neighborhoods ↗
            </span>
          </Link>
          <Link href="/tools" className="px-7 py-8 transition hover:bg-[#eeeee6] max-[850px]:px-[15px] max-[850px]:py-[23px] max-[600px]:px-0 max-[600px]:py-6">
            <span className="text-[11px] font-bold tracking-[0.12em] text-clay">03 / INTELLIGENCE</span>
            <h3 className="mt-[17px] mb-2 text-[26px] font-bold">Know your numbers.</h3>
            <p className="min-h-[70px] text-muted max-[600px]:min-h-0">
              Evaluate a hypothetical rental property with transparent
              assumptions and simple tools.
            </p>
            <span className="mt-4 inline-flex border-b border-line pb-1 text-[13px] font-bold">
              Explore investment tools ↗
            </span>
          </Link>
        </div>
      </section>

      <section className="bg-pine py-[83px] text-[#f7f5eb] max-[850px]:py-[55px] max-[600px]:py-[46px]">
        <div className={shell}>
          <Eyebrow light>The local perspective</Eyebrow>
          <div className="mt-[15px] mb-[30px] flex items-end justify-between gap-[30px] max-[600px]:block">
            <h2>
              Different places.
              <br />
              Distinct possibilities.
            </h2>
            <p className="max-w-[390px] text-mist max-[600px]:mt-[15px]">
              Get to know the area before you decide where to look. Local rules
              can differ across city and county boundaries.
            </p>
          </div>
          <AreaGrid areas={areas} />
        </div>
      </section>

      <section className={`${shell} py-[83px] max-[850px]:py-[55px] max-[600px]:py-[46px]`}>
        <Eyebrow>The Sedona journal</Eyebrow>
        <div className="mt-[15px] mb-[30px] flex items-end justify-between gap-[30px] max-[600px]:block">
          <h2>Insights worth reading.</h2>
          <p className="max-w-[390px] text-muted max-[600px]:mt-[15px]">
            Practical, independent information for buyers, owners and curious
            investors.
          </p>
        </div>
        <GuideList guides={guides} />
      </section>

      <section
        className={`${shell} grid grid-cols-[1.1fr_1fr] items-center gap-[60px] py-[83px] max-[850px]:gap-7 max-[850px]:py-[55px] max-[600px]:grid-cols-1 max-[600px]:py-[46px]`}
      >
        <div>
          <Eyebrow>Investment tools / 01</Eyebrow>
          <h2 className="mt-[15px] mb-5">
            Make the numbers
            <br />
            work for you.
          </h2>
          <p className="mb-5 text-muted">
            Explore the relationship between purchase price, rent and recurring
            operating expenses. Start with a scenario, not a promise.
          </p>
          <p className="text-muted">
            Adjust the figures to compare potential properties. All values are
            illustrative and can be changed.
          </p>
          <Link
            href="/tools"
            className="mt-6 inline-flex border-b border-line pb-1 text-[13px] font-bold hover:text-clay"
          >
            How this estimate works ↗
          </Link>
        </div>
        <Calculator />
      </section>

      <section
        className={`${shell} grid grid-cols-[1.1fr_1fr] items-center gap-[60px] py-[83px] max-[850px]:gap-7 max-[850px]:py-[55px] max-[600px]:grid-cols-1 max-[600px]:py-[46px]`}
      >
        <div
          className="relative min-h-[410px] overflow-hidden rounded-md max-[600px]:min-h-[280px]"
          role="img"
          aria-label={photos.landscape.alt}
        >
          <Image
            src={photos.landscape.src}
            alt=""
            fill
            sizes="(max-width: 600px) 100vw, 55vw"
            className="object-cover"
          />
        </div>
        <div>
          <Eyebrow>Independent by design</Eyebrow>
          <h2 className="mt-[15px] mb-5">A place worth understanding.</h2>
          <p className="mb-5 text-muted">
            Sedona Invest is an independent editorial concept for exploring real
            estate, local markets and life in Arizona&apos;s red rock country.
            Our focus is informed decisions, not sales pressure.
          </p>
          <p className="mb-5 text-muted">
            Start with public data, explore the local context and seek qualified
            professional advice when you are ready to act.
          </p>
          <Link
            href="/about"
            className="inline-flex border-b border-line pb-1 text-[13px] font-bold hover:text-clay"
          >
            About Sedona Invest ↗
          </Link>
        </div>
      </section>
    </main>
  );
}
