import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: "Rindemore - Construye Consistencia Diaria",
  description:
    "La plataforma de rendimiento para estudiantes y profesionales ambiciosos. Sesiones de enfoque, rachas diarias, XP y recompensas reales.",
}

export const viewport: Viewport = {
  themeColor: "#2d8659",
  maximumScale: 1,
  userScalable: false,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
