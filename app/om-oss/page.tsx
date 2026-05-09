// Om oss-side for TrenFotball
// Forteller om prosjektet, bakgrunn og visjon

export const metadata = {
  title: 'Om TrenFotball',
  description: 'Les om tankene og menneskene bak TrenFotball.',
};

// Seksjonene på siden
const sections = [
  {
    id: 'hvorfor',
    heading: 'Hvorfor TrenFotball?',
    body: 'Mange fotballtrenere bruker timer på å lete etter gode øvelser, spre dem over mange steder, eller lage egne Word-dokument. TrenFotball samler det beste innholdet på ett sted – enkelt å finne, enkelt å vise på skjerm til laget.',
  },
  {
    id: 'annerledes',
    heading: 'Hva er annerledes?',
    body: 'Vi fokuserer på video fremfor tekst og tegninger. Hvert øvelsesklipp er kort, tydelig og profesjonelt laget. Filtreringen etter aldersgruppe sørger for at du alltid ser relevant innhold – enten du trener 6-åringer eller et juniorlag på 15.',
  },
  {
    id: 'bakgrunn',
    heading: 'Bakgrunnen',
    body: 'TrenFotball ble startet av en trener som var frustrert over mangelen på norske digitale ressurser for fotballtrenere i breddefotballen. Målet var enkelt: lag noe som faktisk fungerer på sidebanen, med telefonen i hånden.',
  },
  {
    id: 'veien-videre',
    heading: 'Veien videre',
    body: 'Vi jobber kontinuerlig med å legge til flere øvelser, lage treningsplaner og tilby personaliserte anbefalinger basert på lagenes behov. Har du innspill eller ønsker å bidra? Ta kontakt!',
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-full flex flex-col" style={{ background: '#040202' }}>
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 py-8">

        {/* Sideoverskrift */}
        <h1 className="text-3xl sm:text-4xl font-bold text-[#FEFEFE] mb-2">
          Om TrenFotball
        </h1>
        <p className="text-[#A1A1AA] mb-8">
          Norges enkleste verktøy for fotballtrenere.
        </p>

        {/* Banner-bilde med mørkt overlay */}
        <div
          className="w-full rounded-[8px] overflow-hidden mb-10 relative"
          style={{ aspectRatio: '16/5', background: 'linear-gradient(135deg, #1a1209, #0d0804)' }}
        >
          {/* Mørkt overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-[#FF7A1A] flex items-center justify-center mx-auto mb-3 opacity-80">
                <svg width="24" height="28" viewBox="0 0 24 28" fill="none" aria-hidden="true">
                  <path d="M3 2L21 14L3 26V2Z" fill="white" />
                </svg>
              </div>
              <p className="text-[#A1A1AA] text-sm">Fotballbane bilde</p>
            </div>
          </div>
          {/* Dekorativ linjegrid (fotballbane-aktig) */}
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: `
                linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)
              `,
              backgroundSize: '60px 40px',
            }}
            aria-hidden="true"
          />
        </div>

        {/* Tekst-seksjoner */}
        <div className="flex flex-col gap-10">
          {sections.map((section) => (
            <section key={section.id}>
              <h2 className="text-xl font-semibold text-[#FEFEFE] mb-3 flex items-center gap-2">
                <span
                  className="inline-block w-3 h-3 rounded-sm bg-[#FF7A1A] shrink-0"
                  aria-hidden="true"
                />
                {section.heading}
              </h2>
              <p className="text-[#A1A1AA] leading-relaxed text-base max-w-2xl">
                {section.body}
              </p>
            </section>
          ))}
        </div>

        {/* Footer-linje */}
        <footer className="mt-16 pt-6 border-t border-white/10 text-center">
          <p className="text-[#A1A1AA] text-sm">
            TrenFotball er startet av{' '}
            <span className="text-[#FEFEFE] font-medium">Svein J. Mo.</span>
          </p>
        </footer>
      </main>
    </div>
  );
}
