/*
 * components/VideoPlayer.tsx
 * Videospiller for Vimeo-videoer.
 *
 * Denne komponenten er en isolert modul.
 * Hvis dere bytter fra Vimeo til en annen leverandør,
 * er det kun denne filen som trenger å endres.
 */

"use client"

import { useEffect, useRef } from "react"

interface VideoPlayerProps {
  vimeoId: string   // ID fra Vimeo-URL: vimeo.com/[vimeoId]
  title?: string    // Brukes som aria-label for tilgjengelighet
}

export function VideoPlayer({ vimeoId, title }: VideoPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const playerRef    = useRef<unknown>(null)

  useEffect(() => {
    /* Laster Vimeo Player dynamisk for å unngå SSR-feil */
    const initPlayer = async () => {
      if (!containerRef.current) return

      /* Rydd opp eksisterende spiller før ny lastes */
      if (playerRef.current) {
        try { await (playerRef.current as { destroy: () => Promise<void> }).destroy() }
        catch { /* ignorer feil ved destruering */ }
      }

      try {
        const Vimeo = (await import("@vimeo/player")).default
        playerRef.current = new Vimeo(containerRef.current, {
          id: parseInt(vimeoId),
          responsive: true,
          title: false,
          byline: false,
          portrait: false,
        })
      } catch (err) {
        console.error("Kunne ikke laste Vimeo-spiller:", err)
      }
    }

    initPlayer()

    /* Rydd opp spiller når komponenten fjernes fra DOM */
    return () => {
      if (playerRef.current) {
        try { (playerRef.current as { destroy: () => void }).destroy() }
        catch { /* ignorer */ }
      }
    }
  }, [vimeoId])

  return (
    <div className="overflow-hidden rounded-lg bg-black">
      <div
        ref={containerRef}
        className="aspect-video w-full"
        aria-label={title ? `Video: ${title}` : "Øvelsesvideo"}
      />
    </div>
  )
}
