// Øvelsesdata og hjelpefunksjoner for TrenFotball
// FASE 2: Koble til Supabase her – bytt ut lokal array med databasekall

export type AgeGroup =
  | 'Lagøvelser 6-7 år'
  | 'Lagøvelser 8-9 år'
  | 'Lagøvelser 10-12 år'
  | 'Lagøvelser 13-19 år'
  | 'Keeperøvelser'
  | 'Egentrening'
  | 'Breddefotball i verdensklasse';

export const AGE_GROUPS: AgeGroup[] = [
  'Lagøvelser 6-7 år',
  'Lagøvelser 8-9 år',
  'Lagøvelser 10-12 år',
  'Lagøvelser 13-19 år',
  'Keeperøvelser',
  'Egentrening',
  'Breddefotball i verdensklasse',
];

export interface Exercise {
  id: string;
  number: number;
  title: string;
  description: string;
  ageGroup: AgeGroup;
  vimeoId: string;
  onSave?: (id: string) => void; // FASE 2: Lagre øvelse til brukerens liste
}

// Eksempeløvelser – 3 per aldersgruppe
const exercises: Exercise[] = [
  // Lagøvelser 6-7 år
  {
    id: 'lag-6-7-1',
    number: 1,
    title: 'Pasningssirkel',
    description: 'Barna stiller seg i en sirkel og passer ballen til hverandre. Fokus på ballkontroll og å løfte blikket.',
    ageGroup: 'Lagøvelser 6-7 år',
    vimeoId: '123456789',
  },
  {
    id: 'lag-6-7-2',
    number: 2,
    title: 'Driblingsslalom',
    description: 'Slalåm mellom kjegler med ball på føttene. Trener koordinasjon og balanse i lav alder.',
    ageGroup: 'Lagøvelser 6-7 år',
    vimeoId: '123456789',
  },
  {
    id: 'lag-6-7-3',
    number: 3,
    title: 'Hai og fisk',
    description: 'Leken der én spiller er "hai" og prøver å ta ballen fra de andre. Morsom intro til press og beskyttelse.',
    ageGroup: 'Lagøvelser 6-7 år',
    vimeoId: '123456789',
  },

  // Lagøvelser 8-9 år
  {
    id: 'lag-8-9-1',
    number: 4,
    title: 'Rondо 4 mot 2',
    description: 'Fire spillere holder ballen mot to forsvarere i et avgrenset område. Trener hurtige pasninger og romforståelse.',
    ageGroup: 'Lagøvelser 8-9 år',
    vimeoId: '123456789',
  },
  {
    id: 'lag-8-9-2',
    number: 5,
    title: 'Avslutningsøvelse fra kant',
    description: 'Innlegg fra siden, og angripere avslutter mot mål. Fokus på timing i løp og avslutningsteknikk.',
    ageGroup: 'Lagøvelser 8-9 år',
    vimeoId: '123456789',
  },
  {
    id: 'lag-8-9-3',
    number: 6,
    title: '3 mot 3 på smalt brett',
    description: 'Lite spill på kortbane som krever mange involveringer per spiller. Bygger selvtillit med ballen.',
    ageGroup: 'Lagøvelser 8-9 år',
    vimeoId: '123456789',
  },

  // Lagøvelser 10-12 år
  {
    id: 'lag-10-12-1',
    number: 7,
    title: 'Pressingtrening 4-3-3',
    description: 'Laget øver på å presse høyt som enhet. Koordinert pressing og spilleroverganger i fokus.',
    ageGroup: 'Lagøvelser 10-12 år',
    vimeoId: '123456789',
  },
  {
    id: 'lag-10-12-2',
    number: 8,
    title: 'Kombinasjonsspill med tredjemann',
    description: 'To-touch kombinasjoner med innblikk på tredjemann som løper dypt. Bygger flytende angrepsspill.',
    ageGroup: 'Lagøvelser 10-12 år',
    vimeoId: '123456789',
  },
  {
    id: 'lag-10-12-3',
    number: 9,
    title: 'Overgangsspill 6 mot 6',
    description: 'Raskt skifte mellom angrep og forsvar. Trener transisjon og fysisk intensitet over tid.',
    ageGroup: 'Lagøvelser 10-12 år',
    vimeoId: '123456789',
  },

  // Lagøvelser 13-19 år
  {
    id: 'lag-13-19-1',
    number: 10,
    title: 'Taktisk forsvarslinje',
    description: 'Forsvarsfireren øver på å holde linje, stige ut og dekke rom. Avansert taktisk forståelse.',
    ageGroup: 'Lagøvelser 13-19 år',
    vimeoId: '123456789',
  },
  {
    id: 'lag-13-19-2',
    number: 11,
    title: 'Spilloppbygging fra keeper',
    description: 'Strukturert oppbygging bakfra med keeperens distribusjon som startpunkt. 3-4-3 formasjon.',
    ageGroup: 'Lagøvelser 13-19 år',
    vimeoId: '123456789',
  },
  {
    id: 'lag-13-19-3',
    number: 12,
    title: 'Dødball – frispark og corner',
    description: 'Innøvde varianter på frispark og hjørnespark, både i angrep og forsvar.',
    ageGroup: 'Lagøvelser 13-19 år',
    vimeoId: '123456789',
  },

  // Keeperøvelser
  {
    id: 'keeper-1',
    number: 13,
    title: 'Reflekstrening – lav vinkel',
    description: 'Keeperen stopper skudd fra kort hold i rask rekkefølge. Trener reaksjonstid og plasseringssans.',
    ageGroup: 'Keeperøvelser',
    vimeoId: '123456789',
  },
  {
    id: 'keeper-2',
    number: 14,
    title: 'Utspark og distribusjon',
    description: 'Keeper øver på presis distribusjon med fot og hånd til ulike soner på banen.',
    ageGroup: 'Keeperøvelser',
    vimeoId: '123456789',
  },
  {
    id: 'keeper-3',
    number: 15,
    title: 'En mot en – utgangsstilling',
    description: 'Teknikk for å gjøre seg stor og redusere vinkel i en-mot-en-situasjoner med angriperen.',
    ageGroup: 'Keeperøvelser',
    vimeoId: '123456789',
  },

  // Egentrening
  {
    id: 'egen-1',
    number: 16,
    title: 'Veggpassninger – 100 reps',
    description: 'Passer ballen mot vegg med begge ben. Enkelt og effektivt for å bygge teknisk fundament alene.',
    ageGroup: 'Egentrening',
    vimeoId: '123456789',
  },
  {
    id: 'egen-2',
    number: 17,
    title: 'Freestyle – balanse og touch',
    description: 'Jonglering og freestyle-triks for å forbedre ballkontroll og selvtillit på ballen.',
    ageGroup: 'Egentrening',
    vimeoId: '123456789',
  },
  {
    id: 'egen-3',
    number: 18,
    title: 'Sprint og vendinger',
    description: 'Intervalløkt med sprint, vending og akselerasjon. Bygger eksplosjonsevne og fart.',
    ageGroup: 'Egentrening',
    vimeoId: '123456789',
  },

  // Breddefotball i verdensklasse
  {
    id: 'bredde-1',
    number: 19,
    title: 'Spillerens hjerte – motivasjon',
    description: 'En øvelse i lagbygging og holdninger. Diskusjon og refleksjon rundt hva fotball betyr for den enkelte.',
    ageGroup: 'Breddefotball i verdensklasse',
    vimeoId: '123456789',
  },
  {
    id: 'bredde-2',
    number: 20,
    title: 'Inkluderende treningsopplegg',
    description: 'Tilpasninger og varianter som sørger for at alle spillere opplever mestring, uavhengig av nivå.',
    ageGroup: 'Breddefotball i verdensklasse',
    vimeoId: '123456789',
  },
  {
    id: 'bredde-3',
    number: 21,
    title: 'Trener som veileder',
    description: 'Verktøy og metoder for trenere i breddefotballen for å skape gode læringsmiljøer.',
    ageGroup: 'Breddefotball i verdensklasse',
    vimeoId: '123456789',
  },
];

// Henter alle øvelser, med valgfritt filter på aldersgruppe
// FASE 2: Koble til Supabase her
export function getExercises(ageGroup?: AgeGroup): Exercise[] {
  if (!ageGroup) return exercises;
  return exercises.filter((ex) => ex.ageGroup === ageGroup);
}

// Henter én øvelse basert på id
// FASE 2: Koble til Supabase her
export function getExerciseById(id: string): Exercise | undefined {
  return exercises.find((ex) => ex.id === id);
}
