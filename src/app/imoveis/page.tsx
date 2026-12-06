import type { Metadata } from "next"
import Link from "next/link"
import { Media } from "@/components/Media"
import BuscaImovel from "@/components/BuscaImovel/BuscaImovel"
import { filtrarImoveis } from "@/lib/imoveis"
import { waLink } from "@/lib/contact"

export const metadata: Metadata = { title: "Imóveis de alto padrão · Patricia Inocêncio" }

// Parâmetro repetido na URL (?q=a&q=b) chega como array: vale o primeiro.
type Params = Record<string, string | string[] | undefined>
const um = (v?: string | string[]) => (Array.isArray(v) ? v[0] : v)

export default async function Imoveis({ searchParams }: { searchParams: Promise<Params> }) {
  const raw = await searchParams
  const lista = filtrarImoveis({ pretensao: um(raw.pretensao), tipo: um(raw.tipo), q: um(raw.q), quartos: um(raw.quartos) })

  return (
    <main className="light" style={{ minHeight: "100svh" }}>
      <p><Link href="/">← Voltar ao início</Link></p>
      <h2 style={{ margin: "24px 0 32px" }}>Imóveis de alto padrão</h2>
      <BuscaImovel />
      <p style={{ margin: "32px 0 0" }}>
        {lista.length ? `${lista.length} imóve${lista.length > 1 ? "is" : "l"} encontrado${lista.length > 1 ? "s" : ""}` : "Nenhum imóvel encontrado com esses filtros."}
      </p>
      <div className="grid three">
        {lista.map((i) => (
          <a key={i.id} className="card" target="_blank" rel="noreferrer"
            href={waLink(`Olá, Patricia! Tenho interesse em: ${i.titulo}.`)}>
            <div className="ph"><Media id={i.id} sound={i.fala} /></div>
            <div className="meta"><b>{i.titulo}</b><span>{i.detalhe}</span></div>
          </a>
        ))}
      </div>
      {!lista.length && (
        <a className="btn-pill" style={{ marginTop: 24 }} target="_blank" rel="noreferrer"
          href={waLink("Olá, Patricia! Não encontrei o imóvel que procuro no site.")}>Falar com a Patricia<i aria-hidden>↗</i></a>
      )}
    </main>
  )
}
