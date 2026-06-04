import Link from "next/link"
import { HomeSectionHeading } from "@/components/home-section-heading"
import {
  ATIVIDADE_RECENTE_MOCK,
  tempoRelativo,
} from "@/lib/atividade-recente-mock"

export function AtividadeRecente() {
  return (
    <section aria-label="Atividade recente">
      <div className="px-4 pt-4 pb-2">
        <HomeSectionHeading>Atividade recente</HomeSectionHeading>
      </div>
      <div className="divide-y divide-border/40 border-t border-border/40">
        {ATIVIDADE_RECENTE_MOCK.map((item) => (
          <Link
            key={item.id}
            href={`/pesquisas/${item.pesquisaId}`}
            className="flex items-start justify-between gap-3 px-4 py-2 transition-colors hover:bg-muted/30"
          >
            <div className="min-w-0">
              <p className="truncate text-[12px] leading-snug text-foreground">
                {item.descricao}
              </p>
              <p className="truncate text-[10px] text-muted-foreground">
                {item.pesquisaNome}
              </p>
            </div>
            <span className="shrink-0 text-[10px] tabular-nums text-muted-foreground">
              {tempoRelativo(item.quando)}
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}
