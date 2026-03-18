import type { Metadata } from "next"
import { Inter, Sora } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-body" })
const sora = Sora({ subsets: ["latin"], variable: "--font-heading" })

export const metadata: Metadata = {
  title: "CREVO - Where Creators and Opportunity Meet",
  description: "A three-sided AI-powered influencer marketplace and social media management platform for India's creator economy.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <body className="font-body antialiased bg-[#F7F8FC] text-[#0D0D0D]">
        {children}
      </body>
    </html>
  )
}
