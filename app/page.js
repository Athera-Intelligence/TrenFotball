import Navbar from "../components/Navbar";

export default function HomePage() {
  return (
    <div className="min-h-full flex flex-col bg-zinc-50 dark:bg-black">
      <Navbar />
      <main className="mx-auto w-full max-w-4xl px-6 py-10">
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Trenfotball
        </h1>
        <p className="mt-3 text-zinc-600 dark:text-zinc-300">
          Dette er startsiden (placeholder). Gå til Øvelser for å se listen, eller
          Om oss for mer info.
        </p>
      </main>
    </div>
  );
}

