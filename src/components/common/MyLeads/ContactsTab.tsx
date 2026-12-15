import cn from "@/utils/cn"
import { ArrowLeft as LucideArrowLeft, Copy as LucideCopy } from "lucide-react"
import Button from "@/components/ui/Button"
import Text from "@/components/ui/Text"

import Pill from "@/components/ui/Badge"

import type { Contact } from "@/types/MyLeads"
export default function ContactsTab({ contacts }: { contacts: Contact[] }) {
  if (contacts.length === 0) {
    return (
      <div className="text-center py-12">
        <div
          className={cn(
            "w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-3",
            "bg-neutral-bg!",
          )}
        >
          <LucideArrowLeft
            width="20"
            height="20"
            color="var(--color-shade-9ca3af)"
            strokeWidth={1.7}
          />
        </div>
        <Text className={cn("text-sm font-semibold", "text-body!")}>
          No contacts enriched yet
        </Text>
        <Text className={cn("text-xs mt-1", "text-shade-9ca3af!")}>
          Contacts will appear here after enrichment runs.
        </Text>
      </div>
    )
  }
  return (
    <div className="grid grid-cols-2 gap-4">
      {contacts.map((c) => {
        const initials = c.name
          .split(" ")
          .map((n) => n[0])
          .join("")
          .slice(0, 2)
          .toUpperCase()
        const avatarColors = {
          verified: {
            bg: "var(--color-brand-light)",
            color: "var(--color-brand)",
          },
          risky: {
            bg: "var(--color-warning-bg)",
            color: "var(--color-warning)",
          },
          invalid: {
            bg: "var(--color-danger-bg)",
            color: "var(--color-danger)",
          },
        }
        const av = avatarColors[c.emailStatus]
        return (
          <div
            key={c.id}
            className={cn(
              "rounded-2xl overflow-hidden",
              "bg-white!",
              "preserve-60",
            )}
          >
            {/* Card header */}
            <div
              className={cn("flex items-center gap-3 px-4 py-4", "preserve-10")}
            >
              <div
                className={cn(
                  "w-11 h-11 rounded-full flex items-center justify-center shrink-0 text-sm font-bold",
                  "preserve-16",
                )}
                style={{ background: av.bg, color: av.color }}
              >
                {initials}
              </div>
              <div className="flex-1 min-w-0">
                <Text
                  className={cn(
                    "font-bold truncate",
                    "text-heading!",
                    "preserve-61",
                  )}
                >
                  {c.name}
                </Text>
                <Text
                  className={cn(
                    "truncate mt-0.5",
                    "text-muted!",
                    "preserve-62",
                  )}
                >
                  {c.role}
                </Text>
              </div>
              <div className="shrink-0">
                {c.emailStatus === "verified" && (
                  <Pill variant="success" dot>
                    Verified
                  </Pill>
                )}
                {c.emailStatus === "invalid" && (
                  <Pill variant="danger" dot>
                    Invalid
                  </Pill>
                )}
                {c.emailStatus === "risky" && (
                  <Pill variant="warning" dot>
                    Risky
                  </Pill>
                )}
              </div>
            </div>

            {/* Contact details */}
            <div className="px-4 py-3 flex flex-col gap-2.5">
              {/* Email row */}
              <div className="flex items-center gap-2.5">
                <div
                  className={cn(
                    "w-7 h-7 rounded-lg flex items-center justify-center shrink-0",
                    "bg-shade-eef2ff!",
                  )}
                >
                  <LucideArrowLeft
                    width="13"
                    height="13"
                    color="var(--color-brand)"
                    strokeWidth={1.7}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <Text
                    className={cn(
                      "text-xs font-semibold mb-0.5",
                      "text-shade-9ca3af!",
                      "preserve-11",
                    )}
                  >
                    EMAIL
                  </Text>
                  <Text
                    className={cn(
                      "text-sm font-medium truncate",
                      "text-heading!",
                      "preserve-1",
                    )}
                  >
                    {c.email}
                  </Text>
                </div>
                <Button
                  className={cn(
                    "shrink-0 p-1.5 rounded-lg transition-colors",
                    "bg-neutral-bg!",
                    "text-muted!",
                  )}
                  title="Copy email"
                  onClick={() => navigator.clipboard?.writeText(c.email)}
                >
                  <LucideCopy width="12" height="12" strokeWidth={1.7} />
                </Button>
              </div>

              {/* Phone row */}
              {c.phone ? (
                <div className="flex items-center gap-2.5">
                  <div
                    className={cn(
                      "w-7 h-7 rounded-lg flex items-center justify-center shrink-0",
                      "bg-shade-f0fdf4!",
                    )}
                  >
                    <LucideArrowLeft
                      width="13"
                      height="13"
                      color="var(--color-success)"
                      strokeWidth={1.7}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <Text
                      className={cn(
                        "text-xs font-semibold mb-0.5",
                        "text-shade-9ca3af!",
                        "preserve-11",
                      )}
                    >
                      PHONE
                    </Text>
                    <Text
                      className={cn(
                        "text-sm font-medium",
                        "text-heading!",
                        "preserve-1",
                      )}
                    >
                      {c.phone}
                    </Text>
                  </div>
                  <Button
                    className={cn(
                      "shrink-0 p-1.5 rounded-lg",
                      "bg-neutral-bg!",
                      "text-muted!",
                    )}
                    title="Copy phone"
                    onClick={() => navigator.clipboard?.writeText(c.phone)}
                  >
                    <LucideCopy width="12" height="12" strokeWidth={1.7} />
                  </Button>
                </div>
              ) : (
                <div className="flex items-center gap-2.5">
                  <div
                    className={cn(
                      "w-7 h-7 rounded-lg flex items-center justify-center shrink-0",
                      "bg-shade-f9fafb!",
                    )}
                  >
                    <LucideArrowLeft
                      width="13"
                      height="13"
                      color="var(--color-shade-d1d5db)"
                      strokeWidth={1.7}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <Text
                      className={cn(
                        "text-xs font-semibold mb-0.5",
                        "text-shade-9ca3af!",
                        "preserve-11",
                      )}
                    >
                      PHONE
                    </Text>
                    <Text
                      className={cn(
                        "text-sm",
                        "text-shade-d1d5db!",
                        "preserve-1",
                      )}
                    >
                      Not available
                    </Text>
                  </div>
                </div>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
