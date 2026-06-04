"use client"

import * as React from "react"
import { Settings01Icon } from "@hugeicons/core-free-icons"

import { QuickActionCard } from "@/components/quick-action-card"
import { RegioesConfigDialog } from "@/components/regioes-config-dialog"

export function ConfiguracoesGeraisAction() {
  const [open, setOpen] = React.useState(false)

  return (
    <>
      <QuickActionCard
        icon={Settings01Icon}
        title="Configurações gerais"
        description="Regiões e estados"
        actionLabel="Abrir"
        onAction={() => setOpen(true)}
      />
      <RegioesConfigDialog open={open} onOpenChange={setOpen} />
    </>
  )
}
