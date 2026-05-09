import Link from "next/link"

interface SponsorProps {
  name: string
  logoUrl?: string
  websiteUrl: string
}

export function Sponsor({ name, logoUrl, websiteUrl }: SponsorProps) {
  return (
    <div className="border-t border-white/10 bg-[#0a0505] py-4">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center gap-4">
          <span className="text-xs text-[#A1A1AA]">Støttet av</span>
          <Link
            href={websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 transition-opacity hover:opacity-80"
          >
            {logoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={logoUrl} alt={name} className="h-6 w-auto" />
            ) : (
              <span className="text-sm font-medium text-white">{name}</span>
            )}
          </Link>
        </div>
      </div>
    </div>
  )
}
