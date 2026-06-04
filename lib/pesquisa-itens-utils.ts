import { getCatalogoItem } from "@/lib/catalogo-mock"
import type {
  FiltroStatusCorrespondencia,
  ItemPesquisa,
} from "@/lib/pesquisa-itens-types"

export function labelOrigemCorrespondencia(
  origem: "ia" | "manual" | null
): string {
  if (origem === "ia") return "Sugestão por IA"
  if (origem === "manual") return "Escolhida por você"
  return "Sem correspondência"
}

export function statusItem(item: ItemPesquisa): FiltroStatusCorrespondencia {
  if (!item.correspondencia) return "pendente"
  return item.correspondencia.origem
}

export function prioridadeItem(item: ItemPesquisa) {
  if (!item.correspondencia) return 0
  if (item.correspondencia.origem === "manual") return 2
  return 1
}

export function filtrarItens(
  itens: ItemPesquisa[],
  opts: {
    busca: string
    unidade: string
    status: FiltroStatusCorrespondencia
  }
) {
  const termo = opts.busca.trim().toLowerCase()

  return itens
    .filter((item) => {
      if (opts.unidade !== "todas" && item.unidade !== opts.unidade) return false
      if (opts.status !== "todos" && statusItem(item) !== opts.status) return false
      if (!termo) return true
      const cat = item.correspondencia
        ? getCatalogoItem(item.correspondencia.catalogoItemId)?.descricao ?? ""
        : ""
      return (
        item.descricao.toLowerCase().includes(termo) ||
        item.caracteristicasResumo.toLowerCase().includes(termo) ||
        cat.toLowerCase().includes(termo)
      )
    })
    .sort((a, b) => {
      const pa = prioridadeItem(a)
      const pb = prioridadeItem(b)
      if (pa !== pb) return pa - pb
      return a.descricao.localeCompare(b.descricao, "pt-BR")
    })
}

export function unidadesDistintas(itens: ItemPesquisa[]) {
  return [...new Set(itens.map((i) => i.unidade))].sort()
}

export function contarPendentes(itens: ItemPesquisa[]) {
  return itens.filter((i) => !i.correspondencia).length
}

export function descricaoCorrespondencia(item: ItemPesquisa) {
  if (!item.correspondencia) return null
  return getCatalogoItem(item.correspondencia.catalogoItemId)?.descricao ?? "—"
}
