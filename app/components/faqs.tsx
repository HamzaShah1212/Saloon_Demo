const questions = [
  { question: "How do I book an appointment?", answer: "Use the appointment form or message us on WhatsApp. Share your preferred service, date, and time, and the salon team can confirm availability with you." },
  { question: "Can I ask for help choosing a service?", answer: "Absolutely. Send us a message with what you have in mind, and we can help you decide which service to book." },
  { question: "Are the prices on this page final?", answer: "The listed prices are sample guide prices for this demo. Please contact the salon to confirm current rates and any package details." },
  { question: "Do you offer bridal services?", answer: "Bridal makeup, hair, and package options are listed in our services. Please get in touch to discuss your date and the details of your look." },
  { question: "Where are you located and when are you open?", answer: "We’re in Top City, Islamabad. Sunday to Thursday we’re open 9 AM–9 PM, and Friday to Saturday 10 AM–10 PM." },
]

export function FAQs() {
  return (
    <section className="section-pad bg-[#f4f0e9] text-[#26221c]">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 md:px-10 lg:grid-cols-[0.75fr_1.25fr]">
        <div><p className="eyebrow text-[#91753b]">Good to know</p><h2 className="mt-4 font-serif text-4xl md:text-6xl">A few quick<br /><span className="italic">answers.</span></h2><p className="mt-5 max-w-sm text-sm leading-6 text-[#746e63]">Need anything else? Send us a message and we’ll be happy to help.</p></div>
        <div className="divide-y divide-[#d9d0c1] border-y border-[#d9d0c1]">
          {questions.map(({ question, answer }) => <details key={question} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-medium marker:hidden"><span>{question}</span><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#e9dfcb] text-[#806024] transition-transform group-open:rotate-45">+</span></summary><p className="max-w-2xl pt-4 pr-10 text-sm leading-6 text-[#625d53]">{answer}</p></details>)}
        </div>
      </div>
    </section>
  )
}
