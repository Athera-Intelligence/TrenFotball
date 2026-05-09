// ExerciseGrid – klient-komponent som håndterer filtrering og visning av øvelseskort
// Skilt fra server-siden av øvelsessiden for å holde filtertilstand lokalt

'use client';

import { useState } from 'react';
import AgeFilter from './AgeFilter';
import ExerciseCard from './ExerciseCard';
import Sponsor from './Sponsor';
import { getExercises, type AgeGroup, type Exercise } from '../lib/exercises';

interface ExerciseGridProps {
  initialExercises: Exercise[];
}

export default function ExerciseGrid({ initialExercises }: ExerciseGridProps) {
  const [activeGroup, setActiveGroup] = useState<AgeGroup | null>(null);

  // Filtrer øvelser basert på valgt aldersgruppe
  // FASE 2: Koble til Supabase her
  const visibleExercises = activeGroup
    ? getExercises(activeGroup)
    : initialExercises;

  return (
    <div className="flex flex-col flex-1">
      {/* Filterknapperand øverst */}
      <div className="px-4 sm:px-6 pt-6 pb-4 max-w-7xl mx-auto w-full">
        <AgeFilter activeGroup={activeGroup} onChange={setActiveGroup} />
      </div>

      {/* Øvelsesrutenett – 3 kolonner på desktop, 1 på mobil */}
      <div className="flex-1 px-4 sm:px-6 pb-6 max-w-7xl mx-auto w-full">
        {visibleExercises.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleExercises.map((exercise) => (
              <ExerciseCard key={exercise.id} exercise={exercise} />
            ))}
          </div>
        ) : (
          <div className="flex items-center justify-center py-20">
            <p className="text-[#A1A1AA] text-sm">Ingen øvelser funnet for denne kategorien.</p>
          </div>
        )}
      </div>

      {/* Sponsor-bar sticky i bunnen */}
      <Sponsor sticky />
    </div>
  );
}
