import Link from "next/link"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight01Icon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

/** Listras só no overlay — o fundo continua o verde sólido do botão */
const STRIPE_PATTERN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'%3E%3Cg fill='none' stroke='%23ffffff' stroke-opacity='0.14' stroke-width='1'%3E%3Cpath d='M0 32L32 0M-8 24L24 -8M8 40L40 8'/%3E%3C/g%3E%3C/svg%3E")`

type ContinuarPesquisaButtonProps = {
  href: string
  nome: string
  hint?: string
  className?: string
}

export function ContinuarPesquisaButton({
  href,
  nome,
  hint,
  className,
}: ContinuarPesquisaButtonProps) {
  return (
    <Button
      className={cn(
        "relative h-auto w-full min-w-[12rem] overflow-hidden border-0 bg-primary py-3 text-primary-foreground shadow-none",
        "hover:bg-primary/90",
        className
      )}
      asChild
    >
      <Link
        href={href}
        title={nome}
        className="relative flex w-full items-center justify-between gap-3 text-left text-primary-foreground"
      >
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-100"
          style={{ backgroundImage: STRIPE_PATTERN }}
        />
        <span className="relative z-10 flex min-w-0 flex-1 flex-col items-start gap-0.5">
          <span className="text-[11px] font-normal leading-none opacity-90">
            Continuar pesquisa
          </span>
          <span className="line-clamp-2 text-base font-semibold leading-tight">
            {nome}
          </span>
          {hint ? (
            <span className="line-clamp-1 text-[10px] leading-snug opacity-85">
              {hint}
            </span>
          ) : null}
        </span>
        <HugeiconsIcon
          icon={ArrowRight01Icon}
          strokeWidth={2}
          className="relative z-10 size-5 shrink-0 opacity-90"
          aria-hidden
        />
      </Link>
    </Button>
  )
}
