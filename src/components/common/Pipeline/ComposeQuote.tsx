import cn from "@/utils/cn"
import { ArrowLeft as LucideArrowLeft } from "lucide-react"
import Button from "@/components/ui/Button"
import InputControl from "@/components/ui/InputControl"
import TextareaControl from "@/components/ui/TextareaControl"
import Text from "@/components/ui/Text"
import { useState } from "react"

import type { Opp } from "@/types/Pipeline"
export default function ComposeQuote({
  opp,
  onBack,
  onSend,
}: {
  opp: Opp
  onBack: () => void
  onSend: (s: string, b: string, v: string) => void
}) {
  const [subject, setSubject] = useState(`Transport Quote — ${opp.route}`)
  const [rate, setRate] = useState("")
  const [volume, setVolume] = useState("200 TEU/month")
  const [transit, setTransit] = useState("28–30 days")
  const [startDate, setStartDate] = useState("1 November 2026")
  const [notes, setNotes] = useState("")
  const [sending, setSending] = useState(false)
  const F = {
    background: "var(--color-shade-f8f9ff)",
    borderRadius: 8,
    border: "1.5px solid var(--color-border)",
    height: 36,
    padding: "0 12px",
    fontFamily: "Inter, sans-serif",
    fontSize: 13,
    color: "var(--color-heading)",
    outline: "none",
    width: "100%",
  }

  const handleSend = () => {
    setSending(true)
    const body = `Hi ${opp.contact.name.split(" ")[0]},\n\nFollowing our conversation, please find our rate proposal for the ${opp.route} corridor:\n\nROUTE: ${opp.route}\nVOLUME: ${volume}\nRATE: ${rate || "TBD"}\nTRANSIT TIME: ${transit}\nSTART DATE: ${startDate}\n\n${
      notes ? `NOTES:\n${notes}\n\n` : ""
    }Valid for 30 days from send date.\n\nBest regards,\nAhmed Hassan\nAccount Executive\nExtria`
    setTimeout(() => {
      onSend(subject, body, rate || "TBD")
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
            Send Quote
          </Text>
          <Text className={cn("text-xs", "text-shade-9ca3af!")}>
            {opp.company} · {opp.route}
          </Text>
        </div>
      </div>
      <div className="flex-1 overflow-auto">
        <div className="max-w-3xl mx-auto px-6 py-6">
          <div className="grid grid-cols-2 gap-5 mb-5">
            <div className={cn("rounded-2xl p-5", "bg-white!", "preserve-21")}>
              <Text
                className={cn(
                  "text-xs font-bold mb-4",
                  "text-shade-9ca3af!",
                  "preserve-82",
                )}
              >
                QUOTE DETAILS
              </Text>
              {[
                {
                  l: "To",
                  node: (
                    <div className="flex items-center gap-2 h-9">
                      <div
                        className={cn(
                          "w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold",
                          "bg-brand!",
                          "text-white!",
                          "preserve-83",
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
                          "text-sm font-medium",
                          "text-heading!",
                          "preserve-1",
                        )}
                      >
                        {opp.contact.name} · {opp.contact.email}
                      </span>
                    </div>
                  ),
                },
                {
                  l: "Subject",
                  node: (
                    <InputControl
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      style={F}
                      onFocus={(e) =>
                        (e.target.style.borderColor = "var(--color-brand)")
                      }
                      onBlur={(e) =>
                        (e.target.style.borderColor = "var(--color-border)")
                      }
                    />
                  ),
                },
                {
                  l: "Rate",
                  node: (
                    <InputControl
                      value={rate}
                      onChange={(e) => setRate(e.target.value)}
                      placeholder="e.g. €124,000/month"
                      style={F}
                      onFocus={(e) =>
                        (e.target.style.borderColor = "var(--color-brand)")
                      }
                      onBlur={(e) =>
                        (e.target.style.borderColor = "var(--color-border)")
                      }
                    />
                  ),
                },
                {
                  l: "Volume",
                  node: (
                    <InputControl
                      value={volume}
                      onChange={(e) => setVolume(e.target.value)}
                      style={F}
                      onFocus={(e) =>
                        (e.target.style.borderColor = "var(--color-brand)")
                      }
                      onBlur={(e) =>
                        (e.target.style.borderColor = "var(--color-border)")
                      }
                    />
                  ),
                },
                {
                  l: "Transit Time",
                  node: (
                    <InputControl
                      value={transit}
                      onChange={(e) => setTransit(e.target.value)}
                      style={F}
                      onFocus={(e) =>
                        (e.target.style.borderColor = "var(--color-brand)")
                      }
                      onBlur={(e) =>
                        (e.target.style.borderColor = "var(--color-border)")
                      }
                    />
                  ),
                },
                {
                  l: "Start Date",
                  node: (
                    <InputControl
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      style={F}
                      onFocus={(e) =>
                        (e.target.style.borderColor = "var(--color-brand)")
                      }
                      onBlur={(e) =>
                        (e.target.style.borderColor = "var(--color-border)")
                      }
                    />
                  ),
                },
              ].map((row) => (
                <div key={row.l} className="mb-3">
                  <Text
                    className={cn(
                      "text-xs font-semibold mb-1.5",
                      "text-shade-9ca3af!",
                      "preserve-84",
                    )}
                  >
                    {row.l.toUpperCase()}
                  </Text>
                  {row.node}
                </div>
              ))}
              <div>
                <Text
                  className={cn(
                    "text-xs font-semibold mb-1.5",
                    "text-shade-9ca3af!",
                    "preserve-84",
                  )}
                >
                  NOTES (OPTIONAL)
                </Text>
                <TextareaControl
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                  placeholder="Additional terms or notes..."
                  className={cn(
                    "w-full text-sm outline-none resize-none",
                    "text-body!",
                    "bg-shade-f8f9ff!",
                    "preserve-85",
                  )}
                  onFocus={(e) =>
                    (e.target.style.borderColor = "var(--color-brand)")
                  }
                  onBlur={(e) =>
                    (e.target.style.borderColor = "var(--color-border)")
                  }
                />
              </div>
            </div>
            <div
              className={cn(
                "rounded-2xl p-5",
                "bg-shade-fffbeb!",
                "preserve-86",
              )}
            >
              <Text
                className={cn(
                  "text-xs font-bold mb-3",
                  "text-shade-92400e!",
                  "preserve-82",
                )}
              >
                QUOTE PREVIEW
              </Text>
              <div className={cn("rounded-xl p-4", "bg-white!", "preserve-67")}>
                <Text
                  className={cn(
                    "text-xs font-bold mb-3",
                    "text-body!",
                    "preserve-1",
                  )}
                >
                  {subject}
                </Text>
                {[
                  ["Route", opp.route],
                  ["Volume", volume],
                  ["Rate", rate || "—"],
                  ["Transit", transit],
                  ["Start", startDate],
                ].map(([l, v]) => (
                  <div
                    key={l}
                    className={cn("flex justify-between py-1.5", "preserve-87")}
                  >
                    <span
                      className={cn(
                        "text-xs",
                        "text-shade-9ca3af!",
                        "preserve-1",
                      )}
                    >
                      {l}
                    </span>
                    <span
                      className={cn(
                        "text-xs font-semibold",
                        "text-heading!",
                        "preserve-1",
                      )}
                    >
                      {v}
                    </span>
                  </div>
                ))}
              </div>
              <Text className={cn("text-xs mt-3", "text-shade-b45309!")}>
                Valid for 30 days from send date.
              </Text>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button
              onClick={handleSend}
              disabled={sending}
              className={cn(
                "flex items-center gap-2 px-6 py-2.5 text-sm font-bold rounded-lg",
                sending ? "bg-shade-fcd34d!" : "bg-shade-d97706!",
                "text-white!",
                "preserve-1",
              )}
            >
              {sending ? "Sending…" : "Send Quote"}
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
