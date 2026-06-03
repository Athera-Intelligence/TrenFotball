/*
 * app/om-oss/page.tsx
 * Om oss-siden – statisk informasjonsside om TrenFotball.
 * Tekst levert av Svein J. Mo.
 */

import type { Metadata } from "next"
import type { ReactNode } from "react"
import { Navbar }  from "@/components/Navbar"
import { Sponsor } from "@/components/Sponsor"

export const metadata: Metadata = {
  title: "Om TrenFotball",
  description: "Les om bakgrunnen og visjonen bak TrenFotball – gratis treningsverktøy for fotballtrenere.",
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pb-20">

        {/* ── Banner ─────────────────────────────────────────── */}
        <div className="relative h-80 overflow-hidden bg-[#040202]">

          {/* Mørk bakgrunn med subtil oransje glow */}
          <div className="absolute inset-0 bg-[#0d0a08]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_0%,rgba(242,116,5,0.08),transparent_60%)]" />

          {/* Grid-mønster */}
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage: `
                linear-gradient(rgba(242,116,5,0.04) 1px, transparent 1px),
                linear-gradient(90deg, rgba(242,116,5,0.04) 1px, transparent 1px)
              `,
              backgroundSize: "40px 40px",
            }}
          />

          {/* Gradient mot bunnen */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#040202]" />

          {/* Tittel */}
          <div className="absolute bottom-10 left-0 right-0 px-6 sm:px-12 lg:px-[120px]">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[3px] text-[#F27405]">
              Om oss
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-[#F2F2F2] sm:text-5xl lg:text-6xl">
              TrenFotball
            </h1>
          </div>
        </div>

        {/* ── Innhold ────────────────────────────────────────── */}
        <div className="mx-auto max-w-3xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">

          {/* Rett på sak */}
          <Section title="Rett på sak">
            <p>
              TrenFotball gjør det enkelt å finne fotballøvelser tilpasset alder og nivå.
              Her kan trenere, lag og spillere finne øvelser helt gratis – uten innlogging
              og unødvendige steg.
            </p>
          </Section>

          {/* Hvorfor */}
          <Section title="Hvorfor finnes TrenFotball?">
            <p>
              Mange trenere bruker mye tid på å planlegge økter, lete etter øvelser og
              finne en god struktur. TrenFotball er laget for å gjøre dette enklere.
            </p>
          </Section>

          {/* Hva er annerledes */}
          <Section title="Hva er annerledes?">
            <p className="mb-4">
              Vi har samlet øvelser organisert etter alder og nivå, slik at det blir
              raskt og enkelt å finne gode treninger.
            </p>
            <ul className="space-y-3">
              {["Ingen innlogging", "Ingen unødvendige funksjoner", "Bare fotballtrening"].map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-3 rounded-lg border border-[#2a2015] bg-[#1a1209] px-4 py-3 text-[#F2F2F2] transition-colors hover:border-[#F27405]/30"
                >
                  <span className="font-bold text-[#F27405]">✓</span>
                  {point}
                </li>
              ))}
            </ul>
          </Section>

          {/* Bakgrunnen */}
          <Section title="Bakgrunnen">
            <p>
              Prosjektet bygger videre på erfaringer fra utviklingen av CoachYou – et
              treningsverktøy som fikk støtte fra Innovasjon Norge. Det sportslige
              innholdet er utviklet i samarbeid med personer med erfaring fra
              fotballtrening, for å sikre kvalitet og gyldighet.
            </p>
          </Section>

          {/* Veien videre */}
          <Section title="Veien videre">
            <p>
              TrenFotball er første steg. Neste trinn i utviklingen skal gi trenere og
              klubber mulighet til å planlegge økter, organisere innhold og dele med
              laget. TrenFotball skal bli et samlet verktøy for trening, planlegging og
              kommunikasjon. På sikt er målet å utvikle tilsvarende løsninger for
              flere idretter.
            </p>
          </Section>

          {/* Footer */}
          <footer className="border-t border-white/[0.08] pt-8 text-center">
            <p className="text-[#A1A1AA]">
              TrenFotball er startet av{" "}
              <span className="font-semibold text-[#F2F2F2]">Svein J. Mo</span>.
            </p>
          </footer>

        </div>
      </main>

      <Sponsor />
    </div>
  )
}

/* ── Hjelpkomponent: seksjon med oransje strek ──────────── */
function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-4 flex items-center gap-3 text-[2rem] font-semibold leading-tight text-[#F2F2F2] sm:text-4xl">
        {/* Oransje strek */}
        <span className="h-8 w-[3px] shrink-0 rounded-full bg-[#F27405]" />
        {title}
      </h2>
      <div className="text-lg leading-relaxed text-[#A1A1AA]">
        {children}
      </div>
    </section>
  )
}
