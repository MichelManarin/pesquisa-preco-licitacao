import { HomeSectionHeading } from "@/components/home-section-heading"
import { ConfiguracoesGeraisAction } from "@/components/configuracoes-gerais-action"
import { PesquisaEncerrarAction } from "@/components/pesquisa-encerrar-action"
import { PesquisaExcelAction } from "@/components/pesquisa-excel-action"
import { PesquisaManualAction } from "@/components/pesquisa-manual-action"
import { Separator } from "@/components/ui/separator"

export function HomeQuickActions() {
  return (
    <section aria-label="Ações rápidas" className="p-4">
      <div className="space-y-4">
        <div className="space-y-2.5">
          <HomeSectionHeading>Nova pesquisa</HomeSectionHeading>
          <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            <PesquisaExcelAction />
            <PesquisaManualAction />
          </div>
        </div>
        <Separator className="opacity-50" />
        <div className="space-y-2.5">
          <HomeSectionHeading>Gestão</HomeSectionHeading>
          <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            <PesquisaEncerrarAction />
            <ConfiguracoesGeraisAction />
          </div>
        </div>
      </div>
    </section>
  )
}
