import { salon } from "@/config/salon"

export function Footer() {
  const year = 2026

  return (
    <footer className="border-t border-white/10 bg-[#100f0c] py-10 text-[#f4f0e9]">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="font-serif text-2xl font-medium tracking-tight text-[var(--text-primary)]">
            {salon.name}
          </div>

          <div className="flex items-center gap-4 text-[var(--textSecondary)]">
            <a
              href={salon.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--gold)] transition-opacity"
            >
              Instagram
            </a>
            <a
              href={salon.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--gold)] transition-opacity"
            >
              Facebook
            </a>
          </div>
        </div>

        <div className="mt-6 text-center text-xs text-white/45">
          &copy; {year} {salon.name}. Sample prices displayed.
        </div>
      </div>
    </footer>
  )
}
