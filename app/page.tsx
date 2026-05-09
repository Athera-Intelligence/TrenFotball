// Hjemmeside for TrenFotball
// Mørk hero med gradient, overskrift, tre feature-punkter og CTA-knapp

import HeroButton from '../components/HeroButton';

// Feature-punkter under overskriften
const features = [
  { icon: '⚡', text: 'Finn øvelser raskt' },
  { icon: '✓', text: 'Velg øvelser enkelt' },
  { icon: '▶', text: 'Vis øvelser til laget' },
];

export default function HomePage() {
  return (
    <main className="flex-1 flex flex-col">
      {/* Hero-seksjon med mørk gradient */}
      <section
        className="flex-1 flex flex-col items-center justify-center text-center px-6 py-24 md:py-36"
        style={{
          background: 'linear-gradient(160deg, #040202 0%, #1a0f05 60%, #040202 100%)',
          minHeight: 'calc(100dvh - 65px)',
        }}
      >
        {/* Innholds-boks */}
        <div className="max-w-2xl w-full mx-auto">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-8"
            style={{ background: 'rgba(255,122,26,0.1)', border: '1px solid rgba(255,122,26,0.2)' }}>
            <div className="w-1.5 h-1.5 rounded-full bg-[#FF7A1A]" />
            <span className="text-[#FF7A1A] text-xs font-medium">Norsk fotballtrening</span>
          </div>

          {/* Hoved-overskrift */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight tracking-tight mb-6">
            <span className="text-[#FEFEFE]">Planlegg fotballtrening</span>
            <br />
            <span className="text-[#FF7A1A]">på minutter</span>
          </h1>

          {/* Ingress */}
          <p className="text-[#A1A1AA] text-lg md:text-xl leading-relaxed mb-10 max-w-lg mx-auto">
            Profesjonelle øvelser for alle aldersgrupper – fra 6 år til senior.
            Klar til bruk på treningsfeltet.
          </p>

          {/* Feature-punkter med oransje ikoner */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
            {features.map((feature) => (
              <div
                key={feature.text}
                className="flex items-center gap-2"
              >
                <span
                  className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0"
                  style={{ background: 'rgba(255,122,26,0.15)', color: '#FF7A1A' }}
                >
                  {feature.icon}
                </span>
                <span className="text-[#FEFEFE] text-sm font-medium">{feature.text}</span>
              </div>
            ))}
          </div>

          {/* CTA-knapp */}
          <div className="flex flex-col items-center gap-3">
            <HeroButton />

            {/* Frihet-tekst under knappen */}
            <p className="text-[#A1A1AA] text-sm">Gratis – ingen innlogging</p>
          </div>
        </div>

        {/* Dekorativ bunngradient */}
        <div
          className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
          style={{ background: 'linear-gradient(to bottom, transparent, #040202)' }}
          aria-hidden="true"
        />
      </section>
    </main>
  );
}
