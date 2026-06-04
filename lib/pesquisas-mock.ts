export type PesquisaAtiva = {
  id: string
  nome: string
  itensTotal: number
  sugestoesEncontradas: number
  atualizadaEm: string
  origem: "excel" | "manual"
}

/** Substituir por API */
export const PESQUISAS_ATIVAS_MOCK: PesquisaAtiva[] = [
  {
    id: "1",
    nome: "Cotação jun/2026",
    itensTotal: 180,
    sugestoesEncontradas: 98,
    atualizadaEm: "2026-06-01T14:30:00",
    origem: "excel",
  },
  {
    id: "2",
    nome: "Materiais obra A",
    itensTotal: 210,
    sugestoesEncontradas: 156,
    atualizadaEm: "2026-05-30T09:15:00",
    origem: "manual",
  },
  {
    id: "3",
    nome: "Reforma bloco B",
    itensTotal: 110,
    sugestoesEncontradas: 86,
    atualizadaEm: "2026-05-28T16:45:00",
    origem: "excel",
  },
]

export function itensSemSugestao(p: PesquisaAtiva) {
  return p.itensTotal - p.sugestoesEncontradas
}

export function percentualPesquisa(p: PesquisaAtiva) {
  if (p.itensTotal <= 0) return 0
  return Math.round((p.sugestoesEncontradas / p.itensTotal) * 100)
}
