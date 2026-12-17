import type { Metadata } from "next"
import { Geist } from "next/font/google"
import "./globals.css"
import { salon } from "../config/salon"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: salon.name,
  description: salon.tagline,
  keywords: ["salon", "beauty", "hair", "spa", "bridal"],
  openGraph: {
    title: salon.name,
    description: salon.tagline,
    images: ["https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=85"],
  },
  twitter: {
    card: "summary_large_image",
    title: salon.name,
    description: salon.tagline,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="
          min-h-full 
          flex 
          flex-col 
          antialiased 
          bg-[var(--bgDark)] 
          text-[var(--textPrimary)]
          transition-colors
        "
      >
        {children}
      </body>
    </html>
  )
}
