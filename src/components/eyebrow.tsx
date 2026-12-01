export function Eyebrow({
  children,
  light = false,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center gap-[9px] text-[10px] font-bold tracking-[0.18em] uppercase before:h-[7px] before:w-[7px] before:rounded-full before:content-[''] ${
        light ? "before:bg-sand" : "before:bg-clay"
      }`}
    >
      {children}
    </span>
  );
}
