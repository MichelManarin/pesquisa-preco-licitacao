"use client"

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import type { ItemPesquisa } from "@/lib/pesquisa-itens-types"

type ItemCaracteristicasSheetProps = {
  item: ItemPesquisa | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ItemCaracteristicasSheet({
  item,
  open,
  onOpenChange,
}: ItemCaracteristicasSheetProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full sm:max-w-md">
        <SheetHeader>
          <SheetTitle>Características do item</SheetTitle>
          <SheetDescription>
            Entendimento gerado pela IA a partir da descrição informada.
          </SheetDescription>
        </SheetHeader>
        {item ? (
          <div className="space-y-4 px-4 pb-4">
            <div>
              <p className="text-xs text-muted-foreground">Descrição na pesquisa</p>
              <p className="mt-1 text-sm font-medium">{item.descricao}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Unidade: {item.unidade}
              </p>
            </div>
            <div className="space-y-2 rounded-lg border border-border/50 p-3">
              <p className="text-xs font-medium text-muted-foreground">
                Atributos identificados
              </p>
              <dl className="space-y-2">
                {item.caracteristicas.map((c) => (
                  <div
                    key={c.label}
                    className="flex justify-between gap-4 text-sm"
                  >
                    <dt className="text-muted-foreground">{c.label}</dt>
                    <dd className="text-right font-medium">{c.valor}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        ) : null}
      </SheetContent>
    </Sheet>
  )
}
