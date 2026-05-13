import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter"
})

export const metadata: Metadata = {
  title: "SVR TRANSPORT | Fast, Safe & Reliable Transport Solutions",
  description:
    "SVR TRANSPORT - India's trusted logistics partner providing reliable transport services across Tamil Nadu, Karnataka and all over India. Full load, part load, express delivery & more.",
  keywords: [
    "transport",
    "logistics",
    "trucking",
    "freight",
    "India",
    "Tamil Nadu",
    "Karnataka",
    "SVR Transport",
    "cargo",
    "delivery",
  ],
  authors: [{ name: "SVR TRANSPORT" }],
  openGraph: {
    title: "SVR TRANSPORT | Fast, Safe & Reliable Transport Solutions",
    description: "Connecting Businesses Across India with Trusted Logistics Services",
    type: "website",
    locale: "en_IN",
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a1628",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
