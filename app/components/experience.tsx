import Image from "next/image"
import { salon } from "@/config/salon"

const moments = [
  { number: "01", title: "Tell us what you need", copy: "Share the look, treatment, or little reset you have in mind. We’ll help you choose a service that suits you." },
  { number: "02", title: "Settle into your visit", copy: "Arrive at a time that works for you and let the team know about any preferences before your service begins." },
  { number: "03", title: "Leave feeling refreshed", copy: "Take a moment for yourself, enjoy your service, and ask us for simple aftercare guidance before you go." },
]

export function Experience() {
  return (
    <section className="section-pad bg-[#171511] text-[#f4f0e9]">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 md:px-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
        <div className="relative min-h-[440px] overflow-hidden rounded-2xl md:min-h-[600px]">
          <Image src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1200&q=85" alt="A calm, welcoming beauty salon interior" fill unoptimized sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
          <p className="absolute bottom-6 left-6 right-6 font-serif text-2xl text-white md:text-3xl">A little breathing room in the middle of your day.</p>
        </div>
        <div>
          <p className="eyebrow text-[var(--gold-light)]">More than a service</p>
          <h2 className="mt-5 font-serif text-4xl leading-tight md:text-6xl">Make time for<br /><span className="italic text-[var(--gold-light)]">yourself.</span></h2>
          <p className="mt-6 max-w-xl text-base leading-7 text-white/65">At {salon.name}, your visit can be as simple as a trim or as indulgent as an afternoon at the spa. Tell us what you’re looking for and we’ll help you plan the right appointment.</p>
          <div className="mt-9 space-y-6">
            {moments.map((moment) => <div key={moment.number} className="flex gap-5 border-t border-white/15 pt-5"><span className="font-serif text-sm text-[var(--gold-light)]">{moment.number}</span><div><h3 className="font-medium text-white">{moment.title}</h3><p className="mt-2 text-sm leading-6 text-white/55">{moment.copy}</p></div></div>)}
          </div>
        </div>
      </div>
    </section>
  )
}
