export type AtividadeRecente = {
  id: string
  pesquisaId: string
  pesquisaNome: string
  descricao: string
  quando: string
}

/** Substituir por API / eventos reais */
export const ATIVIDADE_RECENTE_MOCK: AtividadeRecente[] = [
  {
    id: "1",
    pesquisaId: "1",
    pesquisaNome: "Cotação jun/2026",
    descricao: "Excel importado — 180 itens",
    quando: "2026-06-01T14:30:00",
  },
  {
    id: "2",
    pesquisaId: "2",
    pesquisaNome: "Materiais obra A",
    descricao: "12 sugestões novas",
    quando: "2026-06-01T11:00:00",
  },
  {
    id: "3",
    pesquisaId: "3",
    pesquisaNome: "Reforma bloco B",
    descricao: "24 itens ainda sem sugestão",
    quando: "2026-05-30T16:45:00",
  },
  {
    id: "4",
    pesquisaId: "2",
    pesquisaNome: "Materiais obra A",
    descricao: "Pesquisa criada manualmente",
    quando: "2026-05-29T09:15:00",
  },
]

export function tempoRelativo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime()
  const horas = Math.floor(diff / (1000 * 60 * 60))
  if (horas < 1) return "agora há pouco"
  if (horas < 24) return `há ${horas}h`
  const dias = Math.floor(horas / 24)
  return `há ${dias}d`
}
