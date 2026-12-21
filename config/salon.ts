export const salon = {
  name: "SAIRA'S SALON AND SPA",
  tagline: "Ladies Beauty Salon near Top City",
  phone: "0334 0103124",
  whatsapp: "923340103124",
  address: "Top City, Islamabad, Pakistan",
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Top+City+Islamabad+Pakistan",
  instagram: "https://instagram.com/sairassalon",
  facebook: "https://facebook.com/sairassalon",
  openingHours: "Sunday - Thursday: 9 AM - 9 PM\nFriday - Saturday: 10 AM - 10 PM",
  services: {
    hair: [
      { id: "h1", name: "Hair Cut", price: "PKR 800", description: "Classic men's or women's haircut" },
      { id: "h2", name: "Hair Coloring", price: "PKR 2,500", description: "Full color treatment" },
      { id: "h3", name: "Highlights", price: "PKR 3,200", description: "Partial or full highlights" },
      { id: "h4", name: "Hair Treatment", price: "PKR 1,800", description: "Deep conditioning treatment" },
    ],
    skin: [
      { id: "s1", name: "Facial", price: "PKR 1,500", description: "Classic facial treatment" },
      { id: "s2", name: "Glow Facial", price: "PKR 2,800", description: "Brightening facial with premium products" },
      { id: "s3", name: "Acne Treatment", price: "PKR 3,500", description: "Targeted acne facial" },
      { id: "s4", name: "Microdermabrasion", price: "PKR 4,200", description: "Exfoliation and renewal" },
    ],
    spa: [
      { id: "sp1", name: "Swedish Massage", price: "PKR 3,800", description: "Relaxing full-body massage" },
      { id: "sp2", name: "Aroma Massage", price: "PKR 4,500", description: "Essential oil massage therapy" },
      { id: "sp3", name: "Spa Package", price: "PKR 7,500", description: "Massage + facial + steam" },
      { id: "sp4", name: "Foot Spa", price: "PKR 2,200", description: "Foot massage and soak" },
    ],
    bridal: [
      { id: "b1", name: "Bridal Package", price: "PKR 15,000", description: "Full day bridal service" },
      { id: "b2", name: "Bridal Trial", price: "PKR 6,000", description: "Pre-wedding trial session" },
      { id: "b3", name: "Bridal Hair", price: "PKR 4,500", description: "Bridal hairstyling" },
      { id: "b4", name: "Bridal Makeup", price: "PKR 5,500", description: "Bridal makeup application" },
    ],
  },
  team: [
    { id: "t1", name: "Ayesha Khan", role: "Senior Stylist", instagram: "@ayeshakhan hair" },
    { id: "t2", name: "Sana Malik", role: "Esthetician", instagram: "@sana_malik skin" },
    { id: "t3", name: "Fatima Riaz", role: "Spa Therapist", instagram: "@fatima_spa therapy" },
  ],
  gallery: [
    { id: "g1", src: "/gallery-1.jpg", alt: "Salon interior" },
    { id: "g2", src: "/gallery-2.jpg", alt: "Spa treatment room" },
    { id: "g3", src: "/gallery-3.jpg", alt: "Hair styling station" },
    { id: "g4", src: "/gallery-4.jpg", alt: "Bridal makeup" },
  ],
  theme: {
    bgDark: "#0d0d0d",
    bgCard: "#1a1a1a",
    gold: "#c9a752",
    goldLight: "#d4b866",
    textPrimary: "#f5f5f5",
    textSecondary: "#a0a0a0",
    accent: "#ffd700",
  },
}

export type Service = {
  id: string
  name: string
  price: string
  description: string
}
export type TeamMember = {
  id: string
  name: string
  role: string
  instagram: string
}
export type GalleryImage = {
  id: string
  src: string
  alt: string
}

export const categories = ["hair", "skin", "spa", "bridal"] as const
