import Image from "next/image"
import { salon } from "@/config/salon"

export function Deals() {
  return (
    <section className="bg-[#171511] px-6 py-20 text-[#f4f0e9] md:px-10 md:py-28">
      <div className="mx-auto grid max-w-7xl overflow-hidden rounded-3xl border border-white/10 bg-[#201d18] md:grid-cols-2">
        <div className="relative min-h-[320px] md:min-h-[460px]">
          <Image src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=85" alt="Relaxing spa treatment" fill unoptimized sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          <span className="absolute bottom-6 left-6 rounded-full border border-white/50 bg-black/20 px-4 py-2 text-xs uppercase tracking-[0.18em] text-white">Make space for you</span>
        </div>
        <div className="flex flex-col justify-center p-8 md:p-14">
          <p className="eyebrow text-[var(--gold-light)]">The slow-down edit</p>
          <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">Your own little<br /><span className="italic text-[var(--gold-light)]">reset button.</span></h2>
          <p className="mt-5 max-w-md text-sm leading-7 text-white/65">Settle into a restorative massage, then leave feeling lighter. Ask our team about the spa package and make an afternoon of it.</p>
          <div className="mt-8 flex items-center justify-between border-t border-white/15 pt-6"><div><p className="text-xs uppercase tracking-widest text-white/45">Spa package</p><p className="mt-1 font-serif text-xl text-[var(--gold-light)]">Complete relaxation</p></div><a href={`https://wa.me/${salon.whatsapp}?text=Hi%2C%20please%20tell%20me%20about%20the%20spa%20package`} target="_blank" rel="noreferrer" className="rounded-full bg-[var(--gold)] px-5 py-3 text-sm font-semibold text-[#17120a] hover:bg-[var(--gold-light)]">Ask us ↗</a></div>
        </div>
      </div>
    </section>
  )
}
