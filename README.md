# TrenFotball

Gratis treningsverktøy for fotballtrenere – finn, velg og vis øvelser tilpasset
alder og nivå. Ingen innlogging i fase 1.

> **Status:** Fase 1 (statisk innhold). Fase 2 kobler på Supabase for auth og data.
> Søk etter `FASE 2` i koden for å finne alle integrasjonspunkter.

---

## Teknologi

| Område       | Valg                                   |
| ------------ | -------------------------------------- |
| Rammeverk    | Next.js 15                             |
| Språk        | TypeScript                             |
| UI           | React 19                               |
| Styling      | Tailwind CSS v4 (tokens i `globals.css`) |
| Ikoner       | lucide-react                           |
| Video        | @vimeo/player                          |
| Fonter       | Inter (tekst) + Encode Sans Expanded (logo) |

---

## Komme i gang

Krever **Node 20+**.

```bash
npm install      # installer avhengigheter
npm run dev      # start dev-server på http://localhost:3000
npm run build    # produksjonsbygg
npm run start    # kjør produksjonsbygg
npm run lint     # ESLint
```

---

## Mappestruktur

```
app/                 # Ruter (Next.js App Router). Hver mappe = en URL.
  layout.tsx         #   Rot-layout: fonter, <html>/<body>, global metadata
  globals.css        #   Design-tokens (farger, fonter, radius) + global CSS
  page.tsx           #   Startside  (/)
  om-oss/page.tsx    #   Om oss     (/om-oss)
  ovelser/
    page.tsx         #   Øvelsesoversikt med filter   (/ovelser)
    [id]/page.tsx    #   Enkeltøvelse med video       (/ovelser/[id])

components/          # Gjenbrukbare UI-komponenter (ingen datahenting her)
  Navbar.tsx         #   Global toppmeny
  HeroSection.tsx    #   Hero på startsiden
  ExerciseCard.tsx   #   Øvelseskort i grid
  VideoPlayer.tsx    #   Vimeo-spiller (isolert – bytt leverandør kun her)
  Sponsor.tsx        #   Sponsor-bar i bunnen

lib/                 # Data og logikk (ingen JSX)
  exercises.ts       #   Øvelsesdata + henter-funksjoner + kategorier
  auth.ts            #   Auth-placeholder (kobles til Supabase i fase 2)

public/              # Statiske filer servert som de er (bilder o.l.)
docs/design/         # Designreferanser (skjermbilder fra Figma)
```

---

## Hvor legger jeg hva?

| Jeg vil ...                          | Gjør dette                                                        |
| ------------------------------------ | ---------------------------------------------------------------- |
| **Legge til en ny side**             | Lag `app/<rute>/page.tsx`. Mappenavnet blir URL-en.              |
| **Lage en gjenbrukbar UI-bit**       | Ny fil i `components/`, eksporter en navngitt komponent.         |
| **Legge til/endre øvelser**          | Rediger `EXERCISES`-arrayet i `lib/exercises.ts`.               |
| **Legge til en ny kategori/fane**    | Legg til i `CATEGORIES` i `lib/exercises.ts`.                   |
| **Endre farger/fonter (design)**     | Rediger CSS-variablene i `app/globals.css` (`:root`).           |
| **Bytte videoleverandør**            | Endre kun `components/VideoPlayer.tsx`.                          |
| **Koble på database/auth**           | Se `FASE 2`-kommentarer i `lib/exercises.ts` og `lib/auth.ts`.  |

---

## Designsystem

Definert som CSS-variabler i `app/globals.css`. Bruk alltid disse, ikke nye hex-koder.

| Token            | Verdi     | Bruk                          |
| ---------------- | --------- | ----------------------------- |
| `--bg-main`      | `#040202` | Hovedbakgrunn                 |
| `--orange`       | `#F27405` | Aksent / primærknapper        |
| `--bg-secondary` | `#452101` | Sekundær / tekst på aksent    |
| `--text-main`    | `#F2F2F2` | Primærtekst                   |
| `--text-muted`   | `#A1A1AA` | Sekundærtekst                 |

**Typografi:** Inter. H1 56–64px Bold · H2 32–40px SemiBold · Body 16–18px · Small 14px.
**Avstand:** 8px-system (8 / 16 / 24 / 32 / 40 / 64). **Radius:** 8px.
**Ikoner:** lucide-react, 20px eller 24px, 2px strek.

---

## Konvensjoner

- Hver fil har en kort topptekst-kommentar som forklarer hva den gjør.
- `components/` inneholder kun presentasjon; datahenting bor i `lib/`.
- Datafunksjoner i `lib/exercises.ts` er bevisst tynne slik at de enkelt kan
  byttes ut med Supabase-kall i fase 2 uten å endre komponentene.

---

## Merknader for leveranse / deploy

> **1. NODE_ENV ved bygging.** `npm run build` (Next.js produksjonsbygg) krever
> `NODE_ENV=production`. Hvis `NODE_ENV` står til `development`, feiler bygget med
> `Cannot find module for page ...`. Vanlige hostingplattformer (Vercel, Netlify
> o.l.) setter `NODE_ENV=production` automatisk, så dette gjelder kun manuelle
> bygg i miljøer der variabelen er overstyrt.

> **2. Fase 2-koblinger (når klienten leverer innhold/tjenester).**
> - **Vimeo-IDer og øvelsesbilder:** legges inn i `EXERCISES`-arrayet i
>   `lib/exercises.ts` (`vimeoId` og det valgfrie `image`-feltet).
> - **Database og innlogging (Supabase):** kobles på `FASE 2`-markørene i
>   `lib/auth.ts` og `lib/exercises.ts`. Komponentene trenger ingen endring.
> - **Hemmeligheter:** legg miljøvariabler i `.env.local` (ikke commit den) og
>   dokumentér nødvendige nøkler i en `.env.example`.
