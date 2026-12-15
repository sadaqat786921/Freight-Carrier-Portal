import {
  AutomationData1,
  AutomationData2,
  AutomationData3,
  AutomationData4,
  AutomationData5,
  AutomationData6,
  AutomationData7,
} from "@/mock/Automation"
import cn from "@/utils/cn"
import { Check as LucideCheck } from "lucide-react"
import Button from "@/components/ui/Button"
import TextareaControl from "@/components/ui/TextareaControl"
import Table from "@/components/ui/Table"
import Text from "@/components/ui/Text"
import { useState } from "react"
import Pill from "@/components/ui/Badge"
import type { Campaign, BuilderStep } from "@/types/Automation"
import CampaignDetail from "@/components/common/Automation/CampaignDetail"
import type { AutomationData } from "@/types/AutomationData"
export default function AutomationView({
  data,
}: {} & { data: AutomationData }) {
  const { campaigns, statusVariant } = data

  const [view, setView] = useState<"list" | "detail" | "builder">("list")
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(
    null,
  )
  const [builderStep, setBuilderStep] = useState<BuilderStep>(1)
  const [confirmSendModal, setConfirmSendModal] = useState(false)
  const [selectedFilters, setSelectedFilters] = useState<string[]>([])
  const [emailApproved, setEmailApproved] = useState(false)
  const [reviseMode, setReviseMode] = useState(false)
  const [emailBody, setEmailBody] = useState(`Hi {{first_name}},

I'm reaching out because we've identified {{company}} as a strong fit for our freight partnerships on the {{route}} corridor.

We work with leading shippers and forwarders to provide reliable capacity, competitive rates, and end-to-end visibility. Given your operations in {{industry}}, I believe there's a real opportunity here.

Would you be open to a 20-minute call this week to explore the fit?

Best regards,
Albert Flores
Extria`)

  const filterChips = AutomationData1

  if (view === "detail" && selectedCampaign) {
    return (
      <CampaignDetail
        campaign={selectedCampaign}
        onBack={() => setView("list")}
      />
    )
  }

  if (view === "builder") {
    return (
      <div className="p-6 max-w-3xl mx-auto">
        <div className="flex items-center gap-2 mb-6">
          <Button
            onClick={() => setView("list")}
            className={cn("text-sm font-medium", "text-brand!")}
          >
            ← Campaigns
          </Button>
          <span className={cn("text-shade-9ca3af!")}>/</span>
          <span
            className={cn(
              "text-sm font-semibold",
              "text-heading!",
              "preserve-1",
            )}
          >
            New Campaign
          </span>
        </div>

        {/* Step indicator */}
        <div className="flex items-center gap-0 mb-8">
          {AutomationData2.map(({ n, label }, i) => (
            <div key={n} className="flex items-center">
              <div className="flex items-center gap-2">
                <div
                  className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold",
                    "preserve-1",
                  )}
                  style={{
                    background:
                      builderStep === n
                        ? "var(--color-brand)"
                        : builderStep > n
                          ? "var(--color-success-bg)"
                          : "var(--color-neutral-bg)",
                    color:
                      builderStep === n
                        ? "var(--color-white)"
                        : builderStep > n
                          ? "var(--color-success)"
                          : "var(--color-shade-9ca3af)",
                  }}
                >
                  {builderStep > n ? "✓" : n}
                </div>
                <span
                  className={cn(
                    "text-sm font-semibold",
                    builderStep >= n ? "text-heading!" : "text-shade-9ca3af!",
                    "preserve-1",
                  )}
                >
                  {label}
                </span>
              </div>
              {i < 2 && (
                <div
                  className={cn(
                    "w-12 h-px mx-3",
                    builderStep > n ? "bg-success!" : "bg-border!",
                  )}
                />
              )}
            </div>
          ))}
        </div>

        {/* Step 1: Segment */}
        {builderStep === 1 && (
          <div className={cn("rounded-2xl p-6", "bg-white!", "preserve-2")}>
            <Text
              as="h3"
              className={cn(
                "font-bold text-base mb-1",
                "text-heading!",
                "preserve-1",
              )}
            >
              Segment contacts
            </Text>
            <Text className={cn("text-sm mb-5", "text-muted!")}>
              Choose filters to define which contacts receive this campaign.
            </Text>
            <div className="flex flex-wrap gap-2 mb-5">
              {filterChips.map((chip) => (
                <Button
                  key={chip}
                  onClick={() =>
                    setSelectedFilters((f) =>
                      f.includes(chip)
                        ? f.filter((x) => x !== chip)
                        : [...f, chip],
                    )
                  }
                  className={cn(
                    "px-3 py-1.5 rounded-full text-xs font-semibold transition-all",
                    selectedFilters.includes(chip)
                      ? "bg-brand-light!"
                      : "bg-surface!",
                    selectedFilters.includes(chip)
                      ? "text-brand!"
                      : "text-muted!",
                    "preserve-1",
                  )}
                  style={{
                    border: `1.5px solid ${
                      selectedFilters.includes(chip)
                        ? "var(--color-brand)"
                        : "var(--color-border)"
                    }`,
                  }}
                >
                  {chip}
                </Button>
              ))}
            </div>
            {selectedFilters.length > 0 && (
              <div
                className={cn(
                  "rounded-xl p-3 mb-4",
                  "bg-shade-f0fdf4!",
                  "preserve-3",
                )}
              >
                <Text
                  className={cn(
                    "text-sm font-semibold",
                    "text-success!",
                    "preserve-1",
                  )}
                >
                  ~{Math.floor(18 + selectedFilters.length * 3)} contacts
                  matched
                </Text>
              </div>
            )}
            <Button
              onClick={() => setBuilderStep(2)}
              className={cn(
                "px-5 py-2.5 text-sm font-bold rounded-lg",
                "bg-brand!",
                "text-white!",
                "preserve-1",
              )}
            >
              Continue →
            </Button>
          </div>
        )}

        {/* Step 2: Email */}
        {builderStep === 2 && (
          <div className={cn("rounded-2xl p-6", "bg-white!", "preserve-2")}>
            <Text
              as="h3"
              className={cn(
                "font-bold text-base mb-1",
                "text-heading!",
                "preserve-1",
              )}
            >
              AI-drafted email
            </Text>
            <Text className={cn("text-sm mb-4", "text-muted!")}>
              Review the AI-generated email below. Approve it or revise before
              continuing.
            </Text>

            <div className={cn("rounded-xl mb-4", "preserve-4")}>
              <div
                className={cn(
                  "px-4 py-2.5 flex items-center gap-2",
                  "bg-surface!",
                  "preserve-5",
                )}
              >
                <span
                  className={cn(
                    "text-xs font-semibold",
                    "text-muted!",
                    "preserve-1",
                  )}
                >
                  Subject:
                </span>
                <span className={cn("text-sm", "text-heading!", "preserve-1")}>
                  {"Freight partnership opportunity — {{route}} corridor"}
                </span>
              </div>
              {reviseMode ? (
                <TextareaControl
                  value={emailBody}
                  onChange={(e) => setEmailBody(e.target.value)}
                  rows={12}
                  className={cn(
                    "w-full px-4 py-3 text-sm resize-none outline-none",
                    "text-body!",
                    "preserve-6",
                  )}
                />
              ) : (
                <div className="px-4 py-4">
                  {emailBody.split("\n").map((line, i) => (
                    <Text
                      key={i}
                      className={cn("text-sm", "text-body!", "preserve-6")}
                      style={{ minHeight: line ? undefined : "1.1em" }}
                    >
                      {line || " "}
                    </Text>
                  ))}
                </div>
              )}
            </div>

            <div className="flex gap-2">
              {emailApproved ? (
                <>
                  <div
                    className={cn(
                      "flex items-center gap-2 px-4 py-2.5 rounded-lg",
                      "bg-success-bg!",
                    )}
                  >
                    <LucideCheck
                      width="14"
                      height="14"
                      color="var(--color-success)"
                      strokeWidth={1.7}
                    />
                    <span
                      className={cn(
                        "text-sm font-bold",
                        "text-success!",
                        "preserve-1",
                      )}
                    >
                      Approved
                    </span>
                  </div>
                  <Button
                    onClick={() => setBuilderStep(3)}
                    className={cn(
                      "px-5 py-2.5 text-sm font-bold rounded-lg",
                      "bg-brand!",
                      "text-white!",
                      "preserve-1",
                    )}
                  >
                    Continue →
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    onClick={() => {
                      setEmailApproved(true)
                      setReviseMode(false)
                    }}
                    className={cn(
                      "px-5 py-2.5 text-sm font-bold rounded-lg",
                      "bg-brand!",
                      "text-white!",
                      "preserve-1",
                    )}
                  >
                    Approve Email
                  </Button>
                  <Button
                    onClick={() => setReviseMode(!reviseMode)}
                    className={cn(
                      "px-4 py-2.5 text-sm font-semibold rounded-lg border",
                      "text-body!",
                      "preserve-7",
                    )}
                  >
                    {reviseMode ? "Preview" : "Revise"}
                  </Button>
                </>
              )}
            </div>
          </div>
        )}

        {/* Step 3: Sequence timeline */}
        {builderStep === 3 && (
          <div className={cn("rounded-2xl p-6", "bg-white!", "preserve-2")}>
            <Text
              as="h3"
              className={cn(
                "font-bold text-base mb-1",
                "text-heading!",
                "preserve-1",
              )}
            >
              Sequence timeline
            </Text>
            <Text className={cn("text-sm mb-5", "text-muted!")}>
              Up to 4 emails. Adjust timing between each step.
            </Text>

            <div className="flex flex-col gap-0">
              {AutomationData3.map((email, i) => (
                <div key={i} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div
                      className={cn(
                        "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0",
                        "bg-brand-light!",
                        "text-brand!",
                        "preserve-1",
                      )}
                    >
                      {i + 1}
                    </div>
                    {i < 3 && <div className={cn("w-px h-8", "bg-border!")} />}
                  </div>
                  <div className="flex-1 pb-4">
                    <div
                      className={cn(
                        "rounded-xl p-3",
                        "bg-shade-f8f9ff!",
                        "preserve-8",
                      )}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <Text
                          className={cn(
                            "text-xs font-bold",
                            "text-body!",
                            "preserve-1",
                          )}
                        >
                          {email.label}
                        </Text>
                        <Pill variant="brand">{email.day}</Pill>
                      </div>
                      <Text
                        className={cn(
                          "text-xs",
                          "text-shade-9ca3af!",
                          "preserve-1",
                        )}
                      >
                        {email.subject}
                      </Text>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div
              className={cn(
                "mt-2 p-3 rounded-xl",
                "bg-shade-f0fdf4!",
                "preserve-3",
              )}
            >
              <Text className={cn("text-xs", "text-success!", "preserve-1")}>
                <strong>Auto-stop:</strong> Replies, bounces, unsubscribes, and
                complaints immediately halt sending for that contact.
              </Text>
            </div>

            <Button
              onClick={() => setConfirmSendModal(true)}
              className={cn(
                "mt-5 flex items-center gap-2 px-5 py-2.5 text-sm font-bold rounded-lg",
                "bg-brand!",
                "text-white!",
                "preserve-1",
              )}
            >
              Launch Sequence →
            </Button>
          </div>
        )}

        {/* Confirm send modal */}
        {confirmSendModal && (
          <div
            className={cn(
              "modal-backdrop fixed inset-0 flex items-center justify-center z-50",
              "preserve-9",
            )}
          >
            <div
              className={cn(
                "modal-panel w-[440px] rounded-2xl p-6",
                "bg-white!",
              )}
            >
              <Text
                as="h3"
                className={cn(
                  "font-bold text-lg mb-1",
                  "text-heading!",
                  "preserve-1",
                )}
              >
                Confirm sequence launch
              </Text>
              <Text className={cn("text-sm mb-5", "text-muted!")}>
                Review the details below before sending.
              </Text>
              <div
                className={cn(
                  "rounded-xl p-4 mb-5",
                  "bg-shade-f8f9ff!",
                  "preserve-8",
                )}
              >
                {[
                  [
                    "Contacts targeted",
                    `~${Math.floor(18 + selectedFilters.length * 3)}`,
                  ],
                  AutomationData4,
                  [
                    "Total emails to send",
                    `~${Math.floor((18 + selectedFilters.length * 3) * 4)}`,
                  ],
                  AutomationData5,
                  AutomationData6,
                ].map(([label, val]) => (
                  <div
                    key={label}
                    className={cn("flex justify-between py-2", "preserve-10")}
                  >
                    <Text
                      className={cn("text-sm", "text-muted!", "preserve-1")}
                    >
                      {label}
                    </Text>
                    <Text
                      className={cn(
                        "text-sm font-semibold",
                        "text-heading!",
                        "preserve-1",
                      )}
                    >
                      {val}
                    </Text>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <Button
                  onClick={() => {
                    setConfirmSendModal(false)
                    setView("list")
                  }}
                  className={cn(
                    "flex-1 py-2.5 text-sm font-bold rounded-lg",
                    "bg-brand!",
                    "text-white!",
                    "preserve-1",
                  )}
                >
                  Confirm & Send
                </Button>
                <Button
                  onClick={() => setConfirmSendModal(false)}
                  className={cn(
                    "px-4 py-2.5 text-sm font-semibold rounded-lg border",
                    "text-muted!",
                    "preserve-7",
                  )}
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-5">
        <div />
        <Button
          onClick={() => {
            setBuilderStep(1)
            setView("builder")
            setEmailApproved(false)
            setReviseMode(false)
            setSelectedFilters([])
          }}
          className={cn(
            "flex items-center gap-2 px-4 py-2.5 text-sm font-bold rounded-lg",
            "bg-brand!",
            "text-white!",
            "preserve-1",
          )}
        >
          <span>+</span> New Campaign
        </Button>
      </div>

      <div
        className={cn("rounded-2xl overflow-hidden", "bg-white!", "preserve-2")}
      >
        <Table className="w-full">
          <thead>
            <tr className={cn("preserve-10")}>
              {AutomationData7.map((h) => (
                <th
                  key={h}
                  className={cn(
                    "text-left px-5 py-3 text-xs font-semibold",
                    "text-shade-9ca3af!",
                    "preserve-11",
                  )}
                >
                  {h.toUpperCase()}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {campaigns.map((c, i) => (
              <tr
                key={c.id}
                className="cursor-pointer transition-colors"
                style={{
                  borderBottom:
                    i < campaigns.length - 1
                      ? "1px solid var(--color-shade-f9fafb)"
                      : "none",
                }}
                onClick={() => {
                  setSelectedCampaign(c)
                  setView("detail")
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.background =
                    "var(--color-shade-fafbff)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.background =
                    "transparent")
                }
              >
                <td className="px-5 py-4">
                  <Text
                    className={cn(
                      "text-sm font-semibold",
                      "text-heading!",
                      "preserve-1",
                    )}
                  >
                    {c.name}
                  </Text>
                </td>
                <td
                  className={cn(
                    "px-5 py-4 text-sm tabular",
                    "text-body!",
                    "preserve-1",
                  )}
                >
                  {c.contacts}
                </td>
                <td className="px-5 py-4">
                  <Pill variant={statusVariant(c.status)}>{c.status}</Pill>
                </td>
                <td
                  className={cn(
                    "px-5 py-4 text-sm tabular",
                    "text-body!",
                    "preserve-1",
                  )}
                >
                  {c.openRate}
                </td>
                <td
                  className={cn(
                    "px-5 py-4 text-sm tabular",
                    "text-body!",
                    "preserve-1",
                  )}
                >
                  {c.replyRate}
                </td>
                <td
                  className={cn(
                    "px-5 py-4 text-sm tabular",
                    "text-body!",
                    "preserve-1",
                  )}
                >
                  {c.sent}
                </td>
                <td
                  className={cn(
                    "px-5 py-4 text-sm",
                    "text-shade-9ca3af!",
                    "preserve-1",
                  )}
                >
                  {c.startDate}
                </td>
                <td className="px-5 py-4">
                  <Button
                    className={cn(
                      "text-xs font-semibold",
                      "text-brand!",
                      "preserve-1",
                    )}
                  >
                    View →
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
    </div>
  )
}
