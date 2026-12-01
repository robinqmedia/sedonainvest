export function StoryFallback() {
  return (
    <div className="mx-auto w-[min(1280px,calc(100%-96px))] py-16 max-[850px]:w-[calc(100%-40px)]">
      <div className="h-3 w-28 rounded-full bg-line" />
      <div className="mt-5 h-14 w-2/3 max-w-xl rounded bg-[#e7e4da]" />
      <div className="mt-8 h-[420px] rounded-md bg-[#e7e4da] max-[600px]:h-[260px]" />
    </div>
  );
}
