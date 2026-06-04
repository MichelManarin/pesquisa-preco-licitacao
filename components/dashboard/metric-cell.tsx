import { cn } from "@/lib/utils"

type MetricCellProps = {
  label: string
  value: React.ReactNode
  hint?: string
  tone?: "default" | "warning"
  className?: string
}

export function MetricCell({
  label,
  value,
  hint,
  tone = "default",
  className,
}: MetricCellProps) {
  return (
    <div
      className={cn(
        "min-w-0 bg-card p-3",
        tone === "warning" && "bg-amber-500/[0.05]",
        className
      )}
    >
      <p className="text-[11px] leading-none text-muted-foreground">{label}</p>
      <div
        className={cn(
          "mt-1.5 text-xl font-semibold leading-none tracking-tight tabular-nums",
          tone === "warning" && "text-amber-950 dark:text-amber-50"
        )}
      >
        {value}
      </div>
      {hint ? (
        <p className="mt-1 text-[11px] leading-snug text-muted-foreground">
          {hint}
        </p>
      ) : null}
    </div>
  )
}
