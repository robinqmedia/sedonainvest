import Image from "next/image";
import Link from "next/link";
import type { Area } from "@/lib/content";

export function AreaGrid({ areas }: { areas: Area[] }) {
  return (
    <div className="grid grid-cols-3 gap-3.5 max-[850px]:gap-3 max-[600px]:grid-cols-1">
      {areas.map((area) => (
        <Link
          key={area.slug}
          href={`/neighborhoods/${area.slug}`}
          className="group relative flex min-h-[320px] items-end overflow-hidden rounded-[5px] p-[25px] text-white max-[850px]:min-h-[250px] max-[850px]:p-4 max-[600px]:min-h-[280px]"
        >
          <Image
            src={area.photo.src}
            alt=""
            fill
            sizes="(max-width: 600px) 100vw, 33vw"
            className="object-cover transition duration-500 group-hover:scale-[1.03]"
          />
          <span
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, rgba(19,35,29,0.94) 0%, rgba(19,35,29,0.78) 38%, rgba(19,35,29,0.18) 72%, rgba(19,35,29,0) 100%)",
            }}
          />
          <span className="relative">
            <small className="text-[10px] tracking-[0.1em] uppercase">{area.cardKicker}</small>
            <h3 className="mt-1 font-serif text-[28px] font-normal tracking-[-0.035em]">
              {area.title}
            </h3>
            <p className="my-1.5 text-[13px] text-[#e6e9df]">{area.excerpt}</p>
            <span className="text-[13px] font-semibold">Explore area ↗</span>
          </span>
        </Link>
      ))}
    </div>
  );
}
