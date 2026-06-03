/*
 * components/ExerciseCard.tsx
 * Kort som viser én øvelse i grid-visningen.
 * Har hover-animasjon med skalering og oransje glød.
 * FASE 2: onSave-prop er klar for lagring til Supabase.
 */

"use client"

import Link from "next/link"
import { Play } from "lucide-react"

interface ExerciseCardProps {
  id: string
  number: number
  title: string
  description: string
  // FASE 2: Aktiver for å lagre øvelser til brukerens konto
  onSave?: () => void
}

export function ExerciseCard({ id, number, title, description }: ExerciseCardProps) {
  return (
    <Link href={`/ovelser/${id}`} className="group block">
      <article className="relative h-full overflow-hidden rounded-lg bg-[#1a1209] p-5 transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_20px_rgba(242,116,5,0.3)]">

        {/* Subtil gradient-overlay ved hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

        <div className="relative">
          {/* Øvelsenummer */}
          <span className="text-2xl font-bold text-[#F27405]">{number}</span>

          {/* Tittel */}
          <h3 className="mt-2 text-lg font-semibold text-[#F2F2F2]">{title}</h3>

          {/* Beskrivelse */}
          <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">{description}</p>

          {/* Play-ikon – vises kun ved hover */}
          <div className="mt-4 flex items-center gap-2 text-[#F27405] opacity-0 transition-opacity group-hover:opacity-100">
            <Play className="h-5 w-5 fill-current" strokeWidth={2} />
            <span className="text-sm font-medium">Se øvelse</span>
          </div>
        </div>
      </article>
    </Link>
  )
}
