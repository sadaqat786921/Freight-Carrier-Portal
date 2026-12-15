import InvitePortal from "@/phase2/InvitePortal"
import {
  ProviderPipelineData5,
  ProviderPipelineData6,
  ProviderPipelineData7,
  ProviderPipelineData8,
  ProviderPipelineData9,
  ProviderPipelineData10,
  ProviderPipelineData11,
} from "@/mock/ProviderPipeline"
import cn from "@/utils/cn"
import Button from "@/components/ui/Button"
import Text from "@/components/ui/Text"

import LeadTypeTabs, { type LeadType } from "@/components/common/LeadTypeTabs"
import type { DetailTab, Provider } from "@/types/ProviderPipeline"
import { stageTheme } from "@/mock/ProviderPipeline"
import DetailOverview from "@/components/common/ProviderPipeline/DetailOverview"
import VerifiedProfile from "@/components/common/ProviderPipeline/VerifiedProfile"
import Intelligence from "@/components/common/ProviderPipeline/Intelligence"
import Contact from "@/components/common/ProviderPipeline/Contact"
import Communication from "@/components/common/ProviderPipeline/Communication"
import Timeline from "@/components/common/ProviderPipeline/Timeline"
export default function ProviderDetail({
  provider,
  tab,
  setTab,
  onBack,
  backLabel,
  onEmail,
  onCall,
  onForm,
  onOnboard,
  onNotSuitable,
  onLeadTypeChange,
  children,
}: {
  provider: Provider
  tab: DetailTab
  setTab: (tab: DetailTab) => void
  onBack: () => void
  backLabel: string
  onEmail: () => void
  onCall: () => void
  onForm: () => void
  onOnboard: () => void
  onNotSuitable: () => void
  onLeadTypeChange: (value: LeadType) => void
  children: React.ReactNode
}) {
  const tabs: [DetailTab, string][] = [
    ProviderPipelineData5,
    ...(provider.stage === "Onboarded" ? ProviderPipelineData6 : []),
    ProviderPipelineData7,
    ProviderPipelineData8,
    ProviderPipelineData9,
    ProviderPipelineData10,
  ]
  return (
    <div className="flex h-full flex-col overflow-hidden bg-canvas">
      <div className="flex items-center gap-3 border-b border-border bg-white px-6 py-3">
        <Button
          onClick={onBack}
          className="rounded-lg bg-neutral-bg px-3 py-2 text-sm font-semibold"
        >
          ← {backLabel}
        </Button>
        <LeadTypeTabs value="provider" onChange={onLeadTypeChange} />
        <span className="text-shade-d1d5db">/</span>
        <b>{provider.company}</b>
        <span
          className="rounded-full px-2.5 py-1 text-xs font-bold"
          style={{
            background: stageTheme[provider.stage][1],
            color: stageTheme[provider.stage][0],
          }}
        >
          {provider.stage}
        </span>
        <div className="ml-auto flex gap-2">
          {provider.stage === "Discovered" && (
            <>
              <Button
                onClick={onCall}
                className="rounded-lg border border-brand px-4 py-2 text-sm font-bold text-brand"
              >
                Log Call
              </Button>
              <Button
                onClick={onEmail}
                className="rounded-lg bg-brand px-4 py-2 text-sm font-bold text-white"
              >
                Send Email
              </Button>
            </>
          )}
          {provider.stage === "Contacted" && (
            <>
              <Button
                onClick={onCall}
                className="rounded-lg border border-brand px-4 py-2 text-sm font-bold text-brand"
              >
                Log Call
              </Button>
              <Button
                onClick={onEmail}
                className="rounded-lg bg-brand px-4 py-2 text-sm font-bold text-white"
              >
                Send Email
              </Button>
            </>
          )}
          {provider.stage === "Engaged" && (
            <Button
              onClick={onForm}
              className="rounded-lg bg-brand px-4 py-2 text-sm font-bold text-white"
            >
              Send Form
            </Button>
          )}
          {provider.stage === "Form Sent" && provider.formReturned && (
            <Button
              onClick={onOnboard}
              className="rounded-lg bg-shade-059669 px-4 py-2 text-sm font-bold text-white"
            >
              Mark as Onboarded
            </Button>
          )}
          {provider.stage === "Onboarded" && (
            <InvitePortal
              kind="carrier"
              company={provider.company}
              contact={provider.contact}
              email={provider.email}
            />
          )}
          {!ProviderPipelineData11.includes(provider.stage) && (
            <Button
              onClick={onNotSuitable}
              className="rounded-lg bg-danger-bg px-4 py-2 text-sm font-bold text-danger"
            >
              Not Suitable
            </Button>
          )}
        </div>
      </div>
      <div className="flex-1 overflow-auto p-6">
        <div className="mx-auto max-w-6xl">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand-light text-lg font-bold text-brand">
                {provider.company.slice(0, 2).toUpperCase()}
              </div>
              <div className="flex-1">
                <Text as="h2" className="text-xl font-bold">
                  {provider.company}
                </Text>
                <Text className="mt-1 text-sm text-muted">
                  {provider.location} · Transportation Provider
                </Text>
              </div>
              <div className="rounded-xl bg-shade-eff6ff px-5 py-3 text-center">
                <Text className="text-2xl font-extrabold text-brand">
                  {provider.score}
                </Text>
                <Text className="text-xs font-semibold text-muted">
                  Provider Score
                </Text>
              </div>
            </div>
          </div>
          <div className="mt-5 overflow-hidden rounded-2xl bg-white shadow-sm">
            <div className="flex border-b border-neutral-bg">
              {tabs.map(([id, label]) => (
                <Button
                  key={id}
                  onClick={() => setTab(id)}
                  className={cn(
                    "px-5 py-4 text-sm font-semibold",
                    tab === id ? "text-brand!" : "text-shade-9ca3af!",
                  )}
                  style={{
                    borderBottom: `2px solid ${
                      tab === id ? "var(--color-brand)" : "transparent"
                    }`,
                  }}
                >
                  {label}
                </Button>
              ))}
            </div>
            <div className="p-6">
              {tab === "overview" && <DetailOverview provider={provider} />}
              {tab === "verified" && <VerifiedProfile provider={provider} />}
              {tab === "intelligence" && <Intelligence provider={provider} />}
              {tab === "contacts" && <Contact provider={provider} />}
              {tab === "communication" && <Communication provider={provider} />}
              {tab === "activity" && <Timeline activity={provider.activity} />}
            </div>
          </div>
        </div>
      </div>
      {children}
    </div>
  )
}
