"use client"

import * as React from "react"

import { RegioesConfigDialog } from "@/components/regioes-config-dialog"
import {
  formatarRegioesResumo,
  REGIOES_SELECIONADAS_MOCK,
} from "@/lib/regioes-config-mock"
import { CURRENT_PLAN } from "@/lib/plan"
import { cn } from "@/lib/utils"

const chipClass =
  "inline-flex max-w-full items-center gap-1 rounded-md border border-border/70 bg-muted/30 px-2 py-0.5 text-[11px] transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"

type HomeStatusMetaProps = {
  planoQuaseNoLimite: boolean
}

export function HomeStatusMeta({ planoQuaseNoLimite }: HomeStatusMetaProps) {
  const [regioesOpen, setRegioesOpen] = React.useState(false)
  const resumo = formatarRegioesResumo(REGIOES_SELECIONADAS_MOCK)
  const { name, pesquisasUsadasMes, maxPesquisasMes } = CURRENT_PLAN

  return (
    <>
      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          className={cn(
            chipClass,
            planoQuaseNoLimite &&
              "border-amber-500/40 bg-amber-500/10 hover:bg-amber-500/15"
          )}
          title={`Plano ${name} — ${pesquisasUsadasMes} de ${maxPesquisasMes} pesquisas neste mês`}
        >
          <span className="shrink-0 text-muted-foreground">Plano</span>
          <span className="font-medium tabular-nums text-foreground">
            {pesquisasUsadasMes}/{maxPesquisasMes}
          </span>
          <span className="hidden text-muted-foreground sm:inline">
            · {name}
          </span>
        </button>
        <button
          type="button"
          className={cn(chipClass, "max-w-[14rem]")}
          title={`Estados: ${REGIOES_SELECIONADAS_MOCK.join(", ")}`}
          onClick={() => setRegioesOpen(true)}
        >
          <span className="shrink-0 text-muted-foreground">Regiões</span>
          <span className="truncate font-medium text-foreground">{resumo}</span>
        </button>
      </div>
      <RegioesConfigDialog open={regioesOpen} onOpenChange={setRegioesOpen} />
    </>
  )
}
