import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { LanguageProvider } from "@/contexts/language-context"
import { FirebaseAnalytics } from "@/components/firebase-analytics"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Selva Viva Amazon Expeditions | Tours en Iquitos, Loreto - Perú",
  description: "40 años explorando el corazón del Amazonas. Expediciones seguras y auténticas en Iquitos, Loreto.",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/logo7.png",
      },
    ],
    apple: "/logo7.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`font-sans antialiased`}>
        <LanguageProvider>
          <Header />
          {children}
          <Footer />
        </LanguageProvider>
        <Analytics />
        <FirebaseAnalytics />
      </body>
    </html>
  )
}
