import Link from "next/link"
import { notFound } from "next/navigation"

import { PesquisaItensWorkspace } from "@/components/pesquisa/pesquisa-itens-workspace"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { getItensPesquisaMock } from "@/lib/pesquisa-itens-mock"
import { percentualPesquisa, PESQUISAS_ATIVAS_MOCK } from "@/lib/pesquisas-mock"

export default async function PesquisaDetalhePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const pesquisa = PESQUISAS_ATIVAS_MOCK.find((p) => p.id === id)
  if (!pesquisa) notFound()

  const itens = getItensPesquisaMock(id)
  const pendentes = itens.filter((i) => !i.correspondencia).length
  const pct = percentualPesquisa({
    ...pesquisa,
    itensTotal: itens.length,
    sugestoesEncontradas: itens.filter((i) => i.correspondencia).length,
  })

  return (
    <>
      <PageHeader />
      <div className="flex flex-1 flex-col bg-muted/20">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 py-5 lg:px-6 lg:py-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-2">
              <Button variant="outline" size="sm" asChild>
                <Link href="/">← Voltar ao início</Link>
              </Button>
              <div>
                <h1 className="text-lg font-semibold tracking-tight">
                  {pesquisa.nome}
                </h1>
                <p className="mt-1 text-sm text-muted-foreground">
                  {itens.length} itens · {pendentes} pendentes · {pct}% com
                  correspondência
                  <span className="mx-1.5 text-border">·</span>
                  <span className="uppercase">{pesquisa.origem}</span>
                </p>
              </div>
            </div>
          </div>

          <PesquisaItensWorkspace pesquisa={pesquisa} itensIniciais={itens} />
        </div>
      </div>
    </>
  )
}
