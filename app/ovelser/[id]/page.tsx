// Enkeltøvelse-side – viser video, tittel, nummer og beskrivelse for én øvelse
// FASE 2: Koble til Supabase her

import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getExerciseById, getExercises } from '../../../lib/exercises';
import VideoPlayer from '../../../components/VideoPlayer';
import Sponsor from '../../../components/Sponsor';

interface PageProps {
  params: Promise<{ id: string }>;
}

// Forhåndsgenerer statiske ruter for alle kjente øvelses-IDer
export async function generateStaticParams() {
  return getExercises().map((ex) => ({ id: ex.id }));
}

export async function generateMetadata({ params }: PageProps) {
  const { id } = await params;
  // FASE 2: Koble til Supabase her
  const exercise = getExerciseById(id);
  return {
    title: exercise ? `${exercise.title} – TrenFotball` : 'Øvelse – TrenFotball',
    description: exercise?.description ?? 'Fotballøvelse fra TrenFotball.',
  };
}

export default async function ExerciseDetailPage({ params }: PageProps) {
  const { id } = await params;
  // FASE 2: Koble til Supabase her
  const exercise = getExerciseById(id);

  if (!exercise) notFound();

  return (
    <div className="min-h-full flex flex-col pb-16" style={{ background: '#040202' }}>
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 py-6">

        {/* Tilbake-knapp */}
        <Link
          href="/ovelser"
          className="inline-flex items-center gap-2 text-[#A1A1AA] hover:text-[#FEFEFE] transition-colors text-sm mb-6"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M10 3L5 8L10 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Tilbake til øvelser
        </Link>

        {/* Vimeo-videospiller – full bredde */}
        <VideoPlayer vimeoId={exercise.vimeoId} title={exercise.title} />

        {/* Øvelsesinformasjon under video */}
        <div className="mt-6">

          {/* Kategoribadge og nummer */}
          <div className="flex items-center gap-3 mb-3">
            <span
              className="text-xs font-medium px-2.5 py-1 rounded-full"
              style={{ background: 'rgba(255,122,26,0.12)', color: '#FF7A1A' }}
            >
              {exercise.ageGroup}
            </span>
            <span className="text-[#A1A1AA] text-sm">
              Øvelse #{String(exercise.number).padStart(2, '0')}
            </span>
          </div>

          {/* Tittel */}
          <h1 className="text-2xl sm:text-3xl font-bold text-[#FEFEFE] mb-4">
            {exercise.title}
          </h1>

          {/* Beskrivelse */}
          <p className="text-[#A1A1AA] text-base leading-relaxed max-w-2xl">
            {exercise.description}
          </p>
        </div>
      </main>

      {/* Sponsor-bar sticky i bunnen */}
      <Sponsor sticky />
    </div>
  );
}
