import { notify } from "@/components/ui/Toaster"
import cn from "@/utils/cn"
import {
  ArrowLeft as LucideArrowLeft,
  Mail as LucideMail,
  Check as LucideCheck,
} from "lucide-react"
import Button from "@/components/ui/Button"
import Text from "@/components/ui/Text"

import type { Opp } from "@/types/Pipeline"
import TabCard from "@/components/common/Pipeline/TabCard"
export default function OppCommTab({
  opp,
  onCompose,
  onMoveEngaged,
}: {
  opp: Opp
  onCompose: () => void
  onMoveEngaged: () => void
}) {
  const inbound = opp.emails.filter((e) => e.dir === "in")
  const needsAction = opp.stage === "Contacted" && inbound.length > 0

  if (opp.emails.length === 0)
    return (
      <TabCard>
        <div className="flex flex-col items-center justify-center py-20 text-center px-8">
          <div
            className={cn(
              "w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5",
              "bg-shade-eef2ff!",
            )}
          >
            <LucideArrowLeft
              width="28"
              height="28"
              color="var(--color-brand)"
              strokeWidth={1.7}
            />
          </div>
          <Text
            className={cn(
              "text-lg font-bold mb-2",
              "text-heading!",
              "preserve-1",
            )}
          >
            No emails yet
          </Text>
          <Text
            className={cn("text-sm mb-6", "text-shade-9ca3af!", "preserve-100")}
          >
            Send the first outreach email to begin this conversation.
          </Text>
          <Button
            onClick={onCompose}
            className={cn(
              "flex items-center gap-2 px-6 py-3 text-sm font-bold rounded-xl",
              "bg-brand!",
              "text-white!",
              "preserve-1",
            )}
          >
            <LucideMail
              width="14"
              height="14"
              color="white"
              strokeWidth={1.7}
            />
            Send First Email
          </Button>
        </div>
      </TabCard>
    )

  return (
    <div className="flex flex-col gap-4">
      {/* Reply action banner */}
      {needsAction &&
        inbound.map((msg) => (
          <TabCard key={msg.id}>
            <div className={cn("p-5", "bg-shade-fffbeb!", "preserve-101")}>
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex items-start gap-3">
                  <div
                    className={cn(
                      "w-10 h-10 rounded-xl flex items-center justify-center shrink-0",
                      "bg-warning-bg!",
                    )}
                  >
                    <LucideArrowLeft
                      width="18"
                      height="18"
                      color="var(--color-shade-d97706)"
                      strokeWidth={1.7}
                    />
                  </div>
                  <div>
                    <Text
                      className={cn(
                        "text-base font-bold mb-0.5",
                        "text-shade-92400e!",
                        "preserve-1",
                      )}
                    >
                      Reply Received — Action Required
                    </Text>
                    <Text
                      className={cn(
                        "text-sm",
                        "text-shade-b45309!",
                        "preserve-1",
                      )}
                    >
                      From {msg.from} · {msg.date} at {msg.time}
                    </Text>
                  </div>
                </div>
                {msg.aiClass && (
                  <div className="shrink-0 text-right">
                    <Text
                      className={cn(
                        "text-xs font-semibold mb-0.5",
                        "text-shade-b45309!",
                        "preserve-1",
                      )}
                    >
                      AI Classification
                    </Text>
                    <div
                      className={cn(
                        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full",
                        "bg-warning-bg!",
                        "preserve-67",
                      )}
                    >
                      <span
                        className={cn(
                          "text-sm font-bold",
                          "text-shade-92400e!",
                          "preserve-1",
                        )}
                      >
                        {msg.aiClass}
                      </span>
                    </div>
                    {msg.aiConf && (
                      <Text
                        className={cn("text-xs mt-1", "text-shade-b45309!")}
                      >
                        {msg.aiConf}% confidence
                      </Text>
                    )}
                  </div>
                )}
              </div>
              <div
                className={cn(
                  "rounded-xl p-4 mb-4",
                  "bg-shade-fffdf0!",
                  "preserve-67",
                )}
              >
                <Text
                  className={cn(
                    "text-sm italic leading-relaxed",
                    "text-shade-78350f!",
                    "preserve-1",
                  )}
                >
                  "{msg.body}"
                </Text>
              </div>
              <div className="flex gap-2 flex-wrap">
                {(msg.aiClass === "Positive / Interested" ||
                  msg.aiClass === "Quote Requested") && (
                  <Button
                    onClick={onMoveEngaged}
                    className={cn(
                      "flex items-center gap-2 px-4 py-2.5 text-sm font-bold rounded-xl",
                      "bg-brand!",
                      "text-white!",
                      "preserve-1",
                    )}
                  >
                    <LucideCheck
                      width="13"
                      height="13"
                      color="white"
                      strokeWidth={1.7}
                    />
                    Move to Engaged
                  </Button>
                )}
                <Button
                  onClick={() => notify("Marked as not relevant. The AI will learn from this.")}
                  className={cn(
                    "px-4 py-2.5 text-sm font-semibold rounded-xl",
                    "bg-danger-bg!",
                    "text-danger!",
                    "preserve-1",
                  )}
                >
                  Not Relevant
                </Button>
                <Button
                  onClick={() => notify("Sent to manual review. A team member will check it.")}
                  className={cn(
                    "px-4 py-2.5 text-sm font-semibold rounded-xl",
                    "bg-neutral-bg!",
                    "text-muted!",
                    "preserve-1",
                  )}
                >
                  Manual Review
                </Button>
              </div>
            </div>
          </TabCard>
        ))}

      {/* Email thread */}
      <TabCard>
        <div className={cn("divide-y", "border-shade-f5f5f5!")}>
          {[...opp.emails].reverse().map((msg, i) => {
            const initials = msg.from
              .split(" ")
              .map((n) => n[0])
              .join("")
              .slice(0, 2)
              .toUpperCase()
            const isOut = msg.dir === "out"
            const statusColor =
              {
                sent: "var(--color-shade-9ca3af)",
                delivered: "var(--color-shade-9ca3af)",
                opened: "var(--color-shade-059669)",
                replied: "var(--color-brand)",
                bounced: "var(--color-danger)",
              }[msg.status || "sent"] || "var(--color-shade-9ca3af)"
            return (
              <div
                key={msg.id}
                className="p-5"
                style={{
                  borderBottom:
                    i < opp.emails.length - 1
                      ? "1px solid var(--color-shade-f5f5f5)"
                      : "none",
                }}
              >
                <div className="flex items-start gap-4">
                  {/* Avatar */}
                  <div
                    className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shrink-0",
                      isOut ? "bg-sidebar!" : "bg-border!",
                      isOut ? "text-white!" : "text-body!",
                      "preserve-1",
                    )}
                  >
                    {initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    {/* Header row */}
                    <div className="flex items-center justify-between gap-3 mb-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <Text
                          className={cn(
                            "text-sm font-bold",
                            "text-heading!",
                            "preserve-1",
                          )}
                        >
                          {msg.from}
                        </Text>
                        <span
                          className={cn(
                            "text-xs font-semibold px-2 py-0.5 rounded-full",
                            isOut ? "bg-shade-eef2ff!" : "bg-neutral-bg!",
                            isOut ? "text-brand!" : "text-muted!",
                          )}
                        >
                          {isOut ? "Sent" : "Received"}
                        </span>
                        {msg.status && (
                          <span
                            className="text-xs font-semibold"
                            style={{ color: statusColor }}
                          >
                            ·{" "}
                            {msg.status.charAt(0).toUpperCase() +
                              msg.status.slice(1)}
                          </span>
                        )}
                        {msg.aiClass && (
                          <span
                            className={cn(
                              "text-xs font-semibold px-2 py-0.5 rounded-full",
                              "bg-shade-eef2ff!",
                              "text-brand!",
                            )}
                          >
                            {msg.aiClass}
                          </span>
                        )}
                      </div>
                      <Text
                        className={cn(
                          "text-xs shrink-0",
                          "text-shade-9ca3af!",
                          "preserve-1",
                        )}
                      >
                        {msg.date} · {msg.time}
                      </Text>
                    </div>
                    <Text
                      className={cn(
                        "text-xs mb-3",
                        "text-shade-9ca3af!",
                        "preserve-1",
                      )}
                    >
                      {msg.fromEmail}
                    </Text>
                    {/* Subject */}
                    <div
                      className={cn(
                        "rounded-lg px-3 py-2 mb-3",
                        isOut ? "bg-shade-f0f4ff!" : "bg-shade-f9fafb!",
                      )}
                    >
                      <Text
                        className={cn(
                          "text-xs font-semibold",
                          "text-body!",
                          "preserve-1",
                        )}
                      >
                        Subject: {msg.subject}
                      </Text>
                    </div>
                    {/* Body */}
                    <Text
                      className={cn(
                        "text-sm leading-relaxed whitespace-pre-line",
                        "text-body!",
                        "preserve-1",
                      )}
                    >
                      {msg.body}
                    </Text>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
        {/* Compose footer */}
        <div className={cn("px-5 py-4", "preserve-102")}>
          <Button
            onClick={onCompose}
            className={cn(
              "flex items-center gap-2 px-4 py-2.5 text-sm font-bold rounded-xl",
              "bg-brand!",
              "text-white!",
              "preserve-1",
            )}
          >
            <LucideArrowLeft
              width="14"
              height="14"
              color="white"
              strokeWidth={1.7}
            />
            Compose Reply
          </Button>
        </div>
      </TabCard>
    </div>
  )
}
