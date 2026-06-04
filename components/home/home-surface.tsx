import { cn } from "@/lib/utils"

/** Painel da home: borda definida, sem sombra */
export const homeSurface =
  "rounded-lg border border-border bg-card shadow-none ring-0"

export function HomeSurface({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div className={cn(homeSurface, className)} {...props}>
      {children}
    </div>
  )
}
