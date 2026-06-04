import Link from "next/link"
import { HomeSectionHeading } from "@/components/home-section-heading"
import { Button } from "@/components/ui/button"
import { getItensAtencao } from "@/lib/home-atencao"

export function PrecisaAtencao() {
  const itens = getItensAtencao()

  if (itens.length === 0) return null

  return (
    <section aria-label="Precisa de atenção">
      <div className="px-4 pt-4 pb-2">
        <HomeSectionHeading>Precisa de atenção</HomeSectionHeading>
      </div>
      <div className="divide-y divide-border/40 border-t border-border/40">
        {itens.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between gap-3 px-4 py-2.5 transition-colors hover:bg-muted/30"
          >
            <div className="min-w-0">
              <p className="truncate text-[13px] font-medium">
                {item.pesquisaNome}
              </p>
              <p className="truncate text-[11px] text-muted-foreground">
                {item.mensagem}
              </p>
            </div>
            <Button size="sm" className="h-7 shrink-0 px-3 text-xs" asChild>
              <Link href={`/pesquisas/${item.pesquisaId}`}>Revisar</Link>
            </Button>
          </div>
        ))}
      </div>
    </section>
  )
}
