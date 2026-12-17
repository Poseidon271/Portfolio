import type { Metadata } from "next"
import type { ReactNode } from "react"
import "./globals.css"

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: "Aditya",
  description: "Software Engineer building innovative web applications, marketplaces, and intelligent solutions.",
  icons: {
    icon: "/assets/framerusercontent.com/images/eVTjd4i7OQQ9C0ht13t6fN1Euo.png",
  },
  openGraph: {
    type: "website",
    title: "Aditya",
    description: "Software Engineer building innovative web applications, marketplaces, and intelligent solutions.",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aditya",
    description: "Software Engineer building innovative web applications, marketplaces, and intelligent solutions.",
    images: ["/og-image.png"],
  },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
