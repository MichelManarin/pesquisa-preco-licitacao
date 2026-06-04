"use client"

import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { File01Icon } from "@hugeicons/core-free-icons"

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
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

const ACCEPTED_EXTENSIONS = ".xlsx,.xls"

function isExcelFile(file: File) {
  return /\.(xlsx|xls)$/i.test(file.name)
}

export function PesquisaExcelAction() {
  const [open, setOpen] = React.useState(false)
  const [nome, setNome] = React.useState("")
  const [arquivo, setArquivo] = React.useState<File | null>(null)
  const [isDragging, setIsDragging] = React.useState(false)
  const [fileError, setFileError] = React.useState<string | null>(null)
  const [nomeError, setNomeError] = React.useState<string | null>(null)
  const [success, setSuccess] = React.useState(false)
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const inputRef = React.useRef<HTMLInputElement>(null)

  function resetForm() {
    setNome("")
    setArquivo(null)
    setFileError(null)
    setNomeError(null)
    setIsDragging(false)
    setSuccess(false)
    setIsSubmitting(false)
    if (inputRef.current) inputRef.current.value = ""
  }

  function handleOpenChange(next: boolean) {
    setOpen(next)
    if (!next) window.setTimeout(resetForm, 200)
  }

  function handleFile(file: File | null) {
    if (!file) {
      setArquivo(null)
      setFileError(null)
      return
    }
    if (!isExcelFile(file)) {
      setArquivo(null)
      setFileError("Use .xlsx ou .xls")
      return
    }
    setArquivo(file)
    setFileError(null)
  }

  function handleDrop(event: React.DragEvent) {
    event.preventDefault()
    setIsDragging(false)
    const file = event.dataTransfer.files[0]
    if (file) handleFile(file)
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    const trimmed = nome.trim()
    if (!trimmed) {
      setNomeError("Informe o nome.")
      return
    }
    if (!arquivo) {
      setFileError("Anexe a planilha.")
      return
    }
    setNomeError(null)
    setFileError(null)
    setIsSubmitting(true)
    await new Promise((resolve) => window.setTimeout(resolve, 700))
    setIsSubmitting(false)
    setSuccess(true)
    window.setTimeout(() => handleOpenChange(false), 1000)
  }

  return (
    <>
      <QuickActionCard
        variant="primary"
        icon={File01Icon}
        title="Importar do Excel"
        description="descrição · unidade"
        onAction={() => setOpen(true)}
      />

      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent className="sm:max-w-md" showCloseButton={!isSubmitting}>
          {success ? (
            <PesquisaDialogSuccess />
          ) : (
            <form onSubmit={handleSubmit}>
              <DialogHeader>
                <DialogTitle>Importar do Excel</DialogTitle>
                <DialogDescription>
                  Colunas descrição e unidade na planilha.
                </DialogDescription>
              </DialogHeader>

              <FieldGroup className="py-4">
                <Field data-invalid={!!nomeError}>
                  <FieldLabel htmlFor="pesquisa-excel-nome">Nome</FieldLabel>
                  <Input
                    id="pesquisa-excel-nome"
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

                <Field data-invalid={!!fileError}>
                  <FieldLabel>Planilha</FieldLabel>
                  <div
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault()
                        inputRef.current?.click()
                      }
                    }}
                    onClick={() => inputRef.current?.click()}
                    onDragOver={(e) => {
                      e.preventDefault()
                      setIsDragging(true)
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={handleDrop}
                    className={cn(
                      "flex cursor-pointer items-center gap-3 rounded-lg border border-dashed px-3 py-4 transition-all duration-200",
                      isDragging
                        ? "border-primary bg-primary/5 ring-2 ring-primary/20"
                        : "border-border bg-muted/30 hover:border-primary/40",
                      arquivo && "border-primary/50 bg-primary/5",
                      fileError && "border-destructive/50"
                    )}
                  >
                    <input
                      ref={inputRef}
                      type="file"
                      accept={ACCEPTED_EXTENSIONS}
                      className="sr-only"
                      disabled={isSubmitting}
                      onChange={(e) =>
                        handleFile(e.target.files?.[0] ?? null)
                      }
                    />
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-md bg-muted">
                      <HugeiconsIcon
                        icon={File01Icon}
                        strokeWidth={2}
                        className="size-4 text-muted-foreground"
                      />
                    </div>
                    {arquivo ? (
                      <div className="min-w-0 flex-1 animate-in fade-in-0 duration-200">
                        <p className="truncate text-sm font-medium">
                          {arquivo.name}
                        </p>
                        <button
                          type="button"
                          className="text-xs text-muted-foreground underline-offset-2 hover:underline"
                          onClick={(e) => {
                            e.stopPropagation()
                            handleFile(null)
                          }}
                        >
                          Remover
                        </button>
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground">
                        Arraste ou clique para anexar
                      </p>
                    )}
                  </div>
                  <FieldDescription className="text-xs">
                    .xlsx ou .xls
                  </FieldDescription>
                  <FieldError>{fileError}</FieldError>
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
                      Importando…
                    </span>
                  ) : (
                    "Importar"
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
