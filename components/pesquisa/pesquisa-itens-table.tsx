"use client"

import type { ItemPesquisa } from "@/lib/pesquisa-itens-types"
import { descricaoCorrespondencia } from "@/lib/pesquisa-itens-utils"
import { CorrespondenciaOrigemBadge } from "@/components/pesquisa/correspondencia-origem-badge"
import { homeSurface } from "@/components/home/home-surface"
import { Button } from "@/components/ui/button"

type PesquisaItensTableProps = {
  itens: ItemPesquisa[]
  onVerCaracteristicas: (item: ItemPesquisa) => void
  onEscolherCorrespondencia: (item: ItemPesquisa) => void
}

export function PesquisaItensTable({
  itens,
  onVerCaracteristicas,
  onEscolherCorrespondencia,
}: PesquisaItensTableProps) {
  if (itens.length === 0) {
    return (
      <div className={`${homeSurface} px-4 py-8 text-center text-sm text-muted-foreground`}>
        Nenhum item com os filtros atuais.
      </div>
    )
  }

  return (
    <div className={`${homeSurface} overflow-x-auto`}>
      <table className="w-full min-w-[720px] text-sm">
        <thead>
          <tr className="border-b border-border/50 text-left text-[11px] text-muted-foreground">
            <th className="px-3 py-2 font-medium">Descrição</th>
            <th className="px-3 py-2 font-medium">Un.</th>
            <th className="px-3 py-2 font-medium">Características</th>
            <th className="px-3 py-2 font-medium">Correspondência</th>
            <th className="px-3 py-2 font-medium">Status</th>
            <th className="px-3 py-2 font-medium" />
          </tr>
        </thead>
        <tbody className="divide-y divide-border/40">
          {itens.map((item) => {
            const corrDesc = descricaoCorrespondencia(item)
            const origem = item.correspondencia?.origem ?? null

            return (
              <tr key={item.id} className="hover:bg-muted/20">
                <td className="max-w-[12rem] px-3 py-2.5 font-medium">
                  {item.descricao}
                </td>
                <td className="px-3 py-2.5 tabular-nums text-muted-foreground">
                  {item.unidade}
                </td>
                <td className="px-3 py-2.5">
                  <button
                    type="button"
                    onClick={() => onVerCaracteristicas(item)}
                    className="max-w-[10rem] truncate text-left text-xs text-primary underline-offset-2 hover:underline"
                    title={item.caracteristicasResumo}
                  >
                    {item.caracteristicasResumo}
                  </button>
                </td>
                <td className="max-w-[14rem] px-3 py-2.5">
                  {corrDesc ? (
                    <button
                      type="button"
                      onClick={() => onEscolherCorrespondencia(item)}
                      className="truncate text-left text-xs hover:text-primary hover:underline"
                      title={corrDesc}
                    >
                      {corrDesc}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onEscolherCorrespondencia(item)}
                      className="text-xs text-muted-foreground underline-offset-2 hover:text-primary hover:underline"
                    >
                      Escolher correspondência
                    </button>
                  )}
                </td>
                <td className="px-3 py-2.5">
                  <CorrespondenciaOrigemBadge origem={origem} />
                </td>
                <td className="px-3 py-2.5 text-right">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    className="h-7 text-xs"
                    onClick={() => onEscolherCorrespondencia(item)}
                  >
                    Alterar
                  </Button>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
