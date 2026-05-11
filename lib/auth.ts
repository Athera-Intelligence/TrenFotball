/*
 * lib/auth.ts
 * Autentisering – placeholder for fase 1.
 * FASE 2: Koble til Supabase Auth her.
 */

export interface User {
  id: string
  email: string
  name: string
}

/** Henter innlogget bruker. Returnerer null i fase 1. */
export function getCurrentUser(): User | null {
  // FASE 2: return await supabase.auth.getUser()
  return null
}

/** Sjekker om noen er logget inn */
export function isLoggedIn(): boolean {
  return getCurrentUser() !== null
}
