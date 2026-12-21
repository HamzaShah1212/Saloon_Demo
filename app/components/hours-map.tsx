import { salon } from "@/config/salon"

export function HoursMap() {
  return (
    <section id="contact" className="section-pad bg-[#171511] text-[#f4f0e9]">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="eyebrow inline-flex rounded-full bg-[var(--gold)]/15 px-4 py-2 text-[var(--gold-light)]">Come by</p><h2 className="mt-5 font-serif text-4xl md:text-6xl">Find your way <span className="italic text-[var(--gold-light)]">to us.</span></h2></div><p className="max-w-sm text-sm leading-6 text-white/60">Your next little reset is closer than you think. We’d love to welcome you.</p></div>
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.4fr]">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <div className="rounded-2xl border border-[var(--gold)]/40 bg-[#211e18] p-6 md:p-7"><p className="eyebrow text-[var(--gold-light)]">Opening hours</p><div className="mt-5 space-y-3">{salon.openingHours.split("\n").map((hour) => <p key={hour} className="flex items-center gap-3 text-sm text-white/85"><span className="h-2 w-2 rounded-full bg-[var(--gold)]" />{hour}</p>)}</div><p className="mt-5 border-t border-white/10 pt-4 text-xs text-white/45">Message us to confirm appointment availability.</p></div>
            <div className="rounded-2xl border border-white/10 bg-[#211e18] p-6 md:p-7"><p className="eyebrow text-[var(--gold-light)]">Visit the salon</p><p className="mt-5 font-serif text-2xl text-white">{salon.address}</p><a className="mt-3 inline-block text-sm font-medium text-[var(--gold-light)] underline underline-offset-4" href={`tel:${salon.phone.replace(/\s/g, "")}`}>{salon.phone}</a><div className="mt-5 flex gap-5 border-t border-white/10 pt-4"><a className="text-sm text-white/70 transition hover:text-[var(--gold-light)]" href={salon.instagram} target="_blank" rel="noreferrer">Instagram ↗</a><a className="text-sm text-white/70 transition hover:text-[var(--gold-light)]" href={salon.facebook} target="_blank" rel="noreferrer">Facebook ↗</a></div></div>
          </div>
          <div className="overflow-hidden rounded-2xl border-2 border-[var(--gold)]/50 bg-[#211e18] p-1 shadow-[0_20px_60px_rgba(0,0,0,0.3)]"><iframe title="Map showing Top City, Islamabad" src="https://maps.google.com/maps?q=Top%20City%2C%20Islamabad%2C%20Pakistan&z=14&output=embed" className="h-[400px] w-full rounded-xl border-0 md:h-[500px]" loading="lazy" /><a href={salon.googleMapsUrl} target="_blank" rel="noreferrer" className="block bg-[#211e18] px-4 py-3 text-sm font-medium text-[var(--gold-light)] hover:text-white">Open directions in Google Maps ↗</a></div>
        </div>
      </div>
    </section>
  )
}
