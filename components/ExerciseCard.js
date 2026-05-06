import Link from "next/link";

export default function ExerciseCard({ exercise }) {
  const id = exercise?.id ?? "ukjent";
  const title = exercise?.title ?? "Placeholder-øvelse";
  const description = exercise?.description ?? "Kort placeholder-beskrivelse.";

  return (
    <Link
      href={`/ovelser/${id}`}
      className="group rounded-lg border border-zinc-200 bg-white p-4 transition hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-700"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-medium text-zinc-900 dark:text-zinc-50">{title}</h3>
        <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
          {String(id)}
        </span>
      </div>
      <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-200 line-clamp-3">
        {description}
      </p>
      <div className="mt-3 text-sm text-zinc-700 group-hover:text-zinc-900 dark:text-zinc-300 dark:group-hover:text-white">
        Se øvelse →
      </div>
    </Link>
  );
}

