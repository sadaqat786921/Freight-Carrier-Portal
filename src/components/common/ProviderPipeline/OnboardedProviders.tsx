import { ProviderPipelineData4 } from "@/mock/ProviderPipeline"
import { Search as LucideSearch } from "lucide-react"
import Button from "@/components/ui/Button"
import InputControl from "@/components/ui/InputControl"
import NativeSelect from "@/components/ui/NativeSelect"
import Table from "@/components/ui/Table"
import Text from "@/components/ui/Text"
import { useState } from "react"

import type { Provider } from "@/types/ProviderPipeline"
export default function OnboardedProviders({
  providers,
  onBack,
  onOpen,
}: {
  providers: Provider[]
  onBack: () => void
  onOpen: (provider: Provider) => void
}) {
  const [query, setQuery] = useState("")
  const [area, setArea] = useState("All service areas")
  const [vehicle, setVehicle] = useState("All vehicle types")
  const visible = providers.filter((provider) => {
    const matchesQuery = `${provider.company} ${provider.contact}`
      .toLowerCase()
      .includes(query.toLowerCase())
    const matchesArea =
      area === "All service areas" || provider.area.includes(area)
    const matchesVehicle =
      vehicle === "All vehicle types" || provider.vehicles.includes(vehicle)
    return matchesQuery && matchesArea && matchesVehicle
  })
  return (
    <div className="flex h-full flex-col overflow-hidden bg-canvas">
      <div className="border-b border-border bg-white px-6 py-4">
        <Button
          onClick={onBack}
          className="text-sm font-semibold text-brand hover:text-brand-hover"
        >
          ← Back to Pipeline
        </Button>
        <div className="mt-3 flex items-end justify-between">
          <div>
            <Text as="h1" className="text-2xl font-bold text-heading">
              Onboarded Providers
            </Text>
            <Text className="mt-1 text-sm text-muted">
              Verified transportation partners ready for freight opportunities.
            </Text>
          </div>
          <span className="rounded-full bg-shade-d1fae5 px-3 py-1.5 text-xs font-bold text-shade-047857">
            {providers.length} Verified
          </span>
        </div>
      </div>
      <div className="flex-1 overflow-auto p-6">
        <div className="mx-auto max-w-7xl">
          <div className="mb-4 flex items-center gap-3 rounded-xl border border-border bg-white p-3">
            <div className="flex h-10 min-w-[260px] flex-1 items-center gap-2 rounded-lg bg-surface px-3">
              <LucideSearch
                width="16"
                height="16"
                aria-hidden="true"
                color="var(--color-shade-9ca3af)"
                strokeWidth={1.7}
              />
              <InputControl
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search company or contact..."
                className="w-full bg-transparent text-sm outline-none"
              />
            </div>
            <NativeSelect
              value={area}
              onChange={(event) => setArea(event.target.value)}
              className="h-10 rounded-lg border border-border bg-white px-3 text-sm font-medium text-body"
            >
              <option>All service areas</option>
              <option>Spain</option>
              <option>France</option>
              <option>Germany</option>
            </NativeSelect>
            <NativeSelect
              value={vehicle}
              onChange={(event) => setVehicle(event.target.value)}
              className="h-10 rounded-lg border border-border bg-white px-3 text-sm font-medium text-body"
            >
              <option>All vehicle types</option>
              <option>Van</option>
              <option>Light Commercial</option>
              <option>Refrigerated</option>
              <option>Flatbed</option>
            </NativeSelect>
            <Button
              onClick={() => {
                setQuery("")
                setArea("All service areas")
                setVehicle("All vehicle types")
              }}
              className="h-10 px-3 text-sm font-semibold text-muted hover:text-brand"
            >
              Clear filters
            </Button>
          </div>
          <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
            <Table className="w-full">
              <thead>
                <tr className="border-b border-border bg-shade-fafbff">
                  {ProviderPipelineData4.map((label) => (
                    <th
                      key={label}
                      className="px-5 py-3.5 text-left text-[11px] font-bold uppercase tracking-wide text-muted"
                    >
                      {label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visible.map((provider) => (
                  <tr
                    key={provider.id}
                    onClick={() => onOpen(provider)}
                    className="cursor-pointer border-b border-neutral-bg transition-colors last:border-0 hover:bg-shade-f8faff"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-light text-xs font-bold text-brand">
                          {provider.company.slice(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <Text className="text-sm font-bold text-heading">
                            {provider.company}
                          </Text>
                          <Text className="mt-0.5 text-xs text-shade-9ca3af">
                            {provider.location}
                          </Text>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-sm text-body">
                      {provider.area}
                    </td>
                    <td className="px-5 py-4 text-sm text-body">
                      {provider.vehicles}
                    </td>
                    <td className="px-5 py-4 text-sm text-body">
                      {provider.capacity}
                    </td>
                    <td className="px-5 py-4">
                      <Text className="text-sm font-semibold text-body">
                        {provider.contact}
                      </Text>
                      <Text className="mt-0.5 text-xs text-shade-9ca3af">
                        {provider.role}
                      </Text>
                    </td>
                    <td className="px-5 py-4 text-sm text-body">
                      {provider.last.replace("Onboarded ", "")}
                    </td>
                  </tr>
                ))}
                {visible.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-5 py-14 text-center text-sm text-shade-9ca3af"
                    >
                      No onboarded providers match these filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </Table>
          </div>
        </div>
      </div>
    </div>
  )
}
