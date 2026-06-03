/*
 * layout.tsx
 * Hoved-layout for alle sider.
 * Setter opp font, metadata og felles HTML-struktur.
 */

import type { Metadata, Viewport } from "next"
import type { ReactNode } from "react"
import { Inter, Encode_Sans_Expanded } from "next/font/google"
// @ts-ignore: allow global CSS import without explicit module declarations
import "./globals.css"

/* Inter – brødtekst og UI */
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

/* Encode Sans Expanded – kun brukt i logo */
const encodeSans = Encode_Sans_Expanded({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-logo",
})

/* SEO-metadata */
export const metadata: Metadata = {
  title: {
    default: "TrenFotball – Planlegg fotballtrening på minutter",
    template: "%s | TrenFotball",
  },
  description:
    "Finn, velg og vis øvelser til laget ditt. Gratis treningsverktøy for fotballtrenere i alle aldersgrupper.",
  keywords: ["fotball", "trening", "øvelser", "fotballtrening", "trener"],
  authors: [{ name: "Svein J. Mo" }],
  openGraph: {
    type: "website",
    locale: "nb_NO",
    url: "https://trenfotball.no",
    siteName: "TrenFotball",
  },
}

export const viewport: Viewport = {
  themeColor: "#040202",
}

export default function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <html lang="no" className={`${inter.variable} ${encodeSans.variable}`}>
      <body className="min-h-screen bg-background font-sans text-[#F2F2F2] antialiased">
        {children}
      </body>
    </html>
  )
}
