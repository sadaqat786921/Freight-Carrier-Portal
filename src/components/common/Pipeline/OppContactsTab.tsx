import cn from "@/utils/cn"
import { Mail as LucideMail, ArrowLeft as LucideArrowLeft } from "lucide-react"
import Button from "@/components/ui/Button"
import Text from "@/components/ui/Text"

import type { Opp } from "@/types/Pipeline"
import TabCard from "@/components/common/Pipeline/TabCard"
export default function OppContactsTab({
  opp,
  onCompose,
}: {
  opp: Opp
  onCompose: () => void
}) {
  const all = [opp.contact, ...opp.extraContacts]

  const statusCfg = (s: string) =>
    ({
      verified: {
        bg: "var(--color-shade-f0fdf4)",
        color: "var(--color-shade-059669)",
        dot: "var(--color-shade-22c55e)",
        label: "Verified",
      },
      risky: {
        bg: "var(--color-shade-fffbeb)",
        color: "var(--color-shade-d97706)",
        dot: "var(--color-shade-f59e0b)",
        label: "Risky",
      },
      invalid: {
        bg: "var(--color-shade-fef2f2)",
        color: "var(--color-danger)",
        dot: "var(--color-shade-ef4444)",
        label: "Invalid",
      },
      generic: {
        bg: "var(--color-neutral-bg)",
        color: "var(--color-muted)",
        dot: "var(--color-shade-9ca3af)",
        label: "Unknown",
      },
    })[s] || {
      bg: "var(--color-neutral-bg)",
      color: "var(--color-muted)",
      dot: "var(--color-shade-9ca3af)",
      label: s,
    }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <Text
          className={cn("text-sm font-semibold", "text-body!", "preserve-1")}
        >
          {all.length} contact{all.length !== 1 ? "s" : ""} available
        </Text>
        <Button
          onClick={onCompose}
          className={cn(
            "flex items-center gap-2 px-4 py-2 text-sm font-bold rounded-xl",
            "bg-brand!",
            "text-white!",
            "preserve-1",
          )}
        >
          <LucideMail width="13" height="13" color="white" strokeWidth={1.7} />
          Compose Email
        </Button>
      </div>

      {all.map((c, i) => {
        const init = c.name
          .split(" ")
          .map((n) => n[0])
          .join("")
          .slice(0, 2)
          .toUpperCase()
        const st = statusCfg(c.status)
        return (
          <TabCard key={i}>
            <div className="p-5">
              {/* Contact header */}
              <div className="flex items-center gap-4 mb-4">
                <div
                  className={cn(
                    "w-12 h-12 rounded-full flex items-center justify-center text-base font-bold shrink-0",
                    i === 0 ? "bg-shade-eef2ff!" : "bg-neutral-bg!",
                    i === 0 ? "text-brand!" : "text-muted!",
                    "preserve-1",
                  )}
                >
                  {init}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <Text
                      className={cn(
                        "text-base font-bold",
                        "text-heading!",
                        "preserve-1",
                      )}
                    >
                      {c.name}
                    </Text>
                    {i === 0 && (
                      <span
                        className={cn(
                          "text-xs font-semibold px-2 py-0.5 rounded-full",
                          "bg-shade-eef2ff!",
                          "text-brand!",
                          "preserve-1",
                        )}
                      >
                        Primary
                      </span>
                    )}
                  </div>
                  <Text className={cn("text-sm", "text-muted!", "preserve-1")}>
                    {c.role}
                  </Text>
                </div>
                <div
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
                  style={{ background: st.bg }}
                >
                  <div
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ background: st.dot }}
                  />
                  <span
                    className={cn("text-xs font-semibold", "preserve-1")}
                    style={{ color: st.color }}
                  >
                    {st.label}
                  </span>
                </div>
              </div>

              {/* Contact details grid */}
              <div className="grid grid-cols-2 gap-3">
                {/* Email */}
                <div
                  className={cn(
                    "rounded-xl p-4",
                    "bg-shade-f8f9ff!",
                    "preserve-103",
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
                        "text-xs font-semibold",
                        "text-shade-9ca3af!",
                        "preserve-104",
                      )}
                    >
                      EMAIL
                    </Text>
                  </div>
                  <Text
                    className={cn(
                      "text-sm font-medium truncate mb-2",
                      "text-heading!",
                      "preserve-1",
                    )}
                  >
                    {c.email}
                  </Text>
                  <Button
                    onClick={onCompose}
                    className={cn(
                      "text-xs font-bold px-2.5 py-1.5 rounded-lg w-full",
                      "bg-brand!",
                      "text-white!",
                      "preserve-1",
                    )}
                  >
                    Send Email
                  </Button>
                </div>

                {/* Phone */}
                <div
                  className={cn(
                    "rounded-xl p-4",
                    c.phone ? "bg-shade-f0fdf4!" : "bg-shade-f9fafb!",
                  )}
                  style={{
                    border: `1px solid ${
                      c.phone
                        ? "var(--color-shade-d1fae5)"
                        : "var(--color-shade-f0f0f0)"
                    }`,
                  }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div
                      className={cn(
                        "w-6 h-6 rounded-lg flex items-center justify-center",
                        c.phone ? "bg-shade-d1fae5!" : "bg-shade-f0f0f0!",
                      )}
                    >
                      <LucideArrowLeft
                        width="12"
                        height="12"
                        strokeWidth={1.7}
                      />
                    </div>
                    <Text
                      className={cn(
                        "text-xs font-semibold",
                        "text-shade-9ca3af!",
                        "preserve-104",
                      )}
                    >
                      PHONE
                    </Text>
                  </div>
                  {c.phone ? (
                    <>
                      <Text
                        className={cn(
                          "text-sm font-medium mb-2",
                          "text-heading!",
                          "preserve-1",
                        )}
                      >
                        {c.phone}
                      </Text>
                      <Button
                        onClick={() => navigator.clipboard?.writeText(c.phone!)}
                        className={cn(
                          "text-xs font-bold px-2.5 py-1.5 rounded-lg w-full",
                          "bg-shade-059669!",
                          "text-white!",
                          "preserve-1",
                        )}
                      >
                        Copy Number
                      </Button>
                    </>
                  ) : (
                    <Text
                      className={cn(
                        "text-sm",
                        "text-shade-c4c9d4!",
                        "preserve-1",
                      )}
                    >
                      Not available
                    </Text>
                  )}
                </div>
              </div>
            </div>
          </TabCard>
        )
      })}
    </div>
  )
}
