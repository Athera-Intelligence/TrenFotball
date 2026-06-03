/*
 * components/AgeFilter.tsx
 * Filtreringsknapper for aldersgrupper på øvelsessiden.
 * Horisontal scroll på mobil.
 */

"use client"

import { AGE_GROUPS } from "@/lib/exercises"

interface AgeFilterProps {
  selected: string | null          // Valgt gruppe (null = alle)
  onChange: (group: string | null) => void
}

export function AgeFilter({ selected, onChange }: AgeFilterProps) {
  return (
    <div className="w-full overflow-x-auto hide-scrollbar">
      <div className="flex gap-2 pb-2">

        {/* Alle øvelser-knapp */}
        <button
          onClick={() => onChange(null)}
          className={`shrink-0 rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
            selected === null
              ? "border-[#F27405] bg-[#F27405] text-[#F2F2F2]"
              : "border-[#F27405]/50 bg-transparent text-[#A1A1AA] hover:border-[#F27405] hover:text-[#F2F2F2]"
          }`}
        >
          Alle øvelser
        </button>

        {/* Én knapp per aldersgruppe */}
        {AGE_GROUPS.map((group) => (
          <button
            key={group}
            onClick={() => onChange(group)}
            className={`shrink-0 rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
              selected === group
                ? "border-[#F27405] bg-[#F27405] text-[#F2F2F2]"
                : "border-[#F27405]/50 bg-transparent text-[#A1A1AA] hover:border-[#F27405] hover:text-[#F2F2F2]"
            }`}
          >
            {group}
          </button>
        ))}
      </div>
    </div>
  )
}
