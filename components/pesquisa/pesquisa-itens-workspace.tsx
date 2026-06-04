"use client"

import * as React from "react"
import type { PesquisaAtiva } from "@/lib/pesquisas-mock"
import type {
  FiltroStatusCorrespondencia,
  ItemPesquisa,
} from "@/lib/pesquisa-itens-types"
import {
  contarPendentes,
  filtrarItens,
  unidadesDistintas,
} from "@/lib/pesquisa-itens-utils"
import { EscolherCorrespondenciaDialog } from "@/components/pesquisa/escolher-correspondencia-dialog"
import { ItemCaracteristicasSheet } from "@/components/pesquisa/item-caracteristicas-sheet"
import { PesquisaItensFilters } from "@/components/pesquisa/pesquisa-itens-filters"
import { PesquisaItensTable } from "@/components/pesquisa/pesquisa-itens-table"

type PesquisaItensWorkspaceProps = {
  pesquisa: PesquisaAtiva
  itensIniciais: ItemPesquisa[]
}

export function PesquisaItensWorkspace({
  itensIniciais,
}: PesquisaItensWorkspaceProps) {
  const [itens, setItens] = React.useState(itensIniciais)
  const [busca, setBusca] = React.useState("")
  const [unidade, setUnidade] = React.useState("todas")
  const [status, setStatus] =
    React.useState<FiltroStatusCorrespondencia>("todos")
  const [caracteristicasItem, setCaracteristicasItem] =
    React.useState<ItemPesquisa | null>(null)
  const [correspondenciaItem, setCorrespondenciaItem] =
    React.useState<ItemPesquisa | null>(null)

  const itensFiltrados = React.useMemo(
    () => filtrarItens(itens, { busca, unidade, status }),
    [itens, busca, unidade, status]
  )

  const unidades = React.useMemo(() => unidadesDistintas(itens), [itens])
  const pendentes = contarPendentes(itens)

  function handleConfirmCorrespondencia(
    itemId: string,
    catalogoItemId: string,
    origem: "ia" | "manual"
  ) {
    setItens((prev) =>
      prev.map((item) => {
        if (item.id !== itemId) return item
        const confianca =
          origem === "ia" && catalogoItemId === item.sugestaoIaCatalogoId
            ? 94
            : undefined
        return {
          ...item,
          correspondencia: {
            catalogoItemId,
            origem,
            confianca,
          },
        }
      })
    )
  }

  return (
    <>
      <PesquisaItensFilters
        busca={busca}
        onBuscaChange={setBusca}
        unidade={unidade}
        onUnidadeChange={setUnidade}
        unidades={unidades}
        status={status}
        onStatusChange={setStatus}
        totalFiltrados={itensFiltrados.length}
        total={itens.length}
        pendentes={pendentes}
      />

      <PesquisaItensTable
        itens={itensFiltrados}
        onVerCaracteristicas={setCaracteristicasItem}
        onEscolherCorrespondencia={setCorrespondenciaItem}
      />

      <ItemCaracteristicasSheet
        item={caracteristicasItem}
        open={!!caracteristicasItem}
        onOpenChange={(open) => !open && setCaracteristicasItem(null)}
      />

      <EscolherCorrespondenciaDialog
        item={correspondenciaItem}
        open={!!correspondenciaItem}
        onOpenChange={(open) => !open && setCorrespondenciaItem(null)}
        onConfirm={handleConfirmCorrespondencia}
      />
    </>
  )
}
