"use client"

import * as React from "react"
import { CATALOGO_MOCK, getCatalogoItem } from "@/lib/catalogo-mock"
import type { ItemPesquisa } from "@/lib/pesquisa-itens-types"
import { CorrespondenciaOrigemBadge } from "@/components/pesquisa/correspondencia-origem-badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

const ITENS_POR_PAGINA_OPCOES = [10, 15, 20] as const

const selectClass =
  "h-8 rounded-lg border border-input bg-transparent px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"

type EscolherCorrespondenciaDialogProps = {
  item: ItemPesquisa | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onConfirm: (
    itemId: string,
    catalogoItemId: string,
    origem: "ia" | "manual"
  ) => void
}

function paginaDoItem(
  candidatos: { id: string }[],
  itemId: string,
  porPagina: number
) {
  const idx = candidatos.findIndex((c) => c.id === itemId)
  if (idx < 0) return 1
  return Math.floor(idx / porPagina) + 1
}

export function EscolherCorrespondenciaDialog({
  item,
  open,
  onOpenChange,
  onConfirm,
}: EscolherCorrespondenciaDialogProps) {
  const [busca, setBusca] = React.useState("")
  const [unidade, setUnidade] = React.useState("todas")
  const [selecionado, setSelecionado] = React.useState<string | null>(null)
  const [pagina, setPagina] = React.useState(1)
  const [porPagina, setPorPagina] =
    React.useState<(typeof ITENS_POR_PAGINA_OPCOES)[number]>(15)

  const unidades = React.useMemo(
    () => [...new Set(CATALOGO_MOCK.map((c) => c.unidade))].sort(),
    []
  )

  const candidatos = React.useMemo(() => {
    const termo = busca.trim().toLowerCase()
    return CATALOGO_MOCK.filter((c) => {
      if (unidade !== "todas" && c.unidade !== unidade) return false
      if (!termo) return true
      return (
        c.descricao.toLowerCase().includes(termo) ||
        (c.fabricante?.toLowerCase().includes(termo) ?? false)
      )
    })
  }, [busca, unidade])

  const totalPaginas = Math.max(1, Math.ceil(candidatos.length / porPagina))

  React.useEffect(() => {
    if (!open || !item) return
    setBusca("")
    setUnidade("todas")
    const inicial =
      item.correspondencia?.catalogoItemId ?? item.sugestaoIaCatalogoId ?? null
    setSelecionado(inicial)
    setPorPagina(15)
    setPagina(
      inicial ? paginaDoItem(CATALOGO_MOCK, inicial, 15) : 1
    )
  }, [open, item])

  React.useEffect(() => {
    if (pagina > totalPaginas) setPagina(totalPaginas)
  }, [pagina, totalPaginas])

  const inicio = (pagina - 1) * porPagina
  const candidatosPagina = candidatos.slice(inicio, inicio + porPagina)

  function handleManterIa() {
    if (!item?.sugestaoIaCatalogoId) return
    onConfirm(item.id, item.sugestaoIaCatalogoId, "ia")
    onOpenChange(false)
  }

  function handleConfirmar() {
    if (!item || !selecionado) return
    const origem: "ia" | "manual" =
      selecionado === item.sugestaoIaCatalogoId ? "ia" : "manual"
    onConfirm(item.id, selecionado, origem)
    onOpenChange(false)
  }

  const sugestaoIa = item?.sugestaoIaCatalogoId
    ? getCatalogoItem(item.sugestaoIaCatalogoId)
    : null

  const fimExibido = candidatos.length === 0 ? 0 : Math.min(inicio + porPagina, candidatos.length)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="flex h-[min(88vh,56rem)] w-[min(96vw,88rem)] !max-w-[min(96vw,88rem)] flex-col gap-0 overflow-hidden p-0 sm:!max-w-[min(96vw,88rem)]"
        showCloseButton
      >
        <DialogHeader className="shrink-0 border-b border-border/50 px-6 py-3">
          <DialogTitle>Escolher correspondência</DialogTitle>
          <DialogDescription>
            {item ? (
              <>
                {item.descricao} · {item.unidade}
              </>
            ) : null}
          </DialogDescription>
        </DialogHeader>

        <div className="shrink-0 space-y-2 border-b border-border/50 px-6 py-3">
          <div className="flex flex-col gap-2 sm:flex-row">
            <Input
              placeholder="Buscar no catálogo…"
              value={busca}
              onChange={(e) => {
                setBusca(e.target.value)
                setPagina(1)
              }}
              className="h-8 flex-1"
            />
            <select
              value={unidade}
              onChange={(e) => {
                setUnidade(e.target.value)
                setPagina(1)
              }}
              className={cn(selectClass, "sm:w-32")}
            >
              <option value="todas">Unidade</option>
              {unidades.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </div>
          {sugestaoIa ? (
            <div className="flex items-center justify-between gap-3 rounded-lg border border-primary/20 bg-primary/5 px-3 py-1.5 text-sm">
              <div className="flex min-w-0 items-baseline gap-2">
                <span className="shrink-0 text-[10px] text-muted-foreground">
                  Sugestão da IA
                </span>
                <span className="truncate text-xs font-medium">
                  {sugestaoIa.descricao}
                </span>
              </div>
              <Button
                type="button"
                size="sm"
                variant="outline"
                className="h-7 shrink-0 px-2.5 text-xs"
                onClick={handleManterIa}
              >
                Manter sugestão
              </Button>
            </div>
          ) : null}
        </div>

        <div className="flex min-h-0 flex-1 flex-col">
          <div className="min-h-0 flex-1 overflow-y-auto px-4 py-1">
            {candidatos.length === 0 ? (
              <p className="py-12 text-center text-sm text-muted-foreground">
                Nenhum item no catálogo com esses filtros.
              </p>
            ) : (
              <ul className="divide-y divide-border/40">
                {candidatosPagina.map((c) => {
                  const isIa = c.id === item?.sugestaoIaCatalogoId
                  const active = selecionado === c.id
                  return (
                    <li key={c.id}>
                      <button
                        type="button"
                        onClick={() => setSelecionado(c.id)}
                        className={cn(
                          "flex w-full items-center gap-2.5 rounded-md px-2 py-1 text-left transition-colors",
                          active
                            ? "bg-primary/5 ring-1 ring-inset ring-primary/30"
                            : "hover:bg-muted/50"
                        )}
                      >
                        <span
                          className={cn(
                            "flex size-3.5 shrink-0 items-center justify-center rounded-full border",
                            active
                              ? "border-primary bg-primary"
                              : "border-input"
                          )}
                        >
                          {active ? (
                            <span className="size-1 rounded-full bg-primary-foreground" />
                          ) : null}
                        </span>
                        <span className="min-w-0 flex-1 truncate text-xs font-medium">
                          {c.descricao}
                        </span>
                        {isIa ? (
                          <CorrespondenciaOrigemBadge origem="ia" />
                        ) : null}
                        <span className="hidden shrink-0 text-[11px] text-muted-foreground sm:inline">
                          {c.unidade}
                          {c.fabricante ? ` · ${c.fabricante}` : ""}
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>

        </div>

        <div className="flex shrink-0 flex-col gap-0 border-t border-border/50 bg-muted/30">
          {candidatos.length > 0 ? (
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-border/40 px-6 py-2">
              <p className="shrink-0 text-xs tabular-nums text-muted-foreground">
                <span className="font-medium text-foreground">
                  {inicio + 1}–{fimExibido}
                </span>{" "}
                de {candidatos.length.toLocaleString("pt-BR")}
              </p>
              <div className="flex flex-wrap items-center justify-end gap-3">
                <label className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  Por página
                  <select
                    value={porPagina}
                    onChange={(e) => {
                      const next = Number(
                        e.target.value
                      ) as (typeof ITENS_POR_PAGINA_OPCOES)[number]
                      setPorPagina(next)
                      if (selecionado) {
                        setPagina(paginaDoItem(candidatos, selecionado, next))
                      } else {
                        setPagina(1)
                      }
                    }}
                    className={cn(selectClass, "h-7 min-w-14 text-xs")}
                  >
                    {ITENS_POR_PAGINA_OPCOES.map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </label>
                <div className="flex items-center gap-1">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="h-7 px-2.5 text-xs"
                    disabled={pagina <= 1}
                    onClick={() => setPagina((p) => Math.max(1, p - 1))}
                  >
                    Anterior
                  </Button>
                  <span className="min-w-12 text-center text-xs tabular-nums text-muted-foreground">
                    {pagina}/{totalPaginas}
                  </span>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="h-7 px-2.5 text-xs"
                    disabled={pagina >= totalPaginas}
                    onClick={() =>
                      setPagina((p) => Math.min(totalPaginas, p + 1))
                    }
                  >
                    Próxima
                  </Button>
                </div>
              </div>
            </div>
          ) : null}

          <DialogFooter className="-mx-0 -mb-0 flex-row items-center justify-end gap-2 rounded-none border-0 bg-transparent px-6 py-3">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => onOpenChange(false)}
            >
              Cancelar
            </Button>
            <Button
              type="button"
              size="sm"
              disabled={!selecionado}
              onClick={handleConfirmar}
            >
              Confirmar correspondência
            </Button>
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  )
}
