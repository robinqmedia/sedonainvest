import Image from "next/image";
import Link from "next/link";
import { Eyebrow } from "@/components/eyebrow";
import type { Story } from "@/lib/content";

const shell =
  "mx-auto w-[min(1280px,calc(100%-96px))] max-[850px]:w-[calc(100%-40px)]";

export function StoryView({
  story,
  crumb,
  related,
}: {
  story: Story;
  crumb: { href: string; label: string };
  related: { href: string; kicker: string; title: string; excerpt: string }[];
}) {
  return (
    <article>
      <header className={`${shell} pt-10 pb-8`}>
        <p className="mb-6 text-[12px] font-semibold text-muted">
          <Link href="/" className="hover:text-clay">
            Home
          </Link>
          <span aria-hidden="true"> · </span>
          <Link href={crumb.href} className="hover:text-clay">
            {crumb.label}
          </Link>
        </p>
        <Eyebrow>{story.kicker}</Eyebrow>
        <h1 className="mt-4 max-w-4xl text-[clamp(42px,5.6vw,76px)]">{story.title}</h1>
        <p className="mt-5 max-w-2xl text-[17px] text-muted">{story.lede}</p>
      </header>
      <div className={shell}>
        <div className="relative min-h-[420px] overflow-hidden rounded-md max-[600px]:min-h-[260px]">
          <Image
            src={story.photo.src}
            alt={story.photo.alt}
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover"
          />
        </div>
        <p className="mt-2.5 text-[11px] text-muted">
          Photo: {story.photo.author}. {story.photoNote}
        </p>
        {story.secondary ? (
          <div className="mt-6 grid grid-cols-[220px_1fr] items-center gap-5 max-[600px]:grid-cols-1">
            <div className="relative h-[160px] overflow-hidden rounded-md">
              <Image
                src={story.secondary.photo.src}
                alt={story.secondary.photo.alt}
                fill
                sizes="220px"
                className="object-cover"
              />
            </div>
            <p className="text-[13px] text-muted">
              {story.secondary.note} Photo: {story.secondary.photo.author},{" "}
              {story.secondary.photo.license}.
            </p>
          </div>
        ) : null}
      </div>
      {story.facts ? (
        <dl className={`${shell} mt-10 grid grid-cols-3 gap-px border border-line bg-line max-[850px]:grid-cols-2 max-[600px]:grid-cols-1`}>
          {story.facts.map((fact) => (
            <div key={fact.label} className="bg-paper px-5 py-4">
              <dt className="text-[11px] font-bold tracking-[0.12em] text-clay uppercase">
                {fact.label}
              </dt>
              <dd className="mt-1.5 text-sm leading-snug font-semibold">{fact.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
      <div
        className={`${shell} grid grid-cols-[minmax(0,1.4fr)_minmax(260px,0.75fr)] gap-14 py-16 max-[850px]:grid-cols-1 max-[850px]:gap-8 max-[850px]:py-12`}
      >
        <div className="space-y-10">
          {story.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="mb-4 text-[clamp(28px,3vw,40px)]">{section.heading}</h2>
              <div className="space-y-4">
                {section.body.map((paragraph) => (
                  <p key={paragraph} className="text-muted">
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
        <aside className="h-fit rounded-md border border-line bg-[#efeee6] p-6">
          <h2 className="mb-4 font-sans text-lg font-bold tracking-normal">
            {story.checklistTitle}
          </h2>
          <ul className="space-y-3 text-sm text-ink">
            {story.checklist.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-clay" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 space-y-3">
            <a
              href={story.source.href}
              target="_blank"
              rel="noopener noreferrer"
              className="block border-b border-line pb-1 text-[13px] font-bold hover:text-clay"
            >
              {story.source.label} ↗
            </a>
            {story.also?.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block border-b border-line pb-1 text-[13px] font-bold hover:text-clay"
              >
                {link.label} ↗
              </a>
            ))}
          </div>
        </aside>
      </div>
      {related.length > 0 ? (
        <section className={`${shell} pb-20`}>
          <Eyebrow>Continue</Eyebrow>
          <h2 className="mt-3 mb-8 text-[clamp(32px,4vw,48px)]">Keep reading.</h2>
          <div className="grid grid-cols-2 gap-4 max-[600px]:grid-cols-1">
            {related.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="border-t border-line pt-5 hover:text-clay"
              >
                <span className="text-[11px] font-bold tracking-[0.12em] text-clay uppercase">
                  {item.kicker}
                </span>
                <h3 className="my-2 font-bold">{item.title}</h3>
                <p className="text-muted">{item.excerpt}</p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </article>
  );
}
