/*
 * app/page.tsx
 * Startside – viser hero-seksjonen og sponsor-bar.
 */

import { Navbar }      from "@/components/Navbar"
import { HeroSection } from "@/components/HeroSection"
import { Sponsor }     from "@/components/Sponsor"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
      </main>
      <Sponsor />
    </div>
  )
}
