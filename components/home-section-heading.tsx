import { cn } from "@/lib/utils"

export function HomeSectionHeading({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <h2
      className={cn(
        "text-[11px] font-semibold tracking-widest text-muted-foreground/90 uppercase",
        className
      )}
    >
      {children}
    </h2>
  )
}
