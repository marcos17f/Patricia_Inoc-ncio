import type { TipoImovel } from "@/components/BuscaImovel/types"

export interface Imovel {
  id: string // vídeo em /media (ex.: "v/v12")
  titulo: string
  bairro: string
  cidade: "São Paulo"
  tipo: TipoImovel
  quartos?: number
  detalhe: string
  fala?: boolean // ela explica no vídeo: mostra o botão de som
}

// Vêm dos vídeos do W Residences já usados na home. Pretensão: todos à venda (Rental Program na legenda).
// shortcut: bairro, quartos, banheiros e mobiliado não existem nos dados (só "W Residences · São Paulo"); preencher quando ela passar a ficha de cada imóvel.
export const IMOVEIS: Imovel[] = [
  { id: "v/v12", titulo: "W Residences", bairro: "", cidade: "São Paulo", tipo: "empreendimento", detalhe: "Alto padrão · São Paulo", fala: true },
  { id: "v/v19", titulo: "W Residences", bairro: "", cidade: "São Paulo", tipo: "empreendimento", detalhe: "Alto padrão · São Paulo", fala: true },
  { id: "v/v18", titulo: "W Residences", bairro: "", cidade: "São Paulo", tipo: "empreendimento", detalhe: "Alto padrão · São Paulo", fala: true },
  { id: "v/v27", titulo: "W Residences", bairro: "", cidade: "São Paulo", tipo: "empreendimento", detalhe: "Ambientes · Alto padrão" },
  { id: "v/v28", titulo: "W Residences", bairro: "", cidade: "São Paulo", tipo: "empreendimento", detalhe: "Rental Program · Alto padrão" },
  { id: "v/v16", titulo: "W Residences", bairro: "", cidade: "São Paulo", tipo: "empreendimento", detalhe: "Dormitório · Alto padrão" },
]

// Sugestões do campo de busca: a cidade, o empreendimento e bairros nobres de São Paulo.
export const LOCALIDADES: string[] = [
  ...new Set([
    "São Paulo", "W Residences",
    "Alto de Pinheiros", "Brooklin", "Campo Belo", "Chácara Santo Antônio", "Cidade Jardim", "Higienópolis", "Itaim Bibi",
    "Jardim Europa", "Jardim Paulistano", "Jardins", "Moema", "Morumbi", "Pinheiros", "Vila Madalena", "Vila Nova Conceição", "Vila Olímpia",
  ]),
].sort((a, b) => a.localeCompare(b, "pt-BR"))

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()

export function filtrarImoveis(p: { pretensao?: string; tipo?: string; q?: string; quartos?: string }): Imovel[] {
  const q = norm(p.q ?? "")
  const min = Number(p.quartos) || 0
  return IMOVEIS.filter(
    (i) =>
      p.pretensao !== "alugar" &&
      (!p.tipo || i.tipo === p.tipo) &&
      (!min || i.quartos === undefined || i.quartos >= min) &&
      (!q || norm(`${i.titulo} ${i.bairro} ${i.cidade} ${i.detalhe} alto padrao`).includes(q)),
  )
}
