// Sponsor – diskré sponsor-bar som vises på øvelses-sider
// Kan gjøres sticky nederst på siden via wrapper i layout

interface SponsorProps {
  sticky?: boolean;
}

export default function Sponsor({ sticky = false }: SponsorProps) {
  return (
    <div
      className={`w-full ${sticky ? 'sticky bottom-0 z-40' : ''}`}
      style={{ background: 'rgba(4,2,2,0.95)', backdropFilter: 'blur(8px)' }}
    >
      <div
        className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-center gap-3"
        style={{ borderTop: '1px solid rgba(255,122,26,0.1)' }}
      >
        <span className="text-[#A1A1AA] text-xs">Sponset av</span>

        {/* Sponsor-logo placeholder */}
        <a
          href="#"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          aria-label="Besøk vår sponsor"
        >
          <div className="w-6 h-6 rounded bg-[#FF7A1A] flex items-center justify-center">
            <span className="text-white text-[10px] font-bold">S</span>
          </div>
          <span className="text-[#FEFEFE] text-xs font-medium">SponsorNavn</span>
        </a>
      </div>
    </div>
  );
}
