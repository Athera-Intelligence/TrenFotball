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
// Type-only import: gives us proper typing with zero runtime cost and no SSR side-effects.
import type Player from "@vimeo/player"

interface VideoPlayerProps {
  vimeoId: string   // ID fra Vimeo-URL: vimeo.com/[vimeoId]
  title?: string    // Brukes som aria-label for tilgjengelighet
}

export function VideoPlayer({ vimeoId, title }: VideoPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  // Player | null because the instance only exists after the async init below.
  const playerRef    = useRef<Player | null>(null)

  useEffect(() => {
    const initPlayer = async () => {
      if (!containerRef.current) return

      if (playerRef.current) {
        try { await playerRef.current.destroy() }
        catch { /* ignore errors during teardown */ }
      }

      try {
        // Dynamic import keeps the Vimeo SDK out of the SSR bundle.
        // The SDK accesses window/document on load and must only run in the browser.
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

    return () => {
      if (playerRef.current) {
        try { playerRef.current.destroy() }
        catch { /* ignore */ }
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
