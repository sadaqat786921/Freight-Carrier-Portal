import TextareaControl from "@/components/ui/TextareaControl"

export default function DesignTextarea({
  value,
  onChange,
  placeholder,
  rows = 3,
}: {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  rows?: number
}) {
  return (
    <div className="group relative w-full">
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none rounded-control border-control border-border group-focus-within:border-brand transition-colors"
      />
      <TextareaControl
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        rows={rows}
        className="w-full outline-none rounded-control resize-none bg-shade-f8f9ff text-sidebar px-control-inset py-2.5 font-body text-sm font-normal border-none leading-relaxed"
      />
    </div>
  )
}
