export const salon = {
  name: "SAIRA'S SALON AND SPA",
  tagline: "Makeup | Hair | Nails | Lashes | Spa | Laser",
  phone: "0334 8933124",
  whatsapp: "923348933124",
  address: "Top City 1, Elite Shopping Center Office No. 109, 1st Floor, Islamabad, Pakistan",
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Top+City+1+Elite+Shopping+Center+Islamabad",
  instagram: "https://instagram.com/sairas_salonandspa",
  facebook: "https://facebook.com/sairassalonandspa",
  openingHours: "Sunday - Thursday: 9 AM - 9 PM\nFriday - Saturday: 10 AM - 10 PM",
  services: {
    makeup: [
      { id: "m1", name: "Signature Makeup", description: "Flawless glam for special events" },
      { id: "m2", name: "Party Makeup", description: "Soft glam and evening looks" },
      { id: "m3", name: "Bridal Makeup", description: "Complete bridal makeover package" },
    ],
    hair: [
      { id: "h1", name: "Hair Cut & Styling", description: "Precision cuts and blowouts" },
      { id: "h2", name: "Hair Coloring", description: "Full color, balayage, and tints" },
      { id: "h3", name: "Hair Treatment", description: "Keratin, protein, and deep conditioning" },
    ],
    nails: [
      { id: "n1", name: "Classic Manicure", description: "Nail shaping, cuticle care, and polish" },
      { id: "n2", name: "Classic Pedicure", description: "Relaxing foot soak and scrub" },
      { id: "n3", name: "Nail Extensions & Art", description: "Gel extensions and custom nail art" },
    ],
    lashes: [
      { id: "l1", name: "Lash Extensions", description: "Classic, hybrid, and volume extensions" },
      { id: "l2", name: "Lash Lift & Tint", description: "Natural curl and dark tint" },
    ],
    spa: [
      { id: "sp1", name: "Swedish Massage", description: "Relaxing full-body massage" },
      { id: "sp2", name: "Aroma Therapy", description: "Essential oil calming massage" },
      { id: "sp3", name: "Full Body Spa", description: "Scrub, massage, and steam" },
    ],
    laser: [
      { id: "lr1", name: "Laser Hair Removal", description: "Painless advanced laser sessions" },
      { id: "lr2", name: "Skin Rejuvenation Laser", description: "Advanced glow and texture treatment" },
    ],
  },
  team: [
    { id: "t1", name: "Saira Khan", role: "Lead Makeup Artist", instagram: "@saira_makeup" },
    { id: "t2", name: "Aliza Malik", role: "Senior Hair Stylist", instagram: "@aliza_hair" },
    { id: "t3", name: "Zainab Riaz", role: "Spa & Laser Therapist", instagram: "@zainab_spa" },
  ],
  gallery: [
    { id: "g1", src: "/gallery-1.jpg", alt: "Salon interior" },
    { id: "g2", src: "/gallery-2.jpg", alt: "Spa treatment room" },
    { id: "g3", src: "/gallery-3.jpg", alt: "Hair styling station" },
    { id: "g4", src: "/gallery-4.jpg", alt: "Makeup and bridal studio" },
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

export const categories = ["makeup", "hair", "nails", "lashes", "spa", "laser"] as const
