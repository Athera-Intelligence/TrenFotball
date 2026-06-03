/*
 * app/ovelser/page.tsx
 * Øvelsessiden – egen topptekst, kategori-faner, alders-piller og øvelsesgrid.
 * FASE 2: Bytt getExercisesByCategory() med Supabase-kall i lib/exercises.ts
 */

"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { ChevronLeft } from "lucide-react"
import { ExerciseCard } from "@/components/ExerciseCard"
import { Sponsor }      from "@/components/Sponsor"
import { CATEGORIES, getExercisesByCategory } from "@/lib/exercises"

export default function ExercisesPage() {
  const [category, setCategory] = useState<string>(CATEGORIES[0].id)
  const [age, setAge]           = useState<string | null>(null)

  const activeCategory =
    CATEGORIES.find((c) => c.id === category) ?? CATEGORIES[0]

  const exercises = useMemo(
    () => getExercisesByCategory(category, age ?? undefined),
    [category, age]
  )

  return (
    <div className="flex min-h-screen flex-col bg-background">

      {/* Topptekst: tilbake til hjem + sentrert ØVELSER */}
      <header className="sticky top-0 z-50 grid grid-cols-3 items-center bg-background/80 px-4 py-5 backdrop-blur-sm sm:px-8">
        <Link
          href="/"
          className="flex w-fit items-center gap-1 text-sm font-medium text-[#F2F2F2] transition-colors hover:text-[#F27405]"
        >
          <ChevronLeft className="h-5 w-5" strokeWidth={2} />
          Hjem
        </Link>
        <span className="text-center font-logo text-xl font-bold uppercase tracking-[0.3em] text-[#F2F2F2]">
          Øvelser
        </span>
        <span aria-hidden />
      </header>

      <main className="flex-1 pb-24">
        <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">

          {/* Kategori-faner */}
          <nav className="flex flex-wrap justify-center gap-x-8 gap-y-2 border-b border-white/[0.08]">
            {CATEGORIES.map((c) => {
              const isActive = c.id === category
              return (
                <button
                  key={c.id}
                  onClick={() => { setCategory(c.id); setAge(null) }}
                  className={`-mb-px border-b-2 px-1 pb-3 text-base font-medium transition-colors ${
                    isActive
                      ? "border-[#F27405] text-[#F27405]"
                      : "border-transparent text-[#A1A1AA] hover:text-[#F2F2F2]"
                  }`}
                >
                  {c.label}
                </button>
              )
            })}
          </nav>

          {/* Alders-piller (kun for Lagøvelser) */}
          {activeCategory.ages && (
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {activeCategory.ages.map((a) => {
                const isActive = age === a
                return (
                  <button
                    key={a}
                    onClick={() => setAge(isActive ? null : a)}
                    className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? "border-[#F27405] bg-[#F27405] text-[#452101]"
                        : "border-white/15 bg-transparent text-[#A1A1AA] hover:border-[#F27405] hover:text-[#F2F2F2]"
                    }`}
                  >
                    {a}
                  </button>
                )
              })}
            </div>
          )}

          {/* Øvelsesgrid – 3 kolonner på desktop */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {exercises.map((exercise) => (
              <ExerciseCard
                key={exercise.id}
                id={exercise.id}
                number={exercise.number}
                title={exercise.title}
                description={exercise.description}
                image={exercise.image}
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
