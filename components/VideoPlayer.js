export default function VideoPlayer({ src }) {
  if (!src) {
    return (
      <div className="rounded-lg border border-dashed border-zinc-300 bg-zinc-50 p-4 text-sm text-zinc-700 dark:border-zinc-700 dark:bg-black/20 dark:text-zinc-200">
        Ingen video satt (placeholder). Legg inn `videoUrl` på øvelsen.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-zinc-200 bg-black dark:border-zinc-800">
      <video className="h-auto w-full" controls src={src} />
    </div>
  );
}

