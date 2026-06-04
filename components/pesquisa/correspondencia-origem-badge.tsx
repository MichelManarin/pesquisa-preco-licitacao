import { labelOrigemCorrespondencia } from "@/lib/pesquisa-itens-utils"
import type { OrigemCorrespondencia } from "@/lib/pesquisa-itens-types"
import { cn } from "@/lib/utils"

export function CorrespondenciaOrigemBadge({
  origem,
  className,
}: {
  origem: OrigemCorrespondencia | null
  className?: string
}) {
  const label = labelOrigemCorrespondencia(origem)

  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center rounded-full px-2 py-0.5 text-[10px] font-medium",
        origem === "ia" && "bg-primary/10 text-primary",
        origem === "manual" && "bg-muted text-foreground",
        !origem && "bg-muted/60 text-muted-foreground",
        className
      )}
    >
      {label}
    </span>
  )
}
