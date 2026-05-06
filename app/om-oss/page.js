import Navbar from "../../components/Navbar";
import Sponsor from "../../components/Sponsor";

export default function AboutPage() {
  return (
    <div className="min-h-full flex flex-col bg-zinc-50 dark:bg-black">
      <Navbar />
      <main className="mx-auto w-full max-w-4xl px-6 py-10">
        <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
          Om oss
        </h1>
        <p className="mt-3 text-zinc-700 dark:text-zinc-200">
          Placeholder for “Om oss”. Her kan du skrive om konseptet, hvordan øvelsene
          brukes, og hvem som står bak.
        </p>

        <div className="mt-8">
          <Sponsor />
        </div>
      </main>
    </div>
  );
}

