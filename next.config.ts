/*
 * next.config.ts
 * Next.js-konfigurasjon for hele appen.
 *
 * Her legger du global build-/runtime-konfig, f.eks.:
 *   - images.remotePatterns  (når øvelseskort skal vise bilder fra et CDN)
 *   - redirects() / rewrites()
 *   - env / experimental-flagg
 *
 * Holdes bevisst minimal i fase 1.
 */

import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // FASE 2: Legg til images.remotePatterns her hvis øvelsesbilder
  // hentes fra en ekstern host (f.eks. Supabase Storage eller Vimeo).
}

export default nextConfig
