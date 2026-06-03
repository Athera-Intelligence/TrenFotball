/*
 * lib/exercises.ts
 * Øvelsesdata og hjelpefunksjoner.
 *
 * Fase 1: Data lagres lokalt i denne filen.
 * FASE 2: Bytt ut getExercises() og getExerciseById()
 *         med Supabase-kall. Ingen andre filer trenger å endres.
 */

/* --- Typer --- */

export interface Exercise {
  id: string
  number: number
  title: string
  description: string
  ageGroup: string
  vimeoId: string
  image?: string        // valgfritt bakgrunnsbilde for øvelseskort
}

/* --- Aldersgrupper --- */

export const AGE_GROUPS = [
  "Lagøvelser 6-7 år",
  "Lagøvelser 8-9 år",
  "Lagøvelser 10-12 år",
  "Lagøvelser 13-19 år",
  "Keeperøvelser",
  "Egentrening",
  "Breddefotball i verdensklasse",
] as const

export type AgeGroup = (typeof AGE_GROUPS)[number]

/* --- Øvelsesdata ---
 * Bytt ut vimeoId med ekte ID fra Vimeo når videoene er klare.
 * Format: https://vimeo.com/[vimeoId]
 */
const EXERCISES: Exercise[] = [
  // ── Lagøvelser 6-7 år ──────────────────────────────────
  { id: "6-7-1", number: 1, title: "Ballkontroll med føtter",  description: "Lær å kontrollere ballen med føttene i bevegelse.",       ageGroup: "Lagøvelser 6-7 år",            vimeoId: "000000001" },
  { id: "6-7-2", number: 2, title: "Pasningsstafett",           description: "Lag konkurrerer om å gi pasninger gjennom kjegler.",      ageGroup: "Lagøvelser 6-7 år",            vimeoId: "000000002" },
  { id: "6-7-3", number: 3, title: "Dribbling i felt",          description: "Dribble i avgrenset område uten å treffe hverandre.",     ageGroup: "Lagøvelser 6-7 år",            vimeoId: "000000003" },

  // ── Lagøvelser 8-9 år ──────────────────────────────────
  { id: "8-9-1", number: 1, title: "1 mot 1 – dribleduell",    description: "To spillere konkurrerer om å drible forbi hverandre.",    ageGroup: "Lagøvelser 8-9 år",            vimeoId: "000000004" },
  { id: "8-9-2", number: 2, title: "Pasning i fart",            description: "Gi og motta pasninger mens man er i bevegelse.",          ageGroup: "Lagøvelser 8-9 år",            vimeoId: "000000005" },
  { id: "8-9-3", number: 3, title: "Avslutning på mål",         description: "Øv på å avslutte mot mål fra ulike vinkler.",             ageGroup: "Lagøvelser 8-9 år",            vimeoId: "000000006" },

  // ── Lagøvelser 10-12 år ────────────────────────────────
  { id: "10-12-1", number: 1, title: "Kombinasjonsspill",       description: "Raske kombinasjoner og veggspill mellom spillere.",       ageGroup: "Lagøvelser 10-12 år",          vimeoId: "000000007" },
  { id: "10-12-2", number: 2, title: "Pressspill",              description: "Press motstanderen høyt og vinn ball tilbake raskt.",     ageGroup: "Lagøvelser 10-12 år",          vimeoId: "000000008" },
  { id: "10-12-3", number: 3, title: "Overgangsspill",          description: "Raske overganger fra forsvar til angrep.",                ageGroup: "Lagøvelser 10-12 år",          vimeoId: "000000009" },

  // ── Lagøvelser 13-19 år ────────────────────────────────
  { id: "13-19-1", number: 1, title: "Taktisk posisjonsspill",  description: "Avansert øvelse på formasjon og bevegelsesmønster.",      ageGroup: "Lagøvelser 13-19 år",          vimeoId: "000000010" },
  { id: "13-19-2", number: 2, title: "Dødballtrekning",         description: "Gjennomgang og øving på frispark og hjørnespark.",        ageGroup: "Lagøvelser 13-19 år",          vimeoId: "000000011" },
  { id: "13-19-3", number: 3, title: "Matchsituasjoner",        description: "Realistiske spillsituasjoner for kampforberedelse.",      ageGroup: "Lagøvelser 13-19 år",          vimeoId: "000000012" },

  // ── Keeperøvelser ──────────────────────────────────────
  { id: "keeper-1", number: 1, title: "Refleksredninger",       description: "Øv raske reflekser og reaksjonsevne.",                    ageGroup: "Keeperøvelser",                vimeoId: "000000013" },
  { id: "keeper-2", number: 2, title: "Utspill med føtter",     description: "Presise utspill til medspillere.",                        ageGroup: "Keeperøvelser",                vimeoId: "000000014" },
  { id: "keeper-3", number: 3, title: "Innlegg og høye baller", description: "Ta ned innlegg og plukk høye baller.",                    ageGroup: "Keeperøvelser",                vimeoId: "000000015" },

  // ── Egentrening ────────────────────────────────────────
  { id: "eigen-1", number: 1, title: "Jonglering",              description: "Øv ballkontroll med jonglering på ulike kroppsdeler.",    ageGroup: "Egentrening",                  vimeoId: "000000016" },
  { id: "eigen-2", number: 2, title: "Veggpasninger",           description: "Bruk en vegg til å øve på mottak og pasninger.",          ageGroup: "Egentrening",                  vimeoId: "000000017" },
  { id: "eigen-3", number: 3, title: "Fintrepertoar",           description: "Lær nye finter til bruk i kamp.",                         ageGroup: "Egentrening",                  vimeoId: "000000018" },

  // ── Breddefotball i verdensklasse ──────────────────────
  { id: "bredde-1", number: 1, title: "Spilleglede først",      description: "Aktiviteter som setter gleden ved fotball i fokus.",      ageGroup: "Breddefotball i verdensklasse", vimeoId: "000000019" },
  { id: "bredde-2", number: 2, title: "Inkluderende øvelser",   description: "Øvelser tilpasset alle ferdighetsnivåer.",                ageGroup: "Breddefotball i verdensklasse", vimeoId: "000000020" },
  { id: "bredde-3", number: 3, title: "Lagbygging",             description: "Aktiviteter som styrker samholdet i laget.",              ageGroup: "Breddefotball i verdensklasse", vimeoId: "000000021" },
]

/* --- Hovedkategorier (faner på øvelsessiden) ---
 * Lagøvelser har alders-undergrupper; de andre har ingen.
 */
export interface Category {
  id: string        // matcher ageGroup-verdien (eller prefiks for Lagøvelser)
  label: string     // vist tekst i fanen
  ages?: string[]   // alders-piller (kun Lagøvelser)
}

export const CATEGORIES: Category[] = [
  { id: "Lagøvelser",                  label: "Lagøvelser",   ages: ["6-7 år", "8-9 år", "10-12 år", "13-19 år"] },
  { id: "Keeperøvelser",               label: "Keeperøvelser" },
  { id: "Egentrening",                 label: "Egentrening" },
  { id: "Breddefotball i verdensklasse", label: "Breddefotball" },
]

/** Henter øvelser for en hovedkategori, ev. filtrert på alder (kun Lagøvelser). */
export function getExercisesByCategory(category: string, age?: string): Exercise[] {
  if (category === "Lagøvelser") {
    if (!age) return EXERCISES.filter((e) => e.ageGroup.startsWith("Lagøvelser"))
    return EXERCISES.filter((e) => e.ageGroup === `Lagøvelser ${age}`)
  }
  return EXERCISES.filter((e) => e.ageGroup === category)
}

/* --- Hjelpefunksjoner ---
 * FASE 2: Erstatt innholdet i disse funksjonene med Supabase-kall.
 * Eks: return await supabase.from('exercises').select('*')
 */

/** Henter alle øvelser, eller filtrert på aldersgruppe */
export function getExercises(ageGroup?: string): Exercise[] {
  // FASE 2: Koble til Supabase her
  if (!ageGroup) return EXERCISES
  return EXERCISES.filter((e) => e.ageGroup === ageGroup)
}

/** Henter én øvelse basert på ID */
export function getExerciseById(id: string): Exercise | undefined {
  // FASE 2: Koble til Supabase her
  return EXERCISES.find((e) => e.id === id)
}
