import Link from "next/link";

export function Mark({ className = "h-[37px] w-[37px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 44" className={className} fill="none" aria-hidden="true">
      <rect width="44" height="44" rx="8" fill="#253a30" />
      <path
        d="M7 30 17 13 23 22 28 15 37 30H7Z"
        stroke="#e9d8bd"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M9 34H35" stroke="#e9d8bd" strokeWidth="1.5" />
    </svg>
  );
}

export function Brand({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="Sedona Invest home"
      className={`flex items-center gap-2.5 text-[22px] leading-none font-bold tracking-[-1.1px] ${
        inverted ? "text-white" : "text-ink"
      }`}
    >
      <Mark />
      <span>
        sedona
        <small className="mt-1.5 block text-[9px] font-medium tracking-[3.8px]">
          INVEST
        </small>
      </span>
    </Link>
  );
}
