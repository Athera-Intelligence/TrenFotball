import Navbar from "../../../components/Navbar";
import exercises from "../../../data/exercises.json";
import VideoPlayer from "../../../components/VideoPlayer";
import Sponsor from "../../../components/Sponsor";

export default function ExerciseDetailPage({ params }) {
  const id = params?.id;
  const exercise =
    Array.isArray(exercises) ? exercises.find((e) => String(e.id) === String(id)) : null;

  return (
    <div className="min-h-full flex flex-col bg-zinc-50 dark:bg-black">
      <Navbar />
      <main className="mx-auto w-full max-w-4xl px-6 py-10">
        <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
          Enkeltøvelse
        </h1>

        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
          ID: <span className="font-mono">{String(id ?? "")}</span>
        </p>

        <div className="mt-6 rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
          <div className="text-zinc-900 dark:text-zinc-50 font-medium">
            {exercise?.title ?? "Placeholder-tittel"}
          </div>
          <div className="mt-2 text-zinc-700 dark:text-zinc-200">
            {exercise?.description ??
              "Dette er en placeholder for beskrivelse. Legg inn øvelser i `data/exercises.json` med feltene id/title/description."}
          </div>

          <div className="mt-4">
            <VideoPlayer src={exercise?.videoUrl} />
          </div>
        </div>

        <div className="mt-8">
          <Sponsor />
        </div>
      </main>
    </div>
  );
}

