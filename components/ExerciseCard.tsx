/*
 * components/ExerciseCard.tsx
 * Kort som viser én øvelse i grid-visningen på øvelsessiden.
 * Bakgrunnsbilde (valgfritt) med mørk gradient, nummer øverst,
 * tittel/beskrivelse nederst og en oransje play-knapp.
 * FASE 2: onSave-prop er klar for lagring til Supabase.
 */

"use client"

import Link from "next/link"
import { Play, SquarePlay } from "lucide-react"

interface ExerciseCardProps {
  id: string
  number: number
  title: string
  description: string
  image?: string
  // FASE 2: Aktiver for å lagre øvelser til brukerens konto
  onSave?: () => void
}

export function ExerciseCard({ id, number, title, description, image }: ExerciseCardProps) {
  return (
    <Link href={`/ovelser/${id}`} className="group block">
      <article className="relative h-64 overflow-hidden rounded-lg bg-[#1a1209]">

        {/* Bakgrunnsbilde – ekte bilde om tilgjengelig, ellers stilren placeholder */}
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image}
            alt=""
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,rgba(242,116,5,0.14),transparent_60%)]">
            {/* Svakt video-ikon som markerer at bilde kommer senere */}
            <SquarePlay
              className="absolute right-5 top-1/2 h-24 w-24 -translate-y-1/2 text-white/[0.04] transition-transform duration-300 group-hover:scale-110"
              strokeWidth={1.5}
            />
          </div>
        )}

        {/* Mørk gradient for lesbarhet */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/10" />

        {/* Øvelsenummer */}
        <span className="absolute left-5 top-4 text-sm font-semibold text-[#F27405]">
          {String(number).padStart(2, "0")}
        </span>

        {/* Innhold nederst */}
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
          <div className="min-w-0">
            <h3 className="text-lg font-semibold text-[#F2F2F2]">{title}</h3>
            <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-[#A1A1AA]">
              {description}
            </p>
          </div>

          {/* Play-knapp – fylles ved hover */}
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#F27405] text-[#F27405] transition-colors group-hover:bg-[#F27405] group-hover:text-[#452101]">
            <Play className="h-5 w-5 fill-current" strokeWidth={2} />
          </span>
        </div>
      </article>
    </Link>
  )
}
