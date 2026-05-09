// ExerciseCard – viser én øvelse i rutenettet på øvelsessiden
// Klikk på kortet navigerer til øvelsens detaljside

import Link from 'next/link';
import type { Exercise } from '../lib/exercises';

interface ExerciseCardProps {
  exercise: Exercise;
  onSave?: (id: string) => void; // FASE 2: Lagre øvelse til brukerens liste
}

export default function ExerciseCard({ exercise, onSave: _onSave }: ExerciseCardProps) {
  const { id, number, title, description } = exercise;

  return (
    <Link
      href={`/ovelser/${id}`}
      className="group relative block rounded-[8px] overflow-hidden cursor-pointer"
      style={{
        background: 'linear-gradient(135deg, #1a1209 0%, #120d05 60%, #1e1509 100%)',
        border: '1px solid rgba(255,122,26,0.08)',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease',
      }}
    >
      {/* Fotball-tekstur overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 30%, white 1px, transparent 1px),
            radial-gradient(circle at 80% 70%, white 1px, transparent 1px),
            radial-gradient(circle at 50% 50%, white 0.5px, transparent 0.5px)`,
          backgroundSize: '40px 40px, 60px 60px, 20px 20px',
        }}
        aria-hidden="true"
      />

      {/* Hover-effekter via inline style siden Tailwind ikke kan animere CSS vars */}
      <style>{`
        .exercise-card-${id}:hover {
          transform: scale(1.03);
          box-shadow: 0 0 0 1.5px #FF7A1A, 0 8px 32px rgba(255,122,26,0.15);
          border-color: rgba(255,122,26,0.5) !important;
        }
      `}</style>

      <div className={`exercise-card-${id} relative p-5 h-full flex flex-col gap-3`}
        style={{ transition: 'transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease' }}>

        {/* Øvelsesnummer øverst til venstre */}
        <span className="text-[#FF7A1A] font-bold text-lg leading-none">
          {String(number).padStart(2, '0')}
        </span>

        {/* Tittel og beskrivelse */}
        <div className="flex-1">
          <h3 className="text-[#FEFEFE] font-semibold text-base leading-snug mb-2">
            {title}
          </h3>
          <p className="text-[#A1A1AA] text-sm leading-relaxed line-clamp-3">
            {description}
          </p>
        </div>

        {/* Bunn: aldersgruppe + play-ikon ved hover */}
        <div className="flex items-center justify-between pt-2 border-t border-white/5">
          <span className="text-[#A1A1AA] text-xs">{exercise.ageGroup}</span>
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center gap-1.5">
            <div className="w-6 h-6 rounded-full bg-[#FF7A1A] flex items-center justify-center">
              <svg width="8" height="10" viewBox="0 0 8 10" fill="none" aria-hidden="true">
                <path d="M1 1L7 5L1 9V1Z" fill="white" />
              </svg>
            </div>
            <span className="text-[#FF7A1A] text-xs font-medium">Se øvelse</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
