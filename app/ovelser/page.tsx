// Øvelsesside – viser alle øvelser med aldersfilter og sponsorbar
// Data hentes fra lib/exercises.ts
// FASE 2: Koble til Supabase her

import { getExercises } from '../../lib/exercises';
import ExerciseGrid from '../../components/ExerciseGrid';

export const metadata = {
  title: 'Øvelser – TrenFotball',
  description: 'Finn fotballøvelser for alle aldersgrupper.',
};

export default function OvelsesPage() {
  // FASE 2: Koble til Supabase her
  const allExercises = getExercises();

  return (
    <div className="min-h-full flex flex-col" style={{ background: '#040202' }}>
      {/* Sideoverskrift */}
      <div className="px-4 sm:px-6 pt-8 pb-2 max-w-7xl mx-auto w-full">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#FEFEFE]">Øvelser</h1>
        <p className="text-[#A1A1AA] text-sm mt-1">
          {allExercises.length} øvelser – filtrer etter aldersgruppe
        </p>
      </div>

      {/* Klient-komponent håndterer filtrering */}
      <ExerciseGrid initialExercises={allExercises} />
    </div>
  );
}
