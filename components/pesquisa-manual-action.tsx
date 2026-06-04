"use client"

import * as React from "react"
import { Edit02Icon } from "@hugeicons/core-free-icons"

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
import { Input } from "@/components/ui/input"

export function PesquisaManualAction() {
  const [open, setOpen] = React.useState(false)
  const [nome, setNome] = React.useState("")
  const [nomeError, setNomeError] = React.useState<string | null>(null)
  const [success, setSuccess] = React.useState(false)
  const [isSubmitting, setIsSubmitting] = React.useState(false)

  function resetForm() {
    setNome("")
    setNomeError(null)
    setSuccess(false)
    setIsSubmitting(false)
  }

  function handleOpenChange(next: boolean) {
    setOpen(next)
    if (!next) window.setTimeout(resetForm, 200)
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    const trimmed = nome.trim()
    if (!trimmed) {
      setNomeError("Informe o nome.")
      return
    }
    setNomeError(null)
    setIsSubmitting(true)
    await new Promise((resolve) => window.setTimeout(resolve, 700))
    setIsSubmitting(false)
    setSuccess(true)
    window.setTimeout(() => handleOpenChange(false), 1000)
  }

  return (
    <>
      <QuickActionCard
        icon={Edit02Icon}
        title="Pesquisa manual"
        description="Sem planilha"
        onAction={() => setOpen(true)}
      />

      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent className="sm:max-w-md" showCloseButton={!isSubmitting}>
          {success ? (
            <PesquisaDialogSuccess />
          ) : (
            <form onSubmit={handleSubmit}>
              <DialogHeader>
                <DialogTitle>Pesquisa manual</DialogTitle>
                <DialogDescription>
                  Você adicionará os itens depois.
                </DialogDescription>
              </DialogHeader>

              <FieldGroup className="py-4">
                <Field data-invalid={!!nomeError}>
                  <FieldLabel htmlFor="pesquisa-manual-nome">Nome</FieldLabel>
                  <Input
                    id="pesquisa-manual-nome"
                    placeholder="Cotação jun/2026"
                    value={nome}
                    onChange={(e) => {
                      setNome(e.target.value)
                      if (nomeError) setNomeError(null)
                    }}
                    disabled={isSubmitting}
                    aria-invalid={!!nomeError}
                    autoFocus
                  />
                  <FieldError>{nomeError}</FieldError>
                </Field>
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
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <span className="size-4 animate-spin rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground" />
                      Criando…
                    </span>
                  ) : (
                    "Criar"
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
