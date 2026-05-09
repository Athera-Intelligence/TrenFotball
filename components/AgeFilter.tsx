// AgeFilter – filterknapper for aldersgrupper på øvelsessiden
// Horisontal scroll på mobil, aktiv kategori markeres med oransje

'use client';

import { AGE_GROUPS, type AgeGroup } from '../lib/exercises';

interface AgeFilterProps {
  activeGroup: AgeGroup | null;
  onChange: (group: AgeGroup | null) => void;
}

export default function AgeFilter({ activeGroup, onChange }: AgeFilterProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide" role="group" aria-label="Filtrer etter aldersgruppe">
      {/* "Alle"-knapp */}
      <button
        onClick={() => onChange(null)}
        className="shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap"
        style={{
          background: activeGroup === null ? '#FF7A1A' : 'transparent',
          color: activeGroup === null ? '#ffffff' : '#A1A1AA',
          border: `1px solid ${activeGroup === null ? '#FF7A1A' : 'rgba(255,122,26,0.3)'}`,
        }}
        aria-pressed={activeGroup === null}
      >
        Alle øvelser
      </button>

      {/* En knapp per aldersgruppe */}
      {AGE_GROUPS.map((group) => {
        const isActive = activeGroup === group;
        return (
          <button
            key={group}
            onClick={() => onChange(isActive ? null : group)}
            className="shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap"
            style={{
              background: isActive ? '#FF7A1A' : 'transparent',
              color: isActive ? '#ffffff' : '#A1A1AA',
              border: `1px solid ${isActive ? '#FF7A1A' : 'rgba(255,122,26,0.3)'}`,
            }}
            aria-pressed={isActive}
          >
            {group}
          </button>
        );
      })}
    </div>
  );
}
