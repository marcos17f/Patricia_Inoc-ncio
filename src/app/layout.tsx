import type { Metadata } from "next"
import { Outfit } from "next/font/google"
import "./globals.css"

const font = Outfit({ subsets: ["latin"], weight: ["300", "400", "500"] })

export const metadata: Metadata = {
  title: "Patricia Inocêncio · Corretora de Imóveis de Alto Padrão em São Paulo",
  description: "Imóveis de alto padrão e W Residences. Fale com a Patricia pelo WhatsApp.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className={font.className}>{children}</body>
    </html>
  )
}
