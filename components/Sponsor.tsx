/*
 * components/Sponsor.tsx
 * Sponsor-bar – vises sticky i bunnen på alle sider.
 *
 * REDIGER SPONSOR:
 * Bytt ut name, websiteUrl og logoUrl nedenfor.
 *
 * LOGO:
 * 1. Legg logofilen i: /public/images/sponsor-logo.png
 * 2. Fjern kommentar-taggen rundt <img> nedenfor
 * 3. Slett <div>-placeholderen
 */

import Link from "next/link"

// Static config — lives outside the component so it is not recreated on every render.
const SPONSOR = {
  name:       "Sponsor AS",
  websiteUrl: "https://example.com",
  logoUrl:    "/images/sponsor-logo.png", // legg logofilen i /public/images/
}

export function Sponsor() {

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/[0.06] bg-[#0a0505]">
      <div className="mx-auto flex max-w-7xl items-center px-4 py-3">

        {/* Eier – venstre side */}
        <span className="mr-auto text-[10px] tracking-wide text-white/15">
          © <span className="font-medium text-white/20">Svein J. Mo</span>
        </span>

        {/* Sponsor – midten */}
        <div className="flex items-center gap-3">
          <span className="text-[11px] uppercase tracking-widest text-[#A1A1AA]">
            Samarbeidspartner
          </span>

          {/* Sponsor-logo og navn – klikk åpner sponsors nettside */}
          <Link
            href={SPONSOR.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 transition-opacity hover:opacity-80"
          >
            {/*
              SPONSOR LOGO:
              Fjern kommentaren under og slett placeholder-divven
              når logoen er lagt i /public/images/sponsor-logo.png

              <img
                src={SPONSOR.logoUrl}
                alt={SPONSOR.name}
                className="h-6 w-auto"
              />
            */}

            {/* Placeholder – fjernes når ekte logo er klar */}
            <div className="flex h-6 min-w-[80px] items-center justify-center rounded bg-white/[0.06] px-2 text-[11px] text-[#A1A1AA]">
              Logo her
            </div>

            <span className="text-sm font-semibold text-[#F2F2F2]">{SPONSOR.name}</span>
          </Link>
        </div>

        {/* Utvikler-kreditt – høyre side */}
        <span className="ml-auto text-[10px] tracking-wide text-white/15">
          Built by <span className="font-medium text-[#F27405]/40">Jesse Yuu Laukvik</span>
        </span>

      </div>
    </div>
  )
}
