const images = [
  { src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1000&q=85", alt: "Beauty and hair styling", title: "The finishing touch" },
  { src: "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=1000&q=85", alt: "Salon styling station", title: "A space to unwind" },
  { src: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=1000&q=85", alt: "Hair salon experience", title: "Made for you" },
]

export function Gallery() {
  return (
    <section id="about" className="section-pad bg-[#f4f0e9] text-[#26221c]">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-12 flex items-end justify-between"><div><p className="eyebrow text-[#91753b]">Inside the salon</p><h2 className="mt-4 font-serif text-4xl md:text-6xl">A softer kind<br className="md:hidden" /> of <span className="italic">everyday.</span></h2></div><span className="hidden text-sm text-[#746e63] md:block">Your little escape in Top City, Islamabad</span></div>
        <div className="grid gap-4 md:grid-cols-3">
          {images.map((image, index) => <figure key={image.src} className={`gallery-tile relative h-[360px] overflow-hidden rounded-2xl md:h-[430px] ${index === 1 ? "md:mt-12" : ""}`}><Image src={image.src} alt={image.alt} fill unoptimized sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" /><figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-6 pb-6 pt-16 font-serif text-xl text-white">{image.title}</figcaption></figure>)}
        </div>
      </div>
    </section>
  )
}
import Image from "next/image"

