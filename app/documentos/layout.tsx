import { PageHeader } from "@/components/page-header"

export default function DocumentosLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <PageHeader />
      <div className="flex flex-1 flex-col">{children}</div>
    </>
  )
}
