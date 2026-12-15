import cn from "@/utils/cn"
import { ArrowLeft as LucideArrowLeft } from "lucide-react"
import Button from "@/components/ui/Button"
import InputControl from "@/components/ui/InputControl"
import TextareaControl from "@/components/ui/TextareaControl"
import Text from "@/components/ui/Text"
import { useState } from "react"
import Pill from "@/components/ui/Badge"

import type { Opp } from "@/types/Pipeline"
export default function ComposeEmail({
  opp,
  onBack,
  onSend,
}: {
  opp: Opp
  onBack: () => void
  onSend: (s: string, b: string) => void
}) {
  const [subject, setSubject] = useState(
    `${opp.route} freight capacity partnership — ${opp.company}`,
  )
  const [body, setBody] = useState(
    `Hi ${opp.contact.name.split(" ")[0]},\n\nI hope this message finds you well. I'm reaching out from Extria about potential freight capacity partnerships on the ${opp.route} corridor.\n\nWe work with leading European shippers to optimise volume allocation on this route and believe there is a strong strategic fit with ${opp.company}'s current operations.\n\nOur network offers:\n• Reliable capacity on this corridor\n• Competitive rates with flexible terms\n• Real-time tracking and visibility\n• Dedicated account management\n\nWould you be open to a 20-minute call this week?\n\nBest regards,\nAhmed Hassan\nAccount Executive\nExtria — Europe's AI-Powered Transport Network`,
  )
  const [sending, setSending] = useState(false)

  const handleSend = () => {
    setSending(true)
    setTimeout(() => {
      onSend(subject, body)
      setSending(false)
    }, 800)
  }

  return (
    <div className={cn("flex flex-col h-full overflow-hidden", "bg-canvas!")}>
      <div
        className={cn(
          "shrink-0 px-6 py-4 flex items-center gap-4",
          "bg-white!",
          "preserve-5",
        )}
      >
        <Button
          onClick={onBack}
          className={cn(
            "flex items-center gap-1.5 text-sm font-semibold px-3 py-2 rounded-lg",
            "text-body!",
            "bg-neutral-bg",
            "preserve-1",
          )}
          onMouseEnter={(e) =>
            ((e.currentTarget as HTMLElement).style.background =
              "var(--color-border)")
          }
          onMouseLeave={(e) =>
            ((e.currentTarget as HTMLElement).style.background =
              "var(--color-neutral-bg)")
          }
        >
          <LucideArrowLeft width="14" height="14" strokeWidth={1.7} />
          Back
        </Button>
        <div>
          <Text
            as="h1"
            className={cn("text-lg font-bold", "text-heading!", "preserve-1")}
          >
            Compose Email
          </Text>
          <Text className={cn("text-xs", "text-shade-9ca3af!")}>
            {opp.company} · {opp.route}
          </Text>
        </div>
      </div>
      <div className="flex-1 overflow-auto">
        <div className="max-w-3xl mx-auto px-6 py-6">
          <div
            className={cn(
              "rounded-2xl overflow-hidden",
              "bg-white!",
              "preserve-78",
            )}
          >
            <div
              className={cn("px-6 py-4 flex items-center gap-4", "preserve-10")}
            >
              <Text
                className={cn(
                  "text-xs font-bold w-14 shrink-0",
                  "text-shade-9ca3af!",
                  "preserve-79",
                )}
              >
                TO
              </Text>
              <div
                className={cn(
                  "flex items-center gap-2 px-3 py-1.5 rounded-lg flex-1",
                  "bg-neutral-bg!",
                )}
              >
                <div
                  className={cn(
                    "w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0",
                    "bg-brand!",
                    "text-white!",
                    "preserve-80",
                  )}
                >
                  {opp.contact.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .slice(0, 2)}
                </div>
                <span
                  className={cn(
                    "text-sm font-semibold",
                    "text-heading!",
                    "preserve-1",
                  )}
                >
                  {opp.contact.name}
                </span>
                <span className={cn("text-sm", "text-muted!")}>
                  ‹{opp.contact.email}›
                </span>
                <Pill variant="success" dot>
                  Verified
                </Pill>
              </div>
            </div>
            <div
              className={cn("px-6 py-4 flex items-center gap-4", "preserve-10")}
            >
              <Text
                className={cn(
                  "text-xs font-bold w-14 shrink-0",
                  "text-shade-9ca3af!",
                  "preserve-79",
                )}
              >
                SUBJECT
              </Text>
              <InputControl
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className={cn(
                  "flex-1 outline-none bg-transparent text-sm font-semibold",
                  "text-heading!",
                  "preserve-1",
                )}
              />
            </div>
            <div className="px-6 py-5">
              <TextareaControl
                value={body}
                onChange={(e) => setBody(e.target.value)}
                rows={16}
                className={cn(
                  "w-full outline-none resize-none text-sm leading-relaxed bg-transparent",
                  "text-body!",
                  "preserve-1",
                )}
              />
            </div>
          </div>
          <div
            className={cn(
              "mt-4 rounded-xl p-4 flex items-center gap-4",
              "bg-white!",
              "preserve-81",
            )}
          >
            <div
              className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold shrink-0",
                "bg-shade-eef2ff!",
                "text-brand!",
                "preserve-1",
              )}
            >
              {opp.company.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <Text
                className={cn(
                  "text-sm font-bold",
                  "text-heading!",
                  "preserve-1",
                )}
              >
                {opp.company} · Score: {opp.score}
              </Text>
              <Text className={cn("text-xs mt-0.5", "text-muted!")}>
                {opp.route} · {opp.industry} · {opp.country}
              </Text>
            </div>
          </div>
          <div className="flex items-center gap-3 mt-5">
            <Button
              onClick={handleSend}
              disabled={sending}
              className={cn(
                "flex items-center gap-2 px-6 py-2.5 text-sm font-bold rounded-lg",
                sending ? "bg-shade-93aefb!" : "bg-brand!",
                "text-white!",
                "preserve-1",
              )}
            >
              {sending ? "⏳ Sending…" : "→ Send Email"}
            </Button>
            <Button
              onClick={onBack}
              className={cn(
                "px-5 py-2.5 text-sm font-semibold rounded-lg",
                "text-muted!",
                "bg-white!",
                "preserve-7",
              )}
            >
              Cancel
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
