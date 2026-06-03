/*
 * app/ovelser/page.tsx
 * Øvelsessiden – viser aldersfilter og grid av øvelseskort.
 * FASE 2: Bytt getExercises() med Supabase-kall i lib/exercises.ts
 */

"use client"

import { useState, useMemo } from "react"
import { Navbar }       from "@/components/Navbar"
import { AgeFilter }    from "@/components/AgeFilter"
import { ExerciseCard } from "@/components/ExerciseCard"
import { Sponsor }      from "@/components/Sponsor"
import { getExercises } from "@/lib/exercises"

export default function ExercisesPage() {
  /* Valgt aldersgruppe – null betyr "vis alle" */
  const [selectedGroup, setSelectedGroup] = useState<string | null>(null)

  /* Filtrer øvelser basert på valgt gruppe */
  const exercises = useMemo(
    () => getExercises(selectedGroup ?? undefined),
    [selectedGroup]
  )

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />

      <main className="flex-1 pb-16">
        {/* pt-24 clears the 80px fixed navbar with breathing room */}
        <div className="mx-auto max-w-7xl px-4 pb-8 pt-24 sm:px-6 lg:px-8">

          <h1 className="mb-8 text-4xl font-bold text-[#F2F2F2] sm:text-6xl">Øvelser</h1>

          {/* Aldersfilter */}
          <div className="mb-8">
            <AgeFilter selected={selectedGroup} onChange={setSelectedGroup} />
          </div>

          {/* Øvelsesgrid – 3 kolonner på desktop */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {exercises.map((exercise) => (
              <ExerciseCard
                key={exercise.id}
                id={exercise.id}
                number={exercise.number}
                title={exercise.title}
                description={exercise.description}
              />
            ))}
          </div>

          {/* Tom state */}
          {exercises.length === 0 && (
            <div className="py-12 text-center">
              <p className="text-lg text-[#A1A1AA]">
                Ingen øvelser funnet for denne kategorien.
              </p>
            </div>
          )}

        </div>
      </main>

      <Sponsor />
    </div>
  )
}
