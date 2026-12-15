import FieldLabel from "@/components/ui/FieldLabel"
export default function Field({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-1.5 items-start w-full">
      <FieldLabel>{label}</FieldLabel>
      {children}
    </div>
  )
}
