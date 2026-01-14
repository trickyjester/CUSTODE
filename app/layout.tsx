import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Aurora CustDev - AI-Powered Customer Development",
  description: "Validate your hypotheses faster with adaptive AI interviews",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}
