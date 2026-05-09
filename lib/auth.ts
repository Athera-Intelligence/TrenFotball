// Autentiseringshjelpere for TrenFotball
// FASE 2: Koble til innlogging her – bytt ut placeholders med ekte auth (f.eks. Supabase Auth)

export interface User {
  id: string;
  email: string;
  name?: string;
}

// Returnerer innlogget bruker, eller null om ikke innlogget
// FASE 2: Koble til innlogging her
export async function getCurrentUser(): Promise<User | null> {
  return null;
}

// Sjekker om bruker er innlogget
// FASE 2: Koble til innlogging her
export async function isLoggedIn(): Promise<boolean> {
  return false;
}
