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

// FASE 2 note: when getCurrentUser() becomes async (Supabase), this must also
// become async — every call site will need to be updated at the same time.
export function isLoggedIn(): boolean {
  return getCurrentUser() !== null
}
