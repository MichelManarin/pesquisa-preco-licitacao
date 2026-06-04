"use client"

import * as React from "react"

import { PesquisaDialogSuccess } from "@/components/pesquisa-dialog-success"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { FieldError } from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import { REGIOES_BRASIL, TODAS_UFS } from "@/lib/brasil-regioes"

function ufsDaRegiao(regiaoId: string) {
  return REGIOES_BRASIL.find((r) => r.id === regiaoId)!.estados.map((e) => e.uf)
}

type RegioesConfigDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function RegioesConfigDialog({
  open,
  onOpenChange,
}: RegioesConfigDialogProps) {
  const [selecionadas, setSelecionadas] = React.useState<Set<string>>(
    () => new Set(TODAS_UFS)
  )
  const [error, setError] = React.useState<string | null>(null)
  const [success, setSuccess] = React.useState(false)
  const [isSubmitting, setIsSubmitting] = React.useState(false)

  function resetForm() {
    setSelecionadas(new Set(TODAS_UFS))
    setError(null)
    setSuccess(false)
    setIsSubmitting(false)
  }

  function handleOpenChange(next: boolean) {
    onOpenChange(next)
    if (!next) window.setTimeout(resetForm, 200)
  }

  function toggleUf(uf: string, checked: boolean) {
    setSelecionadas((prev) => {
      const next = new Set(prev)
      if (checked) next.add(uf)
      else next.delete(uf)
      return next
    })
    if (error) setError(null)
  }

  function toggleRegiao(regiaoId: string, checked: boolean) {
    const ufs = ufsDaRegiao(regiaoId)
    setSelecionadas((prev) => {
      const next = new Set(prev)
      for (const uf of ufs) {
        if (checked) next.add(uf)
        else next.delete(uf)
      }
      return next
    })
    if (error) setError(null)
  }

  function regiaoChecked(regiaoId: string) {
    const ufs = ufsDaRegiao(regiaoId)
    return ufs.every((uf) => selecionadas.has(uf))
  }

  function regiaoIndeterminate(regiaoId: string) {
    const ufs = ufsDaRegiao(regiaoId)
    const count = ufs.filter((uf) => selecionadas.has(uf)).length
    return count > 0 && count < ufs.length
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    if (selecionadas.size === 0) {
      setError("Selecione ao menos um estado.")
      return
    }
    setError(null)
    setIsSubmitting(true)
    await new Promise((resolve) => window.setTimeout(resolve, 700))
    setIsSubmitting(false)
    setSuccess(true)
    window.setTimeout(() => handleOpenChange(false), 1000)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        className="flex max-h-[min(32rem,90vh)] flex-col sm:max-w-lg"
        showCloseButton={!isSubmitting}
      >
        {success ? (
          <PesquisaDialogSuccess message="Configurações salvas" />
        ) : (
          <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
            <DialogHeader>
              <DialogTitle>Configurações gerais</DialogTitle>
              <DialogDescription>
                Limite em quais estados a pesquisa de preço pode ocorrer.
              </DialogDescription>
            </DialogHeader>

            <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto py-4">
              <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                <span>
                  {selecionadas.size} de {TODAS_UFS.length} estados
                </span>
                <button
                  type="button"
                  className="underline-offset-2 hover:underline"
                  onClick={() => setSelecionadas(new Set(TODAS_UFS))}
                >
                  Selecionar todos
                </button>
              </div>

              {REGIOES_BRASIL.map((regiao) => (
                <div
                  key={regiao.id}
                  className="rounded-lg border border-border p-3"
                >
                  <div className="mb-2 flex items-center gap-2">
                    <Checkbox
                      id={`regiao-${regiao.id}`}
                      checked={
                        regiaoIndeterminate(regiao.id)
                          ? "indeterminate"
                          : regiaoChecked(regiao.id)
                      }
                      onCheckedChange={(checked) =>
                        toggleRegiao(regiao.id, checked === true)
                      }
                    />
                    <Label
                      htmlFor={`regiao-${regiao.id}`}
                      className="cursor-pointer font-medium"
                    >
                      {regiao.nome}
                    </Label>
                  </div>
                  <div className="grid grid-cols-2 gap-2 pl-6 sm:grid-cols-3">
                    {regiao.estados.map((estado) => (
                      <div key={estado.uf} className="flex items-center gap-2">
                        <Checkbox
                          id={`uf-${estado.uf}`}
                          checked={selecionadas.has(estado.uf)}
                          onCheckedChange={(checked) =>
                            toggleUf(estado.uf, checked === true)
                          }
                        />
                        <Label
                          htmlFor={`uf-${estado.uf}`}
                          title={estado.nome}
                          className="cursor-pointer text-xs leading-tight"
                        >
                          {estado.uf}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              ))}

              <FieldError>{error}</FieldError>
            </div>

            <DialogFooter className="gap-2 sm:gap-0">
              <Button
                type="button"
                variant="outline"
                disabled={isSubmitting}
                onClick={() => handleOpenChange(false)}
              >
                Cancelar
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <span className="size-4 animate-spin rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground" />
                    Salvando…
                  </span>
                ) : (
                  "Salvar"
                )}
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}
