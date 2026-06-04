import Link from "next/link"

export function RoadmapCallout() {
  return (
    <p className="text-[11px] leading-relaxed text-muted-foreground/70">
      <Link
        href="/roadmap"
        className="text-muted-foreground underline-offset-2 transition-colors hover:text-foreground hover:underline"
      >
        Acesse o roadmap
      </Link>{" "}
      e sugira novas funcionalidades.
    </p>
  )
}
