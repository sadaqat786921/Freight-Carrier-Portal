import { notify } from "@/components/ui/Toaster"
import useDataState from "@/hooks/useDataState"
import { ProviderMessagesData1 } from "@/mock/ProviderMessages"
import cn from "@/utils/cn"
import Button from "@/components/ui/Button"
import Text from "@/components/ui/Text"
import { useState } from "react"
import LeadTypeTabs, { type LeadType } from "@/components/common/LeadTypeTabs"
import Avatar from "@/components/common/ProviderMessages/Avatar"
import ClassBadge from "@/components/common/ProviderMessages/ClassBadge"
import type { ProviderMessagesData } from "@/types/ProviderMessagesData"
export default function ProviderMessagesView({
  onLeadTypeChange,
  data,
}: { onLeadTypeChange: (value: LeadType) => void } & {
  data: ProviderMessagesData
}) {
  const { messages, badgeTheme } = data

  const [selected, setSelected] = useDataState(messages[0])
  const [filter, setFilter] = useState<"all" | "unread" | "review">("all")
  const [reviewed, setReviewed] = useState<number[]>([])
  const visible = messages.filter((message) =>
    filter === "all" || filter === "unread"
      ? filter === "all" || message.unread
      : message.classification === "Unclear",
  )
  return (
    <div className="flex h-full flex-col overflow-hidden bg-canvas">
      <div className="shrink-0 border-b border-tabs-border bg-canvas px-5 py-3">
        <LeadTypeTabs value="provider" onChange={onLeadTypeChange} />
      </div>
      <div className="flex flex-1 overflow-hidden">
        <div className="flex w-[320px] shrink-0 flex-col overflow-hidden border-r border-shade-e9ebf0 bg-white">
          <div className="px-5 pb-4 pt-5">
            <div className="mb-4 flex items-center justify-between">
              <Text as="h2" className="text-base font-bold">
                Provider Inbox
              </Text>
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">
                2
              </span>
            </div>
            <div className="flex gap-1 rounded-lg bg-neutral-bg p-1">
              {ProviderMessagesData1.map(([id, label]) => (
                <Button
                  key={id}
                  onClick={() => setFilter(id)}
                  className={cn(
                    "flex-1 rounded-md py-1.5 text-xs font-semibold",
                    filter === id ? "bg-white!" : "bg-transparent!",
                    filter === id ? "text-heading!" : "text-shade-9ca3af!",
                  )}
                  style={{
                    boxShadow:
                      filter === id ? "0 1px 3px rgba(0,0,0,.08)" : "none",
                  }}
                >
                  {label}
                </Button>
              ))}
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {visible.map((message) => (
              <Button
                key={message.id}
                onClick={() => setSelected(message)}
                className={cn(
                  "relative w-full border-b border-neutral-bg px-4 py-4 text-left",
                  selected.id === message.id ? "bg-shade-f0f4ff!" : "bg-white!",
                )}
              >
                {selected.id === message.id && (
                  <span className="absolute bottom-3 left-0 top-3 w-0.5 rounded-r bg-brand" />
                )}
                <div className="flex items-start gap-3">
                  <Avatar name={message.sender} />
                  <div className="min-w-0 flex-1">
                    <div className="flex justify-between">
                      <Text
                        className="truncate text-sm"
                        style={{ fontWeight: message.unread ? 700 : 500 }}
                      >
                        {message.sender}
                      </Text>
                      <Text className="ml-2 shrink-0 text-xs text-shade-c4c9d4">
                        {message.time}
                      </Text>
                    </div>
                    <Text className="mt-0.5 truncate text-xs text-shade-9ca3af">
                      {message.company}
                    </Text>
                    <div className="mt-2">
                      <ClassBadge value={message.classification} />
                    </div>
                    <Text className="mt-2 line-clamp-2 text-xs leading-relaxed text-shade-9ca3af">
                      {message.preview}
                    </Text>
                  </div>
                </div>
              </Button>
            ))}
          </div>
        </div>
        <div className="flex flex-1 flex-col overflow-hidden">
          {selected.classification === "Unclear" &&
            !reviewed.includes(selected.id) && (
              <div className="flex items-center gap-3 border-b border-shade-fde68a bg-shade-fffbeb px-6 py-3 text-sm text-shade-92400e">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-warning-bg font-bold">
                  !
                </span>
                <Text className="flex-1">
                  <b>Manual review required</b> — classification confidence is{" "}
                  {selected.confidence}%.
                </Text>
                <Button
                  onClick={() =>
                    setReviewed((current) => [...current, selected.id])
                  }
                  className="rounded-lg bg-shade-d97706 px-3 py-1.5 text-xs font-bold text-white"
                >
                  Review Now
                </Button>
              </div>
            )}
          <div className="flex items-center border-b border-shade-e9ebf0 bg-white px-7 py-5">
            <Avatar name={selected.sender} size={42} />
            <div className="ml-3 min-w-0">
              <Text as="h2" className="truncate text-base font-bold">
                {selected.subject}
              </Text>
              <Text className="mt-1 text-sm text-muted">
                {selected.sender} <span className="text-shade-d1d5db">·</span>{" "}
                <span className="text-shade-9ca3af">{selected.company}</span>
              </Text>
            </div>
            <div className="ml-auto">
              <ClassBadge value={selected.classification} />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-7">
            <div className="mx-auto max-w-3xl space-y-5">
              <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-brand px-5 py-4 text-sm leading-6 text-white">
                Hi {selected.sender.split(" ")[0]}, we're expanding our trusted
                transport provider network for European freight. Would you be
                open to discussing your fleet and service coverage?
                <Text className="mt-2 text-xs text-white/60">
                  Albert Flores · Sep 10, 3:20 PM
                </Text>
              </div>
              <div className="max-w-[85%] rounded-2xl rounded-tl-sm border border-border bg-white px-5 py-4">
                <Text className="whitespace-pre-line text-sm leading-6 text-body">
                  {selected.body}
                </Text>
                <Text className="mt-3 text-xs text-shade-9ca3af">
                  {selected.sender} · {selected.time}
                </Text>
              </div>
              <div className="rounded-xl border border-shade-bfdbfe bg-shade-f5f8ff p-4">
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-brand text-xs font-bold text-white">
                    AI
                  </span>
                  <b className="text-sm">Classification reasoning</b>
                  <span className="ml-auto text-xs font-bold text-brand">
                    {selected.confidence}% confidence
                  </span>
                </div>
                <Text className="mt-3 text-sm leading-6 text-muted">
                  {selected.reasoning}
                </Text>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 border-t border-shade-e9ebf0 bg-white px-7 py-4">
            <Button
              onClick={() => {
                setReviewed((current) => [...current, selected.id])
                notify("Marked as reviewed")
              }}
              className="rounded-lg border border-border px-4 py-2 text-sm font-semibold text-body"
            >
              Mark Reviewed
            </Button>
            <Button onClick={() => notify(`${selected.sender} reassigned to Sofia Marin. She has been told.`)} className="rounded-lg border border-border px-4 py-2 text-sm font-semibold text-body">
              Reassign
            </Button>
            <Button onClick={() => { setReviewed((current) => [...current, selected.id]); notify(`Relationship established with ${selected.company}. Added to the provider Pipeline.`) }} className="ml-auto rounded-lg bg-brand px-4 py-2 text-sm font-bold text-white">
              Mark as Relationship Established
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
