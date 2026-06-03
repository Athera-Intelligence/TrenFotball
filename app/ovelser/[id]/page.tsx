/*
 * app/ovelser/[id]/page.tsx
 * Enkeltøvelse – viser video, tittel og beskrivelse for én øvelse.
 * FASE 2: Bytt getExerciseById() med Supabase-kall i lib/exercises.ts
 */

import { notFound }   from "next/navigation"
import Link           from "next/link"
import { ArrowLeft }  from "lucide-react"
import { Navbar }     from "@/components/Navbar"
import { VideoPlayer } from "@/components/VideoPlayer"
import { Sponsor }    from "@/components/Sponsor"
import { getExerciseById, getExercises } from "@/lib/exercises"

// Next.js 15: params is a Promise. Always await before reading route segments.
interface PageProps {
  params: Promise<{ id: string }>
}

/* Generer statiske URL-er for alle øvelser ved build */
export async function generateStaticParams() {
  return getExercises().map((e) => ({ id: e.id }))
}

/* SEO-metadata per øvelse */
export async function generateMetadata({ params }: PageProps) {
  const { id } = await params
  const exercise = getExerciseById(id)
  if (!exercise) return { title: "Øvelse ikke funnet" }
  return { title: exercise.title, description: exercise.description }
}

export default async function ExercisePage({ params }: PageProps) {
  const { id } = await params

  // FASE 2: Koble til Supabase her via lib/exercises.ts
  const exercise = getExerciseById(id)
  if (!exercise) return notFound()

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* pt-24 clears the 80px fixed navbar with breathing room */}
      <main className="mx-auto max-w-4xl px-4 pb-8 pt-24 sm:px-6 lg:px-8">

        {/* Tilbake-knapp */}
        <Link
          href="/ovelser"
          className="mb-6 inline-flex items-center gap-2 text-sm text-[#A1A1AA] transition-colors hover:text-[#F2F2F2]"
        >
          <ArrowLeft className="h-5 w-5" strokeWidth={2} />
          Tilbake til øvelser
        </Link>

        {/* Videospiller */}
        <div className="mb-8">
          <VideoPlayer vimeoId={exercise.vimeoId} title={exercise.title} />
        </div>

        {/* Øvelsesinformasjon */}
        <div>
          {/* Nummer og aldersgruppe */}
          <div className="mb-2 flex items-center gap-3">
            <span className="text-3xl font-bold text-[#F27405]">
              {exercise.number}
            </span>
            <span className="rounded-full bg-[#1a1209] px-3 py-1 text-xs text-[#A1A1AA]">
              {exercise.ageGroup}
            </span>
          </div>

          {/* Tittel */}
          <h1 className="mb-4 text-balance text-4xl font-bold leading-tight text-[#F2F2F2] sm:text-6xl">
            {exercise.title}
          </h1>

          {/* Beskrivelse */}
          <p className="text-lg leading-relaxed text-[#A1A1AA]">
            {exercise.description}
          </p>
        </div>

      </main>

      <Sponsor />
    </div>
  )
}
