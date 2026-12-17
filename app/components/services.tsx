import { salon } from "@/config/salon"

const categories = [
  { key: "hair", label: "Hair & styling", note: "Your look, beautifully considered.", number: "01" },
  { key: "skin", label: "Skin rituals", note: "A fresh glow, from the inside out.", number: "02" },
  { key: "spa", label: "Spa & massage", note: "Slow down. Let the day go.", number: "03" },
  { key: "bridal", label: "Bridal beauty", note: "For a day you’ll remember forever.", number: "04" },
] as const

export function Services() {
  return (
    <section id="services" className="section-pad bg-[#e9dfcb] text-[#211b12]">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-14 flex flex-col justify-between gap-5 md:mb-16 md:flex-row md:items-end">
          <div><p className="eyebrow inline-flex rounded-full bg-[#c9a752]/20 px-4 py-2 text-[#765817]">A little something for you</p><h2 className="mt-5 max-w-xl font-serif text-4xl font-medium leading-tight md:text-6xl">Care that feels<br /><span className="italic text-[#8a6824]">like you.</span></h2></div>
          <p className="max-w-sm text-base leading-7 text-[#514839]">From a fresh cut to a full day of unwinding, find your reason to treat yourself.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {categories.map(({ key, label, note, number }) => (
            <article key={key} className="service-card rounded-2xl border border-[#c8b78f] border-l-4 border-l-[#c9a752] bg-[#fffdf8] p-6 shadow-[0_10px_30px_rgba(74,54,18,0.08)] md:p-8">
              <div className="flex items-start justify-between"><span className="font-serif text-sm font-semibold text-[#8a6824]">{number}</span><span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f2e7cc] text-lg text-[#806024]">↗</span></div>
              <h3 className="mt-7 font-serif text-2xl font-medium md:text-3xl">{label}</h3><p className="mt-2 text-sm text-[#625744]">{note}</p>
              <ul className="mt-6 divide-y divide-[#e5dccb]">
                {salon.services[key].map((service) => <li key={service.id} className="flex justify-between gap-4 py-3 text-sm font-medium"><span>{service.name}</span><span className="whitespace-nowrap font-semibold text-[#765817]">{service.price}</span></li>)}
              </ul>
            </article>
          ))}
        </div>
        <p className="mt-5 text-xs text-[#625744]">Prices shown as a guide. Please contact us to confirm availability and current rates.</p>
      </div>
    </section>
  )
}
