export default function Loading() {
  return (
    <div className="mx-auto flex max-w-[1360px] flex-col gap-8 px-6 py-24 md:px-12 lg:px-16">
      <div className="h-4 w-32 rounded bg-stone" />
      <div className="h-14 max-w-2xl rounded bg-stone" />
      <div className="h-6 max-w-xl rounded bg-stone/70" />
      <div className="mt-6 aspect-[16/8] w-full rounded-lg bg-stone/60" />
    </div>
  );
}
