"use client"

import { salon } from "@/config/salon"

export function FloatingWhatsApp() {
  return (
    <a
      href={`https://wa.me/${salon.whatsapp}?text=${encodeURIComponent("Hello F-6 Spa & Saloon, I’m interested in your services")}`}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-[var(--gold)] px-5 py-3 text-[#17120a] shadow-2xl shadow-black/30 transition-colors hover:bg-[var(--goldLight)]"
      target="_blank"
      rel="noopener noreferrer"
    >
      <svg
        className="w-6 h-6 text-[var(--bgDark)]"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M21 11.5a8.4 8.4 0 01-1.2 4.3 8.5 8.5 0 01-7.3 4.2 8.4 8.4 0 01-4-.9L3 21l1.9-5.3a8.4 8.4 0 01-1-4.1 8.5 8.5 0 014.2-7.3 8.4 8.4 0 014.3-1.2h.5a8.5 8.5 0 018.1 8.1v.3z"
        />
      </svg>
      <span className="text-sm font-medium">WhatsApp</span>
    </a>
  )
}
