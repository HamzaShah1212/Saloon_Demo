import Image from "next/image"
import Link from "next/link"
import { salon } from "@/config/salon"

const heroImage = "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=2200&q=85"

export function Hero() {
  return (
    <section className="hero relative flex min-h-[760px] items-end overflow-hidden md:min-h-[820px]">
      <div className="absolute inset-0">
        <Image src={heroImage} alt="Warm, beautifully styled salon interior" fill unoptimized sizes="100vw" className="object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#100d0a]/90 via-[#100d0a]/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#100d0a] via-transparent to-black/20" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-6 pb-24 pt-40 md:px-10 md:pb-32">
        <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--gold-light)]">
          <span className="h-px w-10 bg-[var(--gold)]" /> Top City, Islamabad · By appointment
        </p>
        <h1 className="max-w-3xl font-serif text-5xl font-light leading-[1.08] tracking-tight text-white sm:text-6xl md:text-8xl">
          Your moment<br /><span className="italic text-[var(--gold-light)]">to feel radiant.</span>
        </h1>
        <p className="mt-7 max-w-lg text-base leading-7 text-white/75 md:text-lg">
          A little time for yourself goes a long way. Discover thoughtful beauty rituals and a calmer kind of luxury.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-4">
          <a href={`https://wa.me/${salon.whatsapp}?text=Hello%2C%20I%27d%20like%20to%20book%20an%20appointment`} target="_blank" rel="noreferrer" className="rounded-full bg-[var(--gold)] px-7 py-3.5 text-sm font-semibold text-[#17120a] transition hover:bg-[var(--gold-light)]">Reserve your visit <span aria-hidden="true">↗</span></a>
          <Link href="#services" className="rounded-full border border-white/35 px-7 py-3.5 text-sm font-medium text-white transition hover:border-white hover:bg-white/10">Explore services</Link>
        </div>
        <div className="mt-16 flex items-center gap-4 text-xs uppercase tracking-[0.2em] text-white/65">
          <span className="text-[var(--gold-light)]">✦</span> A beauty ritual, made personal
        </div>
      </div>
      <div className="absolute bottom-10 right-10 hidden text-right text-xs leading-6 text-white/65 md:block">Top City, Islamabad<br />Open daily · 9 AM – 10 PM</div>
    </section>
  )
}
