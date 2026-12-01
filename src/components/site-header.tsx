"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Brand } from "@/components/brand";
import { nav } from "@/lib/content";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-[rgba(248,246,241,0.97)] backdrop-blur-lg">
      <nav
        className="mx-auto flex min-h-[77px] w-[min(1280px,calc(100%-96px))] items-center justify-between gap-7 max-[850px]:w-[calc(100%-40px)]"
        aria-label="Main navigation"
      >
        <Brand />
        <div
          id="navlinks"
          className={`items-center gap-[26px] text-[13px] font-semibold max-[850px]:absolute max-[850px]:top-[77px] max-[850px]:right-0 max-[850px]:left-0 max-[850px]:flex-col max-[850px]:items-start max-[850px]:border-b max-[850px]:border-line max-[850px]:bg-paper max-[850px]:px-[22px] max-[850px]:py-[22px] ${
            open ? "flex" : "flex max-[850px]:hidden"
          }`}
        >
          {nav.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`hover:text-clay ${active ? "text-clay" : ""}`}
                onClick={() => setOpen(false)}
              >
                {item.label}
            </Link>
          );
          })}
        </div>
        <button
          type="button"
          className="hidden border-0 bg-transparent text-[25px] leading-none max-[850px]:block"
          aria-label="Toggle navigation"
          aria-expanded={open}
          aria-controls="navlinks"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "×" : "☰"}
        </button>
      </nav>
    </header>
  );
}

export function HeaderFallback() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-[rgba(248,246,241,0.97)]">
      <div className="mx-auto min-h-[77px] w-[min(1280px,calc(100%-96px))] max-[850px]:w-[calc(100%-40px)]" />
    </header>
  );
}
