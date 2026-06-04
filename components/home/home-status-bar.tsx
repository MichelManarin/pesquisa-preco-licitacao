import { ContinuarPesquisaButton } from "@/components/home/continuar-pesquisa-button"
import { HomeStatusMeta } from "@/components/home/home-status-meta"
import { homeSurface } from "@/components/home/home-surface"
import { getPesquisaMaisRecente } from "@/lib/home-atencao"
import { CURRENT_PLAN } from "@/lib/plan"
import {
  itensSemSugestao,
  percentualPesquisa,
} from "@/lib/pesquisas-mock"
import { cn } from "@/lib/utils"

function hintRetomar(pesquisa: NonNullable<ReturnType<typeof getPesquisaMaisRecente>>) {
  const pendentes = itensSemSugestao(pesquisa)
  const pct = percentualPesquisa(pesquisa)
  if (pendentes > 0) {
    return `${pendentes.toLocaleString("pt-BR")} itens pendentes · ${pct}% cobertura`
  }
  return `${pct}% cobertura · sem pendências`
}

export function HomeStatusBar() {
  const { pesquisasUsadasMes, maxPesquisasMes } = CURRENT_PLAN
  const ultimaPesquisa = getPesquisaMaisRecente()
  const planoQuaseNoLimite = pesquisasUsadasMes / maxPesquisasMes >= 0.8

  return (
    <div className={cn(homeSurface, "overflow-hidden")}>
      <div className="grid gap-4 p-4 sm:gap-5 lg:grid-cols-[1fr_min(18rem,38%)] lg:items-start lg:gap-8 lg:p-5">
        <div className="flex min-w-0 flex-col gap-3 sm:gap-4">
          <div>
            <h1 className="text-lg font-semibold tracking-tight">Início</h1>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Panorama das suas pesquisas de preço
            </p>
          </div>

          {ultimaPesquisa ? (
            <div className="lg:hidden">
              <p className="mb-1.5 text-[10px] font-medium tracking-wide text-muted-foreground uppercase">
                Retomar
              </p>
              <ContinuarPesquisaButton
                href={`/pesquisas/${ultimaPesquisa.id}`}
                nome={ultimaPesquisa.nome}
                hint={hintRetomar(ultimaPesquisa)}
              />
            </div>
          ) : null}

          <HomeStatusMeta planoQuaseNoLimite={planoQuaseNoLimite} />
        </div>

        {ultimaPesquisa ? (
          <div className="hidden min-w-0 flex-col lg:flex lg:border-l lg:border-border/70 lg:pl-8">
            <p className="mb-2 text-[10px] font-medium tracking-wide text-muted-foreground uppercase">
              Retomar
            </p>
            <ContinuarPesquisaButton
              href={`/pesquisas/${ultimaPesquisa.id}`}
              nome={ultimaPesquisa.nome}
              hint={hintRetomar(ultimaPesquisa)}
              className="w-full"
            />
          </div>
        ) : null}
      </div>

      {planoQuaseNoLimite ? (
        <p className="border-t border-border/40 bg-muted/20 px-4 py-2 text-[11px] text-amber-900/90 lg:px-5 dark:text-amber-100/90">
          Você está perto do limite de pesquisas do plano gratuito.
        </p>
      ) : null}
    </div>
  )
}
