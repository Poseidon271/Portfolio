import type { ReactNode } from "react"
import "./globals.css"

export const metadata = { title: "sweet-fancy-884579.framer.app" }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
