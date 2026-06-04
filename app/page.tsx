import { ResumoDashboard } from "@/components/dashboard/resumo-dashboard"
import { AtividadeRecente } from "@/components/home/atividade-recente"
import { HomeQuickActions } from "@/components/home/home-quick-actions"
import { HomeStatusBar } from "@/components/home/home-status-bar"
import { HomeSurface } from "@/components/home/home-surface"
import { PesquisasAtivasList } from "@/components/home/pesquisas-ativas-list"
import { PrecisaAtencao } from "@/components/home/precisa-atencao"
import { RoadmapCallout } from "@/components/home/roadmap-callout"
import { PageHeader } from "@/components/page-header"

export default function Page() {
  return (
    <>
      <PageHeader />
      <div className="flex-1 bg-muted/40">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-5 lg:px-6 lg:py-6">
          <HomeStatusBar />
          <ResumoDashboard />

          <div className="grid items-start gap-6 lg:grid-cols-2">
            <HomeSurface className="divide-y divide-border/40 overflow-hidden">
              <HomeQuickActions />
              <AtividadeRecente />
            </HomeSurface>
            <HomeSurface className="divide-y divide-border/40 overflow-hidden">
              <PrecisaAtencao />
              <PesquisasAtivasList />
            </HomeSurface>
          </div>

          <RoadmapCallout />
        </div>
      </div>
    </>
  )
}
