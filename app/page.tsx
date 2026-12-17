import { Navbar } from "./components/navbar"
import { Hero } from "./components/hero"
import { Services } from "./components/services"
import { Deals } from "./components/deals"
import { Experience } from "./components/experience"
import { Gallery } from "./components/gallery"
import { WhyChooseUs } from "./components/why-choose-us"
import { FAQs } from "./components/faqs"
import { BookingForm } from "./components/booking-form"
import { HoursMap } from "./components/hours-map"
import { Footer } from "./components/footer"
import { FloatingWhatsApp } from "./components/floating-whatsapp"

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--bgDark)] text-[var(--textPrimary)]">
      <Navbar />
      <Hero />
      <Services />
      <Deals />
      <Experience />
      <Gallery />
      <WhyChooseUs />
      <FAQs />
      <BookingForm />
      <HoursMap />
      <Footer />
      <FloatingWhatsApp />
    </main>
  )
}
