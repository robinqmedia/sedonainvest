import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto w-[min(1280px,calc(100%-96px))] py-24 max-[850px]:w-[calc(100%-40px)]">
      <p className="text-[11px] font-bold tracking-[0.18em] text-clay uppercase">404</p>
      <h1 className="mt-4 max-w-3xl text-[clamp(44px,6vw,80px)]">This page is not on the map.</h1>
      <p className="mt-5 max-w-lg text-muted">
        The address does not match a guide or a neighborhood. The rest of the
        site is still here.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center justify-center rounded-[4px] border border-pine bg-pine px-5 py-[13px] text-[13px] font-semibold text-white hover:bg-pine-soft"
      >
        Back to the homepage ↗
      </Link>
    </main>
  );
}
