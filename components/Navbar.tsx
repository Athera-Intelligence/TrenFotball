/*
 * components/Navbar.tsx
 * Navigasjonsbar – vises øverst på alle sider.
 * Inneholder logo, lenker og hamburger-meny på mobil.
 * FASE 2: Legg til innloggingsknapp og brukerinfo her.
 */

"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()

  /* Marker Øvelser-knappen som aktiv når vi er på øvelsessidene */
  const onExercisePage = pathname.startsWith("/ovelser")

  return (
    <nav className="fixed left-0 right-0 top-0 z-50 h-20 bg-[#1C1917]/60 backdrop-blur-sm">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-[120px]">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 no-underline">
          {/* Sirkel med play-trekant */}
          <div
            className="flex shrink-0 items-center justify-center"
            style={{
              width: "31px", height: "31px",
              borderRadius: "50%",
              border: "2.2px solid #F27405",
              filter: "drop-shadow(0px 4px 4px rgba(0,0,0,0.25))",
            }}
          >
            <div style={{
              width: 0, height: 0,
              borderTop: "6px solid transparent",
              borderBottom: "6px solid transparent",
              borderLeft: "10px solid #F27405",
              marginLeft: "2px",
            }} />
          </div>

          {/* Tekst: "tren" hvit + "fotball" oransje */}
          <span className="font-logo text-[19px] font-bold leading-9" style={{ letterSpacing: "-0.6px" }}>
            <span className="text-[#F2F2F2]">tren</span>
            <span className="text-[#F27405]">fotball</span>
          </span>
        </Link>

        {/* Desktop-lenker */}
        <div className="hidden items-center gap-[38px] md:flex">
          <Link href="/om-oss" className="text-base font-medium text-[#F2F2F2] transition-colors hover:text-[#F27405]">
            Om oss
          </Link>

          {/* FASE 2: Legg til innloggingsknapp her */}

          <Link
            href="/ovelser"
            className={`rounded-[10px] px-6 py-2 text-base font-medium transition-colors ${
              onExercisePage
                ? "bg-[#e06810] text-[#F2F2F2]"
                : "bg-[#F27405] text-[#452101] hover:bg-[#e06810] hover:text-[#F2F2F2]"
            }`}
          >
            Øvelser
          </Link>
        </div>

        {/* Hamburger-knapp – kun mobil */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg p-2 text-[#F2F2F2] transition-colors hover:bg-white/10 md:hidden"
          aria-label={menuOpen ? "Lukk meny" : "Åpne meny"}
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobil-meny */}
      {menuOpen && (
        <div className="border-t border-white/10 bg-[#1C1917]/90 py-4 backdrop-blur-sm md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4">
            <Link href="/om-oss" onClick={() => setMenuOpen(false)} className="text-base font-medium text-[#F2F2F2] hover:text-[#F27405]">
              Om oss
            </Link>
            <Link href="/ovelser" onClick={() => setMenuOpen(false)} className="rounded-[10px] bg-[#F27405] px-6 py-2 text-center text-base font-medium text-[#452101] hover:bg-[#e06810] hover:text-[#F2F2F2]">
              Øvelser
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
