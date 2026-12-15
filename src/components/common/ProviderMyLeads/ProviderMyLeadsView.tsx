import { useNavigate } from "react-router"
import { notify } from "@/components/ui/Toaster"
import {
  ProviderMyLeadsData7,
  ProviderMyLeadsData8,
  ProviderMyLeadsData9,
} from "@/mock/ProviderMyLeads"
import cn from "@/utils/cn"
import Button from "@/components/ui/Button"
import InputControl from "@/components/ui/InputControl"
import Table from "@/components/ui/Table"
import Text from "@/components/ui/Text"
import { useState } from "react"
import LeadTypeTabs, { type LeadType } from "@/components/common/LeadTypeTabs"
import type { DetailTab, Provider } from "@/types/ProviderMyLeads"
import Badge from "@/components/common/ProviderMyLeads/Badge"
import Overview from "@/components/common/ProviderMyLeads/Overview"
import Evidence from "@/components/common/ProviderMyLeads/Evidence"
import Contacts from "@/components/common/ProviderMyLeads/Contacts"
import Activity from "@/components/common/ProviderMyLeads/Activity"
import ReviewModal from "@/components/common/ProviderMyLeads/ReviewModal"
import CorrectModal from "@/components/common/ProviderMyLeads/CorrectModal"
import type { ProviderMyLeadsData } from "@/types/ProviderMyLeadsData"
export default function ProviderMyLeadsView({
  onLeadTypeChange,
  data,
}: { onLeadTypeChange: (value: LeadType) => void } & {
  data: ProviderMyLeadsData
}) {
  const { providers, facts } = data

  const [selected, setSelected] = useState<Provider | null>(null)
  const [tab, setTab] = useState<DetailTab>("overview")
  const navigate = useNavigate()
  const [query, setQuery] = useState("")
  const [chip, setChip] = useState("All Providers")
  const [review, setReview] = useState(false)
  const [correct, setCorrect] = useState(false)
  const visible = providers.filter(
    (provider) =>
      provider.company.toLowerCase().includes(query.toLowerCase()) &&
      (chip === "All Providers" || provider.verification === chip),
  )

  if (selected) {
    return (
      <div className="flex h-full flex-col overflow-hidden bg-canvas">
        <div className="flex items-center gap-4 border-b border-border bg-white px-6 py-3.5">
          <Button
            onClick={() => setSelected(null)}
            className="rounded-lg bg-neutral-bg px-3 py-2 text-sm font-semibold text-body"
          >
            ← My Leads
          </Button>
          <LeadTypeTabs value="provider" onChange={onLeadTypeChange} />
          <span className="text-shade-d1d5db">/</span>
          <Text className="font-semibold text-heading">{selected.company}</Text>
          <div className="ml-auto flex gap-2">
            {selected.verification === "Needs Review" && (
              <Button
                onClick={() => setReview(true)}
                className="rounded-lg bg-warning-bg px-4 py-2 text-sm font-bold text-shade-b45309"
              >
                Manual Review
              </Button>
            )}
            <Button onClick={() => { notify(`${selected.company} rejected. This is saved in the lead history.`); setSelected(null) }} className="rounded-lg bg-danger-bg px-4 py-2 text-sm font-bold text-danger">
              Reject
            </Button>
            <Button onClick={() => { notify(`${selected.company} approved and added to the provider Pipeline`); navigate("/provider/pipeline") }} className="rounded-lg bg-brand px-4 py-2 text-sm font-bold text-white">
              Approve & Add to Pipeline
            </Button>
          </div>
        </div>
        <div className="flex-1 overflow-auto p-6">
          <div className="mx-auto max-w-6xl space-y-5">
            {selected.verification === "Needs Review" && (
              <div className="flex items-center gap-3 rounded-xl border border-shade-fde68a bg-shade-fffbeb px-4 py-3 text-sm text-shade-92400e">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-warning-bg font-bold">
                  !
                </span>
                <Text className="flex-1">
                  <b>Manual review required.</b> Some fleet and service-area
                  evidence conflicts across sources.
                </Text>
                <Button
                  onClick={() => setReview(true)}
                  className="font-bold text-shade-b45309"
                >
                  Review evidence
                </Button>
              </div>
            )}
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex items-center gap-5">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand-light text-lg font-bold text-brand">
                  {selected.company.slice(0, 2).toUpperCase()}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <Text as="h2" className="text-xl font-bold">
                      {selected.company}
                    </Text>
                    <Badge tone="blue">Transportation Provider</Badge>
                  </div>
                  <Text className="mt-1 text-sm text-muted">
                    {selected.location} · {selected.area}
                  </Text>
                </div>
                <div className="rounded-xl border border-shade-bfdbfe bg-shade-eff6ff px-5 py-3 text-center">
                  <Text className="text-2xl font-extrabold text-brand">
                    {selected.score}
                  </Text>
                  <Text className="text-xs font-semibold text-muted">
                    Provider Fit Score
                  </Text>
                </div>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
              <div className="flex border-b border-neutral-bg">
                {ProviderMyLeadsData7.map((item) => (
                  <Button
                    key={item}
                    onClick={() => setTab(item)}
                    className={cn(
                      "px-6 py-4 text-sm font-semibold capitalize",
                      tab === item ? "text-brand!" : "text-shade-9ca3af!",
                    )}
                    style={{
                      borderBottom: `2px solid ${
                        tab === item ? "var(--color-brand)" : "transparent"
                      }`,
                    }}
                  >
                    {item}
                  </Button>
                ))}
              </div>
              <div className="p-6">
                {tab === "overview" && <Overview provider={selected} />}
                {tab === "evidence" && <Evidence onCorrect={() => setCorrect(true)} />}
                {tab === "contacts" && <Contacts provider={selected} />}
                {tab === "activity" && <Activity />}
              </div>
            </div>
          </div>
        </div>
        {review && (
          <ReviewModal
            provider={selected}
            onClose={() => setReview(false)}
            onCorrect={() => {
              setReview(false)
              setCorrect(true)
            }}
          />
        )}
        {correct && (
          <CorrectModal provider={selected} onClose={() => setCorrect(false)} />
        )}
      </div>
    )
  }

  return (
    <div className="flex h-full flex-col overflow-auto p-6">
      <LeadTypeTabs
        value="provider"
        onChange={onLeadTypeChange}
        className="mb-5"
      />
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-9 max-w-xs flex-1 items-center gap-2 rounded-lg bg-shade-e7e9f1 px-3">
          <span className="text-shade-9ca3af">⌕</span>
          <InputControl
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search providers..."
            className="w-full bg-transparent text-sm outline-none"
          />
        </div>
        {ProviderMyLeadsData8.map((filter) => (
          <Button
            key={filter}
            onClick={() => setChip(filter)}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-xs font-semibold",
              filter === chip ? "bg-brand-light!" : "bg-white!",
              filter === chip ? "text-brand!" : "text-muted!",
              filter === chip ? "border-brand!" : "border-border!",
            )}
          >
            {filter}
          </Button>
        ))}
        <Text className="ml-auto text-sm text-shade-9ca3af">
          {visible.length} providers
        </Text>
      </div>
      <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
        <Table className="w-full">
          <thead>
            <tr className="border-b border-neutral-bg">
              {ProviderMyLeadsData9.map((label) => (
                <th
                  key={label}
                  className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wide text-shade-9ca3af"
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
                onClick={() => setSelected(provider)}
                className="cursor-pointer border-b border-surface transition-colors hover:bg-shade-fafbff"
              >
                <td className="px-4 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-light text-xs font-bold text-brand">
                      {provider.company.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <Text className="text-sm font-semibold">
                        {provider.company}
                      </Text>
                      <Text className="mt-0.5 text-xs text-shade-9ca3af">
                        Transportation Provider · {provider.location}
                      </Text>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-4 text-sm text-body">
                  {provider.vehicles}
                </td>
                <td className="px-4 py-4 text-sm text-body">
                  {provider.capacity}
                </td>
                <td className="px-4 py-4 text-sm text-body">
                  {provider.service}
                </td>
                <td className="max-w-[150px] px-4 py-4 text-sm text-body">
                  {provider.area}
                </td>
                <td className="px-4 py-4">
                  <Badge tone="blue">{provider.score} / 100</Badge>
                </td>
                <td className="px-4 py-4">
                  <Badge
                    tone={
                      provider.verification === "Verified"
                        ? "green"
                        : provider.verification === "Needs Review"
                          ? "amber"
                          : "gray"
                    }
                  >
                    {provider.verification}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
    </div>
  )
}
