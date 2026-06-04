import { MetricCell } from "@/components/dashboard/metric-cell"
import { ProgressRing } from "@/components/dashboard/progress-ring"
import { HomeSectionHeading } from "@/components/home-section-heading"
import { homeSurface } from "@/components/home/home-surface"
import {
  DASHBOARD_RESUMO,
  percentualSugestoes,
} from "@/lib/dashboard-resumo"
import { cn } from "@/lib/utils"

export function ResumoDashboard() {
  const { pesquisasAtivas, itensTotal, sugestoesEncontradas } = DASHBOARD_RESUMO
  const percentual = percentualSugestoes(sugestoesEncontradas, itensTotal)
  const itensPendentes = itensTotal - sugestoesEncontradas

  return (
    <section aria-label="Resumo" className="space-y-2.5">
      <HomeSectionHeading>Visão geral</HomeSectionHeading>

      <div
        className={cn(
          homeSurface,
          "grid grid-cols-2 gap-px overflow-hidden bg-border/60 p-px lg:grid-cols-4"
        )}
      >
        <div className="col-span-2 flex min-w-0 items-center gap-3 bg-card p-3 lg:col-span-1">
          <div className="relative size-12 shrink-0">
            <ProgressRing percent={percentual} size={48} strokeWidth={5} />
            <span className="absolute inset-0 flex items-center justify-center text-[11px] font-semibold tabular-nums">
              {percentual}%
            </span>
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[11px] leading-none text-muted-foreground">
              Cobertura
            </p>
            <p className="mt-1 text-xl font-semibold leading-none tabular-nums">
              {sugestoesEncontradas.toLocaleString("pt-BR")}
              <span className="text-base font-medium text-muted-foreground">
                /{itensTotal.toLocaleString("pt-BR")}
              </span>
            </p>
            <p className="mt-0.5 text-[11px] text-muted-foreground">
              itens com sugestão
            </p>
          </div>
        </div>

        <MetricCell
          label="Pesquisas ativas"
          value={pesquisasAtivas}
          hint="em andamento"
        />
        <MetricCell
          label="Itens pendentes"
          value={itensPendentes.toLocaleString("pt-BR")}
          hint="sem sugestão"
          tone="warning"
        />
        <MetricCell
          label="Sugestões"
          value={sugestoesEncontradas.toLocaleString("pt-BR")}
          hint={`${percentual}% do total`}
          className="col-span-2 lg:col-span-1"
        />
      </div>
    </section>
  )
}
