import Link from "next/link"
import { HomeSectionHeading } from "@/components/home-section-heading"
import { Button } from "@/components/ui/button"
import { getItensAtencao, pesquisasOrdenadasPorPendencia } from "@/lib/home-atencao"
import { itensSemSugestao, percentualPesquisa } from "@/lib/pesquisas-mock"
import { cn } from "@/lib/utils"

function formatarData(iso: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso))
}

export function PesquisasAtivasList() {
  const pesquisas = pesquisasOrdenadasPorPendencia()
  const temSecaoAcima = getItensAtencao().length > 0

  return (
    <section aria-label="Pesquisas ativas">
      <div
        className={cn(
          "flex items-baseline justify-between gap-2 px-4 pt-4 pb-2",
          temSecaoAcima && "border-t border-border/40"
        )}
      >
        <HomeSectionHeading>Pesquisas ativas</HomeSectionHeading>
        <span className="text-[11px] text-muted-foreground">
          ordenado por pendentes
        </span>
      </div>

      <div className="divide-y divide-border/40">
        {pesquisas.map((pesquisa) => {
          const pct = percentualPesquisa(pesquisa)
          const pendentes = itensSemSugestao(pesquisa)

          return (
            <div
              key={pesquisa.id}
              className="grid grid-cols-1 gap-2 px-4 py-2.5 transition-colors hover:bg-muted/30 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-3"
            >
              <div className="min-w-0 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex min-w-0 flex-wrap items-center gap-1.5">
                    <p className="truncate text-[13px] font-medium">
                      {pesquisa.nome}
                    </p>
                    <span className="inline-flex shrink-0 items-center rounded-full bg-primary/10 px-1.5 py-px text-[10px] font-medium text-primary">
                      Ativa
                    </span>
                    <span className="text-[10px] uppercase tracking-wide text-muted-foreground/80">
                      {pesquisa.origem === "excel" ? "Excel" : "Manual"}
                    </span>
                  </div>
                  <span className="hidden shrink-0 text-[10px] tabular-nums text-muted-foreground sm:inline">
                    {formatarData(pesquisa.atualizadaEm)}
                  </span>
                </div>
                <div className="min-w-0 flex-1 space-y-0.5">
                  <p className="text-[10px] tabular-nums text-muted-foreground">
                    {pesquisa.sugestoesEncontradas}/{pesquisa.itensTotal} ·{" "}
                    {pct}%
                    <span className="sm:hidden">
                      {" · "}
                      {formatarData(pesquisa.atualizadaEm)}
                    </span>
                  </p>
                  <div className="h-1 overflow-hidden rounded-full bg-muted/80">
                    <div
                      className={cn(
                        "h-full rounded-full",
                        pct >= 80
                          ? "bg-primary"
                          : pct >= 50
                            ? "bg-primary/60"
                            : "bg-primary/35"
                      )}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 sm:flex-col sm:items-end sm:justify-center">
                {pendentes > 0 ? (
                  <span className="text-[10px] tabular-nums text-muted-foreground">
                    <span className="font-medium text-foreground">{pendentes}</span>{" "}
                    pendentes
                  </span>
                ) : (
                  <span className="text-[10px] text-muted-foreground">
                    Completo
                  </span>
                )}
                <Button size="sm" className="h-7 shrink-0 px-3 text-xs" asChild>
                  <Link href={`/pesquisas/${pesquisa.id}`}>Revisar</Link>
                </Button>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
