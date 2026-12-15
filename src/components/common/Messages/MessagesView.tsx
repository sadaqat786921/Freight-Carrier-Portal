import useDataState from "@/hooks/useDataState"
import { MessagesData2 } from "@/mock/Messages"
import cn from "@/utils/cn"
import {
  ArrowLeft as LucideArrowLeft,
  Check as LucideCheck,
  ArrowRight as LucideArrowRight,
} from "lucide-react"
import Button from "@/components/ui/Button"
import TextareaControl from "@/components/ui/TextareaControl"
import Text from "@/components/ui/Text"
import useLeadType from "@/hooks/useLeadType"
import { useState } from "react"
import { useNavigate } from "react-router"
import { notify } from "@/components/ui/Toaster"
import LeadTypeTabs from "@/components/common/LeadTypeTabs"
import ProviderMessages from "@/pages/provider/Messages"
import type { Message } from "@/types/Messages"
import ClassBadge from "@/components/common/Messages/ClassBadge"
import Avatar from "@/components/common/Messages/Avatar"
import type { MessagesData } from "@/types/MessagesData"
export default function MessagesView({ data }: {} & { data: MessagesData }) {
  const { messages, CLASS_CONFIG } = data

  const [leadType, setLeadType] = useLeadType()
  const [selected, setSelected] = useDataState<Message | null>(messages[0])
  const [msgs, setMsgs] = useDataState(messages)
  const [replyText, setReplyText] = useState("")
  const [filter, setFilter] = useState<"all" | "unread" | "review">("all")

  const navigate = useNavigate()
  const updateMsg = (id: number, patch: Partial<Message>) => {
    setMsgs((m) => m.map((x) => (x.id === id ? { ...x, ...patch } : x)))
    setSelected((s) => (s && s.id === id ? { ...s, ...patch } : s))
  }
  const sendReply = () => {
    if (!selected || !replyText.trim()) return
    const time = new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })
    updateMsg(selected.id, {
      thread: [...selected.thread, { from: "Albert Flores", text: replyText.trim(), time: `Today, ${time}`, outbound: true }],
    })
    setReplyText("")
    notify(`Reply sent to ${selected.sender}`)
  }

  const markRead = (id: number) =>
    setMsgs((m) => m.map((x) => (x.id === id ? { ...x, unread: false } : x)))

  const filtered = msgs.filter((m) => {
    if (filter === "unread") return m.unread
    if (filter === "review") return m.needsReview
    return true
  })

  const unreadCount = msgs.filter((m) => m.unread).length
  const reviewCount = msgs.filter((m) => m.needsReview).length

  if (leadType === "provider")
    return <ProviderMessages onLeadTypeChange={setLeadType} />

  return (
    <div className={cn("flex h-full flex-col overflow-hidden", "bg-canvas!")}>
      <div className={cn("shrink-0 px-5 py-3", "preserve-48")}>
        <LeadTypeTabs value="shipper" onChange={setLeadType} />
      </div>
      <div className="flex flex-1 overflow-hidden">
        {/* ── Inbox panel ────────────────────────────────────────────────── */}
        <div
          className={cn(
            "flex flex-col shrink-0 overflow-hidden",
            "bg-white!",
            "preserve-49",
          )}
        >
          {/* Header */}
          <div className="px-5 pt-5 pb-4">
            <div className="flex items-center justify-between mb-4">
              <Text
                className={cn(
                  "text-base font-bold",
                  "text-heading!",
                  "preserve-1",
                )}
              >
                Inbox
              </Text>
              {unreadCount > 0 && (
                <span
                  className={cn(
                    "flex items-center justify-center w-5 h-5 rounded-full text-xs font-bold",
                    "bg-brand!",
                    "text-white!",
                    "preserve-1",
                  )}
                >
                  {unreadCount}
                </span>
              )}
            </div>
            {/* Filter tabs */}
            <div className={cn("flex gap-1 p-1 rounded-lg", "bg-neutral-bg!")}>
              {MessagesData2.map(([id, label]) => (
                <Button
                  key={id}
                  onClick={() => setFilter(id)}
                  className={cn(
                    "flex-1 py-1.5 text-xs font-semibold rounded-md transition-all",
                    filter === id ? "bg-white!" : "bg-transparent!",
                    filter === id ? "text-heading!" : "text-shade-9ca3af!",
                    "preserve-1",
                  )}
                  style={{
                    boxShadow:
                      filter === id ? "0 1px 3px rgba(0,0,0,0.08)" : "none",
                  }}
                >
                  {label}
                  {id === "review" && reviewCount > 0 && (
                    <span
                      className={cn(
                        "ml-1 inline-flex items-center justify-center w-4 h-4 rounded-full text-xs font-bold",
                        "bg-warning-bg!",
                        "text-shade-d97706!",
                      )}
                    >
                      {reviewCount}
                    </span>
                  )}
                </Button>
              ))}
            </div>
          </div>

          {/* Message list */}
          <div className="flex-1 overflow-y-auto">
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
                <div
                  className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center mb-3",
                    "bg-neutral-bg!",
                  )}
                >
                  <LucideArrowLeft
                    width="18"
                    height="18"
                    color="var(--color-shade-9ca3af)"
                    strokeWidth={1.7}
                  />
                </div>
                <Text
                  className={cn(
                    "text-sm font-medium",
                    "text-muted!",
                    "preserve-1",
                  )}
                >
                  No messages
                </Text>
              </div>
            ) : (
              filtered.map((msg) => {
                const isActive = selected?.id === msg.id
                return (
                  <Button
                    key={msg.id}
                    onClick={() => {
                      setSelected(msg)
                      markRead(msg.id)
                    }}
                    className={cn(
                      "w-full text-left px-4 py-4 transition-all relative",
                      isActive ? "bg-shade-f0f4ff" : "bg-transparent",
                      "preserve-10",
                    )}
                    onMouseEnter={(e) => {
                      if (!isActive)
                        (e.currentTarget as HTMLElement).style.background =
                          "var(--color-shade-fafbff)"
                    }}
                    onMouseLeave={(e) => {
                      if (!isActive)
                        (e.currentTarget as HTMLElement).style.background =
                          "transparent"
                    }}
                  >
                    {/* Active indicator */}
                    {isActive && (
                      <div
                        className={cn(
                          "absolute left-0 top-3 bottom-3 w-0.5 rounded-r",
                          "bg-brand!",
                        )}
                      />
                    )}

                    <div className="flex items-start gap-3">
                      <Avatar name={msg.sender} size={34} />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-0.5">
                          <Text
                            className={cn(
                              "text-sm truncate",
                              "text-heading!",
                              "preserve-1",
                            )}
                            style={{ fontWeight: msg.unread ? 700 : 500 }}
                          >
                            {msg.sender}
                          </Text>
                          <Text
                            className={cn(
                              "text-xs shrink-0 ml-2",
                              "text-shade-c4c9d4!",
                              "preserve-1",
                            )}
                          >
                            {msg.time}
                          </Text>
                        </div>
                        <Text
                          className={cn(
                            "text-xs truncate mb-2",
                            "text-shade-9ca3af!",
                            "preserve-1",
                          )}
                        >
                          {msg.company}
                        </Text>
                        <ClassBadge c={msg.classification} />
                        <Text
                          className={cn(
                            "text-xs mt-2 leading-relaxed line-clamp-2",
                            "text-shade-9ca3af!",
                            "preserve-1",
                          )}
                        >
                          {msg.preview}
                        </Text>
                      </div>
                    </div>
                    {msg.unread && (
                      <div
                        className={cn(
                          "absolute top-4 right-4 w-2 h-2 rounded-full",
                          "bg-brand!",
                        )}
                      />
                    )}
                  </Button>
                )
              })
            )}
          </div>
        </div>

        {/* ── Thread panel ───────────────────────────────────────────────── */}
        {selected ? (
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Review banner */}
            {selected.needsReview && (
              <div
                className={cn(
                  "flex items-center gap-3 px-6 py-3 shrink-0",
                  "bg-shade-fffbeb!",
                  "preserve-50",
                )}
              >
                <div
                  className={cn(
                    "w-7 h-7 rounded-lg flex items-center justify-center shrink-0",
                    "bg-warning-bg!",
                  )}
                >
                  <LucideArrowLeft
                    width="14"
                    height="14"
                    color="var(--color-shade-d97706)"
                    strokeWidth={1.7}
                  />
                </div>
                <Text
                  className={cn(
                    "text-sm flex-1",
                    "text-shade-92400e!",
                    "preserve-1",
                  )}
                >
                  <span className="font-bold">Manual review required</span> — AI
                  confidence is {selected.confidence}%. Confirm the
                  classification before any action fires.
                </Text>
                <Button
                  onClick={() => { updateMsg(selected.id, { needsReview: false }); notify("Review done. The classification is confirmed and recorded in the Audit Log.") }}
                  className={cn(
                    "px-3 py-1.5 text-xs font-bold rounded-lg shrink-0",
                    "bg-shade-d97706!",
                    "text-white!",
                    "preserve-1",
                  )}
                >
                  Review Now
                </Button>
              </div>
            )}

            {/* Thread header */}
            <div
              className={cn("shrink-0 px-7 py-5", "bg-white!", "preserve-51")}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3 min-w-0">
                  <Avatar name={selected.sender} size={40} />
                  <div className="min-w-0">
                    <Text
                      as="h2"
                      className={cn(
                        "text-base font-bold truncate",
                        "text-heading!",
                        "preserve-1",
                      )}
                    >
                      {selected.subject}
                    </Text>
                    <div className="flex items-center gap-2 mt-1">
                      <Text
                        className={cn("text-sm", "text-muted!", "preserve-1")}
                      >
                        {selected.sender}
                      </Text>
                      <span className={cn("text-border!")}>·</span>
                      <Text
                        className={cn(
                          "text-sm",
                          "text-shade-9ca3af!",
                          "preserve-1",
                        )}
                      >
                        {selected.company}
                      </Text>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <ClassBadge c={selected.classification} />
                  <Button
                    onClick={() => { updateMsg(selected.id, { unread: true }); notify("Marked as unread") }} title="Mark as unread" aria-label="Mark as unread"
                    className={cn(
                      "w-8 h-8 flex items-center justify-center rounded-lg transition-all",
                      "text-shade-9ca3af!",
                      "preserve-52",
                    )}
                    onMouseEnter={(e) =>
                      ((e.currentTarget as HTMLElement).style.background =
                        "var(--color-neutral-bg)")
                    }
                    onMouseLeave={(e) =>
                      ((e.currentTarget as HTMLElement).style.background =
                        "transparent")
                    }
                  >
                    <LucideArrowLeft width="14" height="14" strokeWidth={1.7} />
                  </Button>
                </div>
              </div>
            </div>

            {/* Thread messages */}
            <div
              className={cn(
                "flex-1 overflow-y-auto px-7 py-6 flex flex-col gap-5",
                "bg-shade-f7f8fc!",
              )}
            >
              {selected.thread.map((t, i) => (
                <div
                  key={i}
                  className={`flex items-end gap-3 ${
                    t.outbound ? "flex-row-reverse" : ""
                  }`}
                >
                  {!t.outbound && <Avatar name={t.from} size={30} />}
                  <div
                    className={cn("flex flex-col gap-1", "preserve-53")}
                    style={{
                      alignItems: t.outbound ? "flex-end" : "flex-start",
                    }}
                  >
                    <Text
                      className={cn(
                        "text-xs font-medium px-1",
                        "text-shade-9ca3af!",
                        "preserve-1",
                      )}
                    >
                      {t.from} · {t.time}
                    </Text>
                    <div
                      className={cn(
                        "px-4 py-3.5 rounded-2xl",
                        t.outbound ? "bg-brand!" : "bg-white!",
                        t.outbound ? "text-white!" : "text-body!",
                      )}
                      style={{
                        borderBottomRightRadius: t.outbound ? 4 : 16,
                        borderBottomLeftRadius: t.outbound ? 16 : 4,
                        boxShadow: t.outbound
                          ? "0 2px 12px rgba(49,91,234,0.25)"
                          : "0 1px 4px rgba(0,0,0,0.06)",
                      }}
                    >
                      <Text
                        className={cn("text-sm leading-relaxed", "preserve-1")}
                      >
                        {t.text}
                      </Text>
                    </div>
                  </div>
                  {t.outbound && (
                    <div
                      className={cn(
                        "w-8 h-8 rounded-full shrink-0 flex items-center justify-center text-xs font-bold",
                        "bg-brand!",
                        "text-white!",
                        "preserve-1",
                      )}
                    >
                      AF
                    </div>
                  )}
                </div>
              ))}

              {/* AI reasoning card */}
              <div
                className={cn(
                  "rounded-2xl p-4 mt-1",
                  "bg-white!",
                  "preserve-54",
                )}
              >
                <div className="flex items-center gap-2 mb-2">
                  <div
                    className={cn(
                      "w-6 h-6 rounded-lg flex items-center justify-center",
                      "bg-shade-eef2ff!",
                    )}
                  >
                    <LucideArrowLeft
                      width="12"
                      height="12"
                      color="var(--color-brand)"
                      strokeWidth={1.7}
                    />
                  </div>
                  <Text
                    className={cn(
                      "text-xs font-bold",
                      "text-brand!",
                      "preserve-1",
                    )}
                  >
                    AI Classification
                  </Text>
                  {selected.confidence && (
                    <span
                      className={cn(
                        "ml-auto text-xs font-bold px-2 py-0.5 rounded-full",
                        "preserve-1",
                      )}
                      style={{
                        background:
                          selected.confidence >= 80
                            ? "var(--color-shade-f0fdf4)"
                            : selected.confidence >= 60
                              ? "var(--color-shade-fffbeb)"
                              : "var(--color-shade-fef2f2)",
                        color:
                          selected.confidence >= 80
                            ? "var(--color-shade-059669)"
                            : selected.confidence >= 60
                              ? "var(--color-shade-d97706)"
                              : "var(--color-shade-dc2626)",
                      }}
                    >
                      {selected.confidence}% confidence
                    </span>
                  )}
                </div>
                <Text
                  className={cn(
                    "text-xs leading-relaxed",
                    "text-muted!",
                    "preserve-1",
                  )}
                >
                  {selected.aiReasoning}
                </Text>
              </div>
            </div>

            {/* Reply box */}
            <div
              className={cn("shrink-0 px-7 py-4", "bg-white!", "preserve-55")}
            >
              {/* Quick action row */}
              <div className="flex items-center gap-2 mb-3">
                {(selected.classification === "Interested" ||
                  selected.classification === "Quote Requested") && (
                  <Button
                    onClick={() => { notify(`${selected.company} moved to the Pipeline`); navigate("/pipeline") }}
                    className={cn(
                      "flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-lg transition-all",
                      "bg-brand",
                      "text-white!",
                      "preserve-1",
                    )}
                    onMouseEnter={(e) =>
                      ((e.currentTarget as HTMLElement).style.background =
                        "var(--color-brand-hover)")
                    }
                    onMouseLeave={(e) =>
                      ((e.currentTarget as HTMLElement).style.background =
                        "var(--color-brand)")
                    }
                  >
                    <LucideCheck
                      width="12"
                      height="12"
                      color="white"
                      strokeWidth={1.7}
                    />
                    Move to Pipeline
                  </Button>
                )}
                <Button
                  onClick={() => notify(`${selected.sender} reassigned to Maria Santos. She has been told.`)}
                  className={cn(
                    "flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg",
                    "bg-neutral-bg!",
                    "text-body!",
                    "preserve-1",
                  )}
                >
                  <LucideArrowLeft width="12" height="12" strokeWidth={1.7} />
                  Reassign
                </Button>
                <Button
                  onClick={() => { updateMsg(selected.id, { unread: false, needsReview: false }); notify("Marked as done") }}
                  className={cn(
                    "flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg",
                    "bg-neutral-bg!",
                    "text-body!",
                    "preserve-1",
                  )}
                >
                  <LucideCheck width="12" height="12" strokeWidth={1.7} />
                  Mark Done
                </Button>
              </div>

              {/* Compose area */}
              <div
                className={cn("rounded-xl overflow-hidden", "preserve-56")}
                onFocus={() => {}}
              >
                <TextareaControl
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder={`Reply to ${selected.sender}…`}
                  rows={3}
                  className={cn(
                    "w-full resize-none px-4 pt-3 pb-2 text-sm outline-none",
                    "bg-shade-fafbff!",
                    "text-heading!",
                    "preserve-57",
                  )}
                />
                <div
                  className={cn(
                    "flex items-center justify-between px-3 py-2",
                    "bg-shade-f7f8fc!",
                    "preserve-55",
                  )}
                >
                  <div className="flex items-center gap-1">
                    {[
                      <>
                        <path
                          d="M4 12V4h4a3 3 0 010 6H4"
                          stroke="currentColor"
                          strokeWidth="1.3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </>,
                      <>
                        <path
                          d="M5 12V4h5M5 8h4"
                          stroke="currentColor"
                          strokeWidth="1.3"
                          strokeLinecap="round"
                        />
                      </>,
                      <>
                        <path
                          d="M4 8h6M6 4v8"
                          stroke="currentColor"
                          strokeWidth="1.3"
                          strokeLinecap="round"
                        />
                      </>,
                    ].map((icon, i) => (
                      <Button
                        onClick={() => setReplyText((t) => t + ["\n\nBest regards,\nAlbert Flores\nExtria", "\n• ", "\n\nI have attached our rate sheet."][i])} title={["Add signature", "Add bullet point", "Add rate sheet line"][i]} aria-label={["Add signature", "Add bullet point", "Add rate sheet line"][i]}
                        key={i}
                        className={cn(
                          "w-6 h-6 flex items-center justify-center rounded",
                          "text-shade-9ca3af",
                        )}
                        onMouseEnter={(e) => {
                          ;(e.currentTarget as HTMLElement).style.color =
                            "var(--color-body)"
                          ;(e.currentTarget as HTMLElement).style.background =
                            "var(--color-shade-eeeff2)"
                        }}
                        onMouseLeave={(e) => {
                          ;(e.currentTarget as HTMLElement).style.color =
                            "var(--color-shade-9ca3af)"
                          ;(e.currentTarget as HTMLElement).style.background =
                            "transparent"
                        }}
                      >
                        <LucideArrowLeft
                          width="13"
                          height="13"
                          strokeWidth={1.7}
                        />
                      </Button>
                    ))}
                  </div>
                  <Button
                    onClick={sendReply}
                    disabled={!replyText.trim()}
                    className={cn(
                      "flex items-center gap-1.5 px-4 py-1.5 text-xs font-bold rounded-lg transition-all",
                      replyText.trim() ? "bg-brand!" : "bg-border!",
                      replyText.trim() ? "text-white!" : "text-shade-9ca3af!",
                      "preserve-1",
                    )}
                  >
                    <LucideArrowRight
                      width="12"
                      height="12"
                      strokeWidth={1.7}
                    />
                    Send Reply
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div
            className={cn(
              "flex-1 flex flex-col items-center justify-center gap-3",
              "bg-shade-f7f8fc!",
            )}
          >
            <div
              className={cn(
                "w-12 h-12 rounded-2xl flex items-center justify-center",
                "bg-shade-e9ebf0!",
              )}
            >
              <LucideArrowLeft
                width="22"
                height="22"
                color="var(--color-shade-9ca3af)"
                strokeWidth={1.7}
              />
            </div>
            <Text
              className={cn(
                "text-sm font-semibold",
                "text-muted!",
                "preserve-1",
              )}
            >
              Select a message to read
            </Text>
            <Text className={cn("text-xs", "text-shade-c4c9d4!", "preserve-1")}>
              {msgs.length} conversations in your inbox
            </Text>
          </div>
        )}
      </div>
    </div>
  )
}
