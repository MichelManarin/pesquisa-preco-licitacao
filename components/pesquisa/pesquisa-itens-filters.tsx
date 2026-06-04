"use client"

import type { FiltroStatusCorrespondencia } from "@/lib/pesquisa-itens-types"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

const selectClass =
  "h-8 rounded-lg border border-input bg-transparent px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"

type PesquisaItensFiltersProps = {
  busca: string
  onBuscaChange: (value: string) => void
  unidade: string
  onUnidadeChange: (value: string) => void
  unidades: string[]
  status: FiltroStatusCorrespondencia
  onStatusChange: (value: FiltroStatusCorrespondencia) => void
  totalFiltrados: number
  total: number
  pendentes: number
}

export function PesquisaItensFilters({
  busca,
  onBuscaChange,
  unidade,
  onUnidadeChange,
  unidades,
  status,
  onStatusChange,
  totalFiltrados,
  total,
  pendentes,
}: PesquisaItensFiltersProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
      <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-center">
        <Input
          placeholder="Filtrar por descrição…"
          value={busca}
          onChange={(e) => onBuscaChange(e.target.value)}
          className="h-8 sm:max-w-xs"
        />
        <select
          value={unidade}
          onChange={(e) => onUnidadeChange(e.target.value)}
          className={cn(selectClass, "sm:w-24")}
        >
          <option value="todas">Unidade</option>
          {unidades.map((u) => (
            <option key={u} value={u}>
              {u}
            </option>
          ))}
        </select>
        <select
          value={status}
          onChange={(e) =>
            onStatusChange(e.target.value as FiltroStatusCorrespondencia)
          }
          className={cn(selectClass, "sm:w-44")}
        >
          <option value="todos">Todos os status</option>
          <option value="pendente">Sem correspondência</option>
          <option value="ia">Sugestão por IA</option>
          <option value="manual">Escolhida por você</option>
        </select>
      </div>
      <p className="text-[11px] text-muted-foreground tabular-nums">
        {totalFiltrados} de {total} itens · {pendentes} pendentes
      </p>
    </div>
  )
}
