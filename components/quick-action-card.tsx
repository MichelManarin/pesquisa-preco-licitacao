"use client"

import type { IconSvgElement } from "@hugeicons/react"
import { HugeiconsIcon } from "@hugeicons/react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type QuickActionCardProps = {
  icon: IconSvgElement
  title: string
  description: string
  actionLabel?: string
  onAction: () => void
  className?: string
  variant?: "default" | "primary"
}

export function QuickActionCard({
  icon,
  title,
  description,
  actionLabel = "Criar",
  onAction,
  className,
  variant = "default",
}: QuickActionCardProps) {
  const isPrimary = variant === "primary"

  return (
    <div
      className={cn(
        "flex min-h-[3.25rem] min-w-0 flex-row items-center gap-2 rounded-md p-2.5 transition-colors",
        isPrimary
          ? "bg-primary/[0.06] hover:bg-primary/[0.1]"
          : "hover:bg-muted/50",
        className
      )}
    >
      <div
        className={cn(
          "flex size-7 shrink-0 items-center justify-center rounded-md",
          isPrimary ? "bg-primary/12 text-primary" : "bg-muted/80"
        )}
      >
        <HugeiconsIcon icon={icon} strokeWidth={2} className="size-3.5" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="line-clamp-1 text-[13px] font-medium leading-tight">
          {title}
        </p>
        <p className="line-clamp-1 text-[11px] leading-tight text-muted-foreground">
          {description}
        </p>
      </div>
      <Button
        size="sm"
        variant={isPrimary ? "default" : "outline"}
        className="h-7 shrink-0 px-2 text-xs"
        onClick={onAction}
      >
        {actionLabel}
      </Button>
    </div>
  )
}
