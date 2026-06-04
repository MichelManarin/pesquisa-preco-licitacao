import {
  itensSemSugestao,
  percentualPesquisa,
  PESQUISAS_ATIVAS_MOCK,
  type PesquisaAtiva,
} from "@/lib/pesquisas-mock"

export type ItemAtencao = {
  id: string
  pesquisaId: string
  pesquisaNome: string
  mensagem: string
  prioridade: number
}

function diasDesde(iso: string) {
  return Math.floor(
    (Date.now() - new Date(iso).getTime()) / (1000 * 60 * 60 * 24)
  )
}

function itemPendentes(p: PesquisaAtiva): ItemAtencao | null {
  const pendentes = itensSemSugestao(p)
  if (pendentes <= 0) return null
  return {
    id: `${p.id}-pendentes`,
    pesquisaId: p.id,
    pesquisaNome: p.nome,
    mensagem: `${pendentes} itens sem sugestão`,
    prioridade: pendentes * 10,
  }
}

function itemProgressoBaixo(p: PesquisaAtiva): ItemAtencao | null {
  const pct = percentualPesquisa(p)
  const pendentes = itensSemSugestao(p)
  if (pct >= 60 || pendentes < 15) return null
  return {
    id: `${p.id}-progresso`,
    pesquisaId: p.id,
    pesquisaNome: p.nome,
    mensagem: `Cobertura em ${pct}% — priorizar revisão`,
    prioridade: pendentes * 5 + (60 - pct),
  }
}

function itemParada(p: PesquisaAtiva): ItemAtencao | null {
  const dias = diasDesde(p.atualizadaEm)
  if (dias < 3) return null
  return {
    id: `${p.id}-parada`,
    pesquisaId: p.id,
    pesquisaNome: p.nome,
    mensagem: `Sem atualização há ${dias} dias`,
    prioridade: dias * 3,
  }
}

/** Itens que exigem ação — substituir por regras da API */
export function getItensAtencao(limite = 5): ItemAtencao[] {
  const map = new Map<string, ItemAtencao>()

  for (const pesquisa of PESQUISAS_ATIVAS_MOCK) {
    for (const builder of [itemPendentes, itemProgressoBaixo, itemParada]) {
      const item = builder(pesquisa)
      if (!item) continue
      const atual = map.get(pesquisa.id)
      if (!atual || item.prioridade > atual.prioridade) {
        map.set(pesquisa.id, item)
      }
    }
  }

  return [...map.values()]
    .sort((a, b) => b.prioridade - a.prioridade)
    .slice(0, limite)
}

export function getPesquisaMaisRecente() {
  return [...PESQUISAS_ATIVAS_MOCK].sort(
    (a, b) =>
      new Date(b.atualizadaEm).getTime() - new Date(a.atualizadaEm).getTime()
  )[0]
}

export function pesquisasOrdenadasPorPendencia() {
  return [...PESQUISAS_ATIVAS_MOCK].sort(
    (a, b) => itensSemSugestao(b) - itensSemSugestao(a)
  )
}
