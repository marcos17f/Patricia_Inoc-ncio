import type { Metadata } from "next"
import { Cinzel, Cormorant_Garamond } from "next/font/google"
import "./globals.css"

const corpo = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--f-corpo" })
const titulo = Cinzel({ subsets: ["latin"], weight: ["400", "500"], variable: "--f-titulo" })

export const metadata: Metadata = {
  title: "Patricia Inocêncio · Corretora de Imóveis de Alto Padrão em São Paulo",
  description: "Imóveis de alto padrão e W Residences. Fale com a Patricia pelo WhatsApp.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className={`${corpo.variable} ${titulo.variable}`}>{children}</body>
    </html>
  )
}
