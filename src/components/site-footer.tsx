import Link from "next/link";
import { Brand } from "@/components/brand";
import { links, photoList } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="bg-pine-deep px-0 pt-[45px] pb-[25px] text-[#e4e6df]">
      <div className="mx-auto w-[min(1280px,calc(100%-96px))] max-[850px]:w-[calc(100%-40px)]">
        <div className="grid grid-cols-[2fr_1fr_1fr] gap-[30px] max-[600px]:grid-cols-1">
          <div>
            <Brand inverted />
            <p className="mt-3 max-w-[330px] text-xs text-[#bdc7be]">
              An independent perspective on property, markets and life in
              Sedona, Arizona.
            </p>
          </div>
          <div>
            <h2 className="mb-2.5 font-sans text-sm font-bold tracking-normal text-white">
              Explore
            </h2>
            <Link className="my-1.5 block text-xs text-[#bdc7be] hover:text-white" href="/market">
              Market overview
            </Link>
            <Link
              className="my-1.5 block text-xs text-[#bdc7be] hover:text-white"
              href="/neighborhoods"
            >
              Neighborhoods
            </Link>
            <Link className="my-1.5 block text-xs text-[#bdc7be] hover:text-white" href="/guides">
              Investment guides
            </Link>
            <Link className="my-1.5 block text-xs text-[#bdc7be] hover:text-white" href="/tools">
              Investment tools
            </Link>
          </div>
          <div>
            <h2 className="mb-2.5 font-sans text-sm font-bold tracking-normal text-white">
              Resources
            </h2>
            <a
              className="my-1.5 block text-xs text-[#bdc7be] hover:text-white"
              href={links.census}
              target="_blank"
              rel="noopener noreferrer"
            >
              U.S. Census data
            </a>
            <a
              className="my-1.5 block text-xs text-[#bdc7be] hover:text-white"
              href={links.rentals}
              target="_blank"
              rel="noopener noreferrer"
            >
              City rental rules
            </a>
            <Link className="my-1.5 block text-xs text-[#bdc7be] hover:text-white" href="/about">
              About Sedona Invest
            </Link>
          </div>
        </div>
        <div className="mt-[30px] border-t border-[#415047] pt-[18px] text-[11px] leading-relaxed text-[#aab7ac]">
          © 2026 Sedona Invest · Educational information only; not a brokerage
          or investment adviser. No properties are offered for sale.
          <br />
          Photography:{" "}
          {photoList.map((photo, index) => (
            <span key={photo.href}>
              {index > 0 ? "; " : null}
              <a className="underline" href={photo.href} target="_blank" rel="noopener noreferrer">
                {photo.author}
              </a>
              {photo.licenseHref ? (
                <>
                  {" "}
                  (
                  <a
                    className="underline"
                    href={photo.licenseHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {photo.license}
                  </a>
                  )
                </>
              ) : (
                ` (${photo.license})`
              )}
            </span>
          ))}
          . Images are cropped for layout. Regional imagery is illustrative and
          is not a photograph of every neighborhood it accompanies.
        </div>
      </div>
    </footer>
  );
}
