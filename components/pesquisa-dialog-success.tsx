"use client"

import { HugeiconsIcon } from "@hugeicons/react"
import { Tick02Icon } from "@hugeicons/core-free-icons"

export function PesquisaDialogSuccess({ message = "Pesquisa criada" }: { message?: string }) {
  return (
    <div
      className="flex flex-col items-center gap-2 py-6 animate-in fade-in-0 zoom-in-95 duration-300"
      role="status"
    >
      <div className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
        <HugeiconsIcon icon={Tick02Icon} strokeWidth={2} className="size-6" />
      </div>
      <p className="font-medium">{message}</p>
    </div>
  )
}
