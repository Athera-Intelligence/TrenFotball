// VideoPlayer – spiller Vimeo-videoer for øvelsene
// Bruker @vimeo/player via dynamisk import (kun browser)
// Isolert modul: bytt ut Vimeo med annen leverandør uten å endre andre filer

'use client';

import { useEffect, useRef } from 'react';

interface VideoPlayerProps {
  vimeoId: string;
  title?: string;
}

export default function VideoPlayer({ vimeoId, title = 'Øvelsesvideo' }: VideoPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<import('@vimeo/player').default | null>(null);

  useEffect(() => {
    if (!containerRef.current || !vimeoId) return;

    // Dynamisk import – Vimeo Player er kun tilgjengelig i nettleseren
    import('@vimeo/player').then(({ default: Player }) => {
      if (playerRef.current) {
        playerRef.current.destroy();
      }
      playerRef.current = new Player(containerRef.current!, {
        id: Number(vimeoId),
        responsive: true,
        title: false,
        byline: false,
        portrait: false,
        color: 'FF7A1A',
      });
    });

    return () => {
      playerRef.current?.destroy();
      playerRef.current = null;
    };
  }, [vimeoId]);

  return (
    <div className="w-full rounded-[8px] overflow-hidden bg-[#1a1209]" aria-label={title}>
      {/* Vimeo Player monteres her av useEffect */}
      <div ref={containerRef} className="w-full" />
    </div>
  );
}
