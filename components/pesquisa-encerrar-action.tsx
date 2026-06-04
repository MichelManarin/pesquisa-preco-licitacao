"use client"

import * as React from "react"
import { StopCircleIcon } from "@hugeicons/core-free-icons"

import { QuickActionCard } from "@/components/quick-action-card"
import { PesquisaDialogSuccess } from "@/components/pesquisa-dialog-success"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { cn } from "@/lib/utils"

/** Placeholder — substituir por pesquisas ativas da API */
const PESQUISAS_ATIVAS_MOCK = [
  { id: "1", nome: "Cotação jun/2026" },
  { id: "2", nome: "Materiais obra A" },
]

export function PesquisaEncerrarAction() {
  const [open, setOpen] = React.useState(false)
  const [pesquisaId, setPesquisaId] = React.useState("")
  const [error, setError] = React.useState<string | null>(null)
  const [success, setSuccess] = React.useState(false)
  const [isSubmitting, setIsSubmitting] = React.useState(false)

  const semPesquisas = PESQUISAS_ATIVAS_MOCK.length === 0

  function resetForm() {
    setPesquisaId("")
    setError(null)
    setSuccess(false)
    setIsSubmitting(false)
  }

  function handleOpenChange(next: boolean) {
    setOpen(next)
    if (!next) window.setTimeout(resetForm, 200)
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    if (!pesquisaId) {
      setError("Selecione uma pesquisa.")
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
    <>
      <QuickActionCard
        icon={StopCircleIcon}
        title="Encerrar pesquisa"
        description="Finalizar pesquisa ativa"
        actionLabel="Encerrar"
        onAction={() => setOpen(true)}
      />

      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent className="sm:max-w-md" showCloseButton={!isSubmitting}>
          {success ? (
            <PesquisaDialogSuccess message="Pesquisa encerrada" />
          ) : (
            <form onSubmit={handleSubmit}>
              <DialogHeader>
                <DialogTitle>Encerrar pesquisa</DialogTitle>
                <DialogDescription>
                  A pesquisa deixa de aceitar novas cotações.
                </DialogDescription>
              </DialogHeader>

              <FieldGroup className="py-4">
                {semPesquisas ? (
                  <p className="text-sm text-muted-foreground">
                    Nenhuma pesquisa ativa no momento.
                  </p>
                ) : (
                  <Field data-invalid={!!error}>
                    <FieldLabel htmlFor="pesquisa-encerrar">Pesquisa</FieldLabel>
                    <select
                      id="pesquisa-encerrar"
                      value={pesquisaId}
                      disabled={isSubmitting}
                      onChange={(e) => {
                        setPesquisaId(e.target.value)
                        if (error) setError(null)
                      }}
                      className={cn(
                        "h-8 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm outline-none",
                        "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
                        "disabled:cursor-not-allowed disabled:opacity-50",
                        error && "border-destructive"
                      )}
                    >
                      <option value="">Selecione…</option>
                      {PESQUISAS_ATIVAS_MOCK.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.nome}
                        </option>
                      ))}
                    </select>
                    <FieldError>{error}</FieldError>
                  </Field>
                )}
              </FieldGroup>

              <DialogFooter className="gap-2 sm:gap-0">
                <Button
                  type="button"
                  variant="outline"
                  disabled={isSubmitting}
                  onClick={() => handleOpenChange(false)}
                >
                  Cancelar
                </Button>
                <Button
                  type="submit"
                  variant="destructive"
                  disabled={isSubmitting || semPesquisas}
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <span className="size-4 animate-spin rounded-full border-2 border-destructive-foreground/30 border-t-destructive-foreground" />
                      Encerrando…
                    </span>
                  ) : (
                    "Encerrar"
                  )}
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
