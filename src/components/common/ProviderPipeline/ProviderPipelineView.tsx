import useDataState from "@/hooks/useDataState"
import { ProviderPipelineData12 } from "@/mock/ProviderPipeline"

import { useState } from "react"
import { type LeadType } from "@/components/common/LeadTypeTabs"
import type { View, DetailTab, Provider } from "@/types/ProviderPipeline"
import ProviderBoard from "@/components/common/ProviderPipeline/ProviderBoard"
import OnboardedProviders from "@/components/common/ProviderPipeline/OnboardedProviders"
import ProviderDetail from "@/components/common/ProviderPipeline/ProviderDetail"
import ComposeProviderEmail from "@/components/common/ProviderPipeline/ComposeProviderEmail"
import CapabilityForm from "@/components/common/ProviderPipeline/CapabilityForm"
import CallModal from "@/components/common/ProviderPipeline/CallModal"
import NotSuitableModal from "@/components/common/ProviderPipeline/NotSuitableModal"
import type { ProviderPipelineData } from "@/types/ProviderPipelineData"
export default function ProviderPipelineView({
  onLeadTypeChange,
  data,
}: { onLeadTypeChange: (value: LeadType) => void } & {
  data: ProviderPipelineData
}) {
  const { initialProviders, activeStages, stageTheme, formFields } = data

  const [providers, setProviders] = useDataState(initialProviders)
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [view, setView] = useState<View>("board")
  const [tab, setTab] = useState<DetailTab>("overview")
  const [detailBackView, setDetailBackView] = useState<"board" | "onboarded">(
    "board",
  )
  const [callModal, setCallModal] = useState(false)
  const [notSuitableModal, setNotSuitableModal] = useState(false)
  const selected =
    providers.find((provider) => provider.id === selectedId) || null
  const update = (provider: Provider) =>
    setProviders((current) =>
      current.map((item) => (item.id === provider.id ? provider : item)),
    )
  const now = "11 Sep 2026, 11:42 · Albert Flores"
  const open = (
    provider: Provider,
    backView: "board" | "onboarded" = "board",
  ) => {
    setSelectedId(provider.id)
    setDetailBackView(backView)
    setTab(backView === "onboarded" ? "verified" : "overview")
    setView("detail")
  }

  const sendEmail = () => {
    if (!selected) return
    update({
      ...selected,
      stage: selected.stage === "Discovered" ? "Contacted" : selected.stage,
      last: "Email sent just now",
      next: "Await response",
      activity: [
        ...selected.activity,
        { title: "Initial outreach email sent", detail: now, tone: "blue" },
        ...(selected.stage === "Discovered" ? ProviderPipelineData12 : []),
      ],
    })
    setView("detail")
    setTab("communication")
  }
  const logCall = (outcome: string, description: string) => {
    if (!selected) return
    const positive = outcome === "Positive"
    update({
      ...selected,
      stage: positive
        ? "Engaged"
        : selected.stage === "Discovered"
          ? "Contacted"
          : selected.stage,
      last: `Call logged · ${outcome}`,
      next: positive ? "Send capability form" : "Follow up",
      activity: [
        ...selected.activity,
        {
          title: `Call logged · ${outcome}`,
          detail: `${now} · ${description}`,
          tone: positive ? "green" : "amber",
        },
        {
          title: `Stage changed: ${selected.stage} → ${
            positive ? "Engaged" : "Contacted"
          }`,
          detail: "11 Sep 2026, 11:42 · System",
          tone: "gray",
        },
      ],
    })
    setCallModal(false)
  }
  const sendForm = () => {
    if (!selected) return
    update({
      ...selected,
      stage: "Form Sent",
      last: "Capability form sent just now",
      next: "Await form response",
      activity: [
        ...selected.activity,
        { title: "Capability form sent", detail: now, tone: "blue" },
        {
          title: "Stage changed: Engaged → Form Sent",
          detail: "11 Sep 2026, 11:42 · System",
          tone: "gray",
        },
      ],
    })
    setView("detail")
    setTab("communication")
  }
  const onboard = () => {
    if (!selected?.response) return
    update({
      ...selected,
      stage: "Onboarded",
      area: selected.response["Service areas covered"] || selected.area,
      vehicles:
        selected.response["Vehicle types available"] || selected.vehicles,
      capacity:
        selected.response["Vehicle capacity range"] || selected.capacity,
      last: "Onboarded just now",
      next: "—",
      activity: [
        ...selected.activity,
        { title: "Provider marked Onboarded", detail: now, tone: "green" },
      ],
    })
  }
  const markNotSuitable = (reason: string) => {
    if (!selected) return
    update({
      ...selected,
      stage: "Not Suitable",
      notSuitableReason: reason,
      last: `Not suitable · ${reason}`,
      next: "—",
      activity: [
        ...selected.activity,
        { title: `Marked Not Suitable · ${reason}`, detail: now, tone: "gray" },
      ],
    })
    setNotSuitableModal(false)
  }

  if ((view === "form" || view === "preview") && selected)
    return (
      <CapabilityForm
        provider={selected}
        preview={view === "preview"}
        onBack={() => setView(view === "preview" ? "form" : "detail")}
        onPreview={() => setView("preview")}
        onSend={sendForm}
      />
    )
  if (view === "email" && selected)
    return (
      <ComposeProviderEmail
        provider={selected}
        onBack={() => setView("detail")}
        onSend={sendEmail}
      />
    )
  if (view === "detail" && selected)
    return (
      <ProviderDetail
        provider={selected}
        tab={tab}
        setTab={setTab}
        onBack={() => setView(detailBackView)}
        backLabel={
          detailBackView === "onboarded" ? "Onboarded Providers" : "Pipeline"
        }
        onEmail={() => setView("email")}
        onCall={() => setCallModal(true)}
        onForm={() => setView("form")}
        onOnboard={onboard}
        onNotSuitable={() => setNotSuitableModal(true)}
        onLeadTypeChange={onLeadTypeChange}
      >
        {callModal && (
          <CallModal onClose={() => setCallModal(false)} onSubmit={logCall} />
        )}
        {notSuitableModal && (
          <NotSuitableModal
            onClose={() => setNotSuitableModal(false)}
            onSubmit={markNotSuitable}
          />
        )}
      </ProviderDetail>
    )
  if (view === "onboarded")
    return (
      <OnboardedProviders
        providers={providers.filter(
          (provider) => provider.stage === "Onboarded",
        )}
        onBack={() => setView("board")}
        onOpen={(provider) => open(provider, "onboarded")}
      />
    )
  return (
    <ProviderBoard
      providers={providers}
      onOpen={open}
      onOpenOnboarded={() => setView("onboarded")}
      onLeadTypeChange={onLeadTypeChange}
    />
  )
}
