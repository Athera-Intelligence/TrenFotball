import Navbar from "../../components/Navbar";
import exercises from "../../data/exercises.json";
import AgeFilter from "../../components/AgeFilter";
import ExerciseCard from "../../components/ExerciseCard";

export default function ExercisesPage() {
  return (
    <div className="min-h-full flex flex-col bg-zinc-50 dark:bg-black">
      <Navbar />
      <main className="mx-auto w-full max-w-4xl px-6 py-10">
        <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
          Øvelser
        </h1>

        <div className="mt-6">
          <AgeFilter />
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {Array.isArray(exercises) && exercises.length > 0 ? (
            exercises.map((ex) => (
              <ExerciseCard
                key={ex.id ?? ex.title}
                exercise={ex}
              />
            ))
          ) : (
            <div className="rounded-lg border border-zinc-200 bg-white p-4 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200">
              Ingen øvelser enda (placeholder). Legg til data i `data/exercises.json`.
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

