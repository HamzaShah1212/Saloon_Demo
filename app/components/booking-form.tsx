"use client"

import { salon } from "@/config/salon"
import { useState } from "react"

export function BookingForm() {
  const [name, setName] = useState("")
  const [selectedService, setSelectedService] = useState("")
  const [date, setDate] = useState("")
  const [time, setTime] = useState("")

  const services = [
    { value: "hair-cut", label: "Hair Cut (PKR 800)" },
    { value: "hair-color", label: "Hair Coloring (PKR 2,500)" },
    { value: "facial", label: "Facial (PKR 1,500)" },
    { value: "massage", label: "Swedish Massage (PKR 3,800)" },
    { value: "bridal", label: "Bridal Package (PKR 15,000)" },
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const message = `Hello! I'd like to book an appointment.\n\nName: ${name}\nService: ${selectedService}\nDate: ${date}\nTime: ${time}\n\nPlease confirm availability.`
    const whatsappUrl = `https://wa.me/${salon.whatsapp}?text=${encodeURIComponent(
      message
    )}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <section id="booking" className="section-pad bg-[#171511] text-[#f4f0e9]">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-12 text-center"><p className="eyebrow text-[var(--gold-light)]">A little time for yourself</p><h2 className="mt-4 font-serif text-4xl md:text-6xl">Let’s make it <span className="italic text-[var(--gold-light)]">happen.</span></h2><p className="mt-4 text-sm text-white/60">Tell us what you have in mind. We’ll take it from there.</p></div>

        <form onSubmit={handleSubmit} className="mx-auto max-w-3xl rounded-2xl border border-white/10 bg-[#201d18] p-6 md:p-10">
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="mb-2 block text-sm font-medium text-white/70">
                Name
              </label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name" className="w-full rounded-lg border border-white/15 bg-black/20 p-3 text-base text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-[var(--gold)]"
                aria-label="Your name"
                required
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-white/70">
                Service
              </label>
              <select
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="w-full rounded-lg border border-white/15 bg-[#171511] p-3 text-base text-white focus:outline-none focus:ring-2 focus:ring-[var(--gold)]"
                required
              >
                <option value="">Select a service</option>
                {services.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-white/70">
              Date
            </label>
            <input
              value={date}
              onChange={(e) => setDate(e.target.value)}
              type="date"
              className="w-full rounded-lg border border-white/15 bg-black/20 p-3 text-base text-white focus:outline-none focus:ring-2 focus:ring-[var(--gold)]"
              aria-label="Preferred date"
              required
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="mb-2 block text-sm font-medium text-white/70">
                Time
              </label>
              <input
                value={time}
                onChange={(e) => setTime(e.target.value)}
                type="time"
                className="w-full rounded-lg border border-white/15 bg-black/20 p-3 text-base text-white focus:outline-none focus:ring-2 focus:ring-[var(--gold)]"
                aria-label="Preferred time"
                required
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-white/70">
                Prefer to chat?
              </label>
              <a
                href={`https://wa.me/${salon.whatsapp}?text=I%27m%20ready%20to%20book`}
                className="text-sm leading-6 text-[var(--gold-light)] underline underline-offset-2 hover:opacity-90"
                target="_blank"
                rel="noopener noreferrer"
              >
                Skip form & message on WhatsApp directly
              </a>
            </div>
          </div>

          <button
            type="submit"
            className="mt-6 w-full rounded-lg bg-[var(--gold)] py-4 text-base font-semibold text-[#17120a] transition-colors hover:bg-[var(--gold-light)]"
          >
            Book Now
          </button>
        </form>
      </div>
    </section>
  )
}
