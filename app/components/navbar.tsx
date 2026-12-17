import { salon } from "@/config/salon"
import Link from "next/link"

export function Navbar() {
  return (
    <nav
      className="absolute left-0 right-0 top-0 z-50 border-b border-white/15 bg-[#171511]/95 shadow-lg shadow-black/20 backdrop-blur-xl"
    >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:px-10">
        <Link
          href="/"
          className="font-serif text-xl font-medium tracking-tight text-white hover:text-[var(--gold-light)] md:text-2xl"
        >
          {salon.name}
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <Link
            href="#services"
            className="text-sm font-medium text-white/85 transition-colors hover:text-[var(--gold-light)]"
          >
            Services
          </Link>
          <Link
            href="#booking"
            className="text-sm font-medium text-white/85 transition-colors hover:text-[var(--gold-light)]"
          >
            Booking
          </Link>
          <Link
            href="#about"
            className="text-sm font-medium text-white/85 transition-colors hover:text-[var(--gold-light)]"
          >
            About
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={`https://wa.me/${salon.whatsapp}`}
            className="flex items-center gap-2 rounded-full bg-[var(--gold)] px-5 py-2.5 text-sm font-semibold text-[#17120a] shadow-md shadow-black/20 transition-colors hover:bg-[var(--gold-light)]"
            target="_blank"
            rel="noopener noreferrer"
          >
            Book on WhatsApp
          </a>
        </div>
      </div>
    </nav>
  )
}
