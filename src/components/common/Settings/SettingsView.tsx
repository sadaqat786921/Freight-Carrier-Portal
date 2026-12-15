import { Modal as P2Modal, Btn as P2Btn } from "@/phase2/ui"
import { useAppSelector } from "@/hooks/store"
import { useSearchParams } from "react-router"
import { notify } from "@/components/ui/Toaster"
import useDataState from "@/hooks/useDataState"
import {
  SettingsData1,
  SettingsData2,
  SettingsData3,
  SettingsData4,
  SettingsData5,
  SettingsData6,
  SettingsData7,
  SettingsData8,
  SettingsData9,
  SettingsData10,
  SettingsData11,
  SettingsData12,
  SettingsData13,
  SettingsData14,
  SettingsData15,
  SettingsData16,
  SettingsData17,
} from "@/mock/Settings"
import cn from "@/utils/cn"
import {
  ArrowLeft as LucideArrowLeft,
  X as LucideX,
  Check as LucideCheck,
  Copy as LucideCopy,
  Plus as LucidePlus,
  ChevronRight as LucideChevronRight,
} from "lucide-react"
import Button from "@/components/ui/Button"
import InputControl from "@/components/ui/InputControl"
import Table from "@/components/ui/Table"
import Text from "@/components/ui/Text"
import useSettingsForm from "@/hooks/useSettingsForm"
import useNavigation from "@/hooks/useNavigation"
import { useState } from "react"
import Pill from "@/components/ui/Badge"
import Field from "@/components/ui/Field"
import DesignInput from "@/components/ui/Input"
import DesignSelect from "@/components/ui/Select"

import Card from "@/components/ui/Card"
import PrimaryBtn from "@/components/ui/PrimaryButton"
import SecondaryBtn from "@/components/ui/SecondaryButton"

import type { SettingsSection } from "@/types/navigation"
import type { User, WizardData, FlowState } from "@/types/Settings"
import { defaultAccess, genPassword } from "@/utils/Settings"
import { ROLE_INFO, ROLE_PRESETS } from "@/mock/Settings"
import RolesGate, { securityLog, useRolesGate } from "@/phase2/RolesGate"
import { Lock } from "lucide-react"
import { AISettings, Automations, DocumentRules, FinancingSettings, PhaseTwoIntegrations } from "@/phase2/pages/SettingsParts"
import SectionIcon from "@/components/common/Settings/SectionIcon"
import Toggle from "@/components/ui/Switch"
import UserAvatar from "@/components/common/Settings/UserAvatar"
import Modal from "@/components/common/Settings/Modal"
import ModalTitle from "@/components/common/Settings/ModalTitle"
import ModalActions from "@/components/common/Settings/ModalActions"
import type { SettingsData } from "@/types/SettingsData"
export default function SettingsView({ data }: {} & { data: SettingsData }) {
  const {
    sections,
    SIDEBAR_SECTIONS,
    ALL_ACCESS,
    SALES_DEFAULT,
    INIT_USERS,
    F,
    heading,
    subtext,
    label,
  } = data

  const settingsForm = useSettingsForm()
  const navigate = useNavigation()
  const [searchParams] = useSearchParams()
  const viewAs = useAppSelector((st) => st.ui.viewAs)
  const roleAccess = ROLE_PRESETS[viewAs] || []
  const partAccess: Record<string, string> = {
    users: "settings-users",
    ai: "settings-ai",
    automations: "settings-automations",
    financing: "settings-financing",
    documents: "settings-documents",
    integrations: "settings-integrations",
    audit: "settings-audit",
  }
  const visibleSections = sections.filter(
    (x) => viewAs === "Admin" || roleAccess.includes(partAccess[x.id] || "__admin_only"),
  )
  const rolesGate = useRolesGate()
  const [activeSection, setActiveSection] = useState<SettingsSection>(
    (visibleSections.find((x) => x.id === searchParams.get("section"))?.id ||
      visibleSections[0]?.id ||
      "users") as SettingsSection,
  )
  const [userQuery, setUserQuery] = useState("")
  const [userRole, setUserRole] = useState("All roles")
  const [userStatus, setUserStatus] = useState("All")
  const [auditQuery, setAuditQuery] = useState("")
  const [auditOpen, setAuditOpen] = useState<{ ts: string; user: string; action: string; detail: string } | null>(null)
  const [lockedUsers, setLockedUsers] = useState<string[]>([])
  const [auditWho, setAuditWho] = useState("Everyone")
  const [exclusions, setExclusions] = useState(SettingsData5)
  const [suppressed, setSuppressed] = useState(SettingsData8)
  const [auditRows, setAuditRows] = useState(SettingsData10)
  const [jobs, setJobs] = useState(SettingsData13)
  const [sourcesState, setSourcesState] = useState(SettingsData6)
  const [inbox, setInbox] = useState<string | null>(null)
  const [ruleType, setRuleType] = useState("Domain")
  const [ruleValue, setRuleValue] = useState("")
  const addAudit = (action: string, detail: string) => {
    const ts = new Date().toLocaleString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
    setAuditRows((rows) => [{ ts, user: "Albert Flores", action, detail }, ...rows])
  }
  const [connectEmailModal, setConnectEmailModal] = useState(false)
  const [addExclusionModal, setAddExclusionModal] = useState(false)
  const [troubleshootModal, setTroubleshootModal] = useState<string | null>(
    null,
  )
  const [usersState, setUsersState] = useDataState<User[]>(INIT_USERS)
  const [flow, setFlow] = useState<FlowState>({ mode: "none" })
  const [scores, setScores] = useState({
    routeMatch: 35,
    industryFit: 30,
    companySize: 20,
    recency: 15,
  })
  const [seqWindows, setSeqWindows] = useState(SettingsData1)
  const [seqSteps, setSeqSteps] = useState(SettingsData2)

  return (
    <div className={cn("flex h-full", "bg-canvas!")}>
      {/* Sub-nav */}
      <aside className={cn("bg-white!", "preserve-131")}>
        <Text className={cn("text-shade-9ca3af!", "preserve-132")}>
          SETTINGS
        </Text>
        {visibleSections.map((s) => {
          const active = activeSection === s.id
          return (
            <Button
              key={s.id}
              onClick={() => setActiveSection(s.id)}
              style={{ fontWeight: active ? 600 : 400 }}
              className={cn(
                active ? "text-brand!" : "text-body!",
                active ? "bg-shade-eef2ff!" : "bg-transparent!",
                "preserve-133",
              )}
            >
              {active && <div className={cn("bg-brand!", "preserve-134")} />}
              {s.label}
              {s.id === "users" && rolesGate.state !== "open" && <Lock size={13} className="ml-auto text-shade-9ca3af" />}
            </Button>
          )
        })}
      </aside>

      {/* Content */}
      <div className="flex-1 overflow-auto p-6">
        {/* ─── USERS ─────────────────────────────────────────────────────── */}
        {activeSection === "users" && (
          <RolesGate>
          <div className={cn("preserve-135")}>
            {/* Page header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <Text className={cn("text-heading!", "preserve-136")}>
                  Users & Roles
                </Text>
                <Text className={cn("text-muted!", "preserve-137")}>
                  Manage who has access to Extria. Accounts are created by an
                  Admin only.
                </Text>
              </div>
              <Button
                onClick={() =>
                  setFlow({
                    mode: "add",
                    step: 1,
                    data: {
                      name: "",
                      role: "Sales & Lead-Gen",
                      email: "",
                      password: "",
                      access: [...SALES_DEFAULT],
                    },
                  })
                }
                className={cn("bg-brand!", "text-white!", "preserve-138")}
              >
                <LucidePlus
                  width="12"
                  height="12"
                  color="white"
                  strokeWidth={1.7}
                />
                Add Team Member
              </Button>
            </div>

            {/* Filters */}
            <div className="mb-3 flex items-center gap-2">
              <input
                value={userQuery}
                onChange={(e) => setUserQuery(e.target.value)}
                placeholder="Search name or email..."
                aria-label="Search users"
                className="h-9 w-64 rounded-lg border border-border bg-white px-3 text-sm outline-none focus:border-brand"
              />
              <select aria-label="Filter by role" value={userRole} onChange={(e) => setUserRole(e.target.value)} className="h-9 rounded-lg border border-border bg-white px-3 text-sm">
                <option>All roles</option>
                {SettingsData15.map((r) => <option key={r}>{r}</option>)}
              </select>
              <select aria-label="Filter by status" value={userStatus} onChange={(e) => setUserStatus(e.target.value)} className="h-9 rounded-lg border border-border bg-white px-3 text-sm">
                <option>All</option>
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </div>
            {/* Table */}
            <div className={cn("bg-white!", "preserve-139")}>
              <Table className={cn("preserve-140")}>
                <colgroup>
                  <col className={cn("preserve-141")} />
                  <col className={cn("preserve-142")} />
                  <col className={cn("preserve-143")} />
                  <col className={cn("preserve-144")} />
                  <col className={cn("preserve-145")} />
                  <col className={cn("preserve-146")} />
                </colgroup>
                <thead>
                  <tr className={cn("preserve-10")}>
                    {SettingsData3.map((h) => (
                      <th
                        key={h}
                        className={cn(
                          "text-shade-9ca3af!",
                          "bg-shade-fafbff!",
                          "preserve-147",
                        )}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {usersState
                    .filter(
                      (u) =>
                        `${u.name} ${u.email}`.toLowerCase().includes(userQuery.toLowerCase()) &&
                        (userRole === "All roles" || u.role === userRole) &&
                        (userStatus === "All" || (userStatus === "Active") === u.active),
                    )
                    .map((u, i) => (
                    <tr
                      key={u.id}
                      style={{
                        borderBottom:
                          i < usersState.length - 1
                            ? "1px solid var(--color-neutral-bg)"
                            : "none",
                        opacity: u.active ? 1 : 0.75,
                      }}
                      className={cn(
                        u.active ? "bg-white!" : "bg-shade-fafafa!",
                      )}
                    >
                      {/* Name + avatar */}
                      <td className={cn("preserve-148")}>
                        <div className={cn("preserve-149")}>
                          <div className={cn("preserve-150")}>
                            <UserAvatar name={u.name} size={30} />
                            {!u.active && (
                              <div
                                className={cn(
                                  "bg-shade-9ca3af!",
                                  "preserve-151",
                                )}
                              />
                            )}
                          </div>
                          <div className={cn("preserve-152")}>
                            <Text
                              className={cn(
                                u.active ? "text-heading!" : "text-muted!",
                                "preserve-153",
                              )}
                            >
                              {u.name}
                            </Text>
                            <span
                              className={cn(
                                u.active
                                  ? "text-success!"
                                  : "text-shade-9ca3af!",
                                "preserve-154",
                              )}
                            >
                              {u.active ? "Active" : "Inactive"}
                            </span>
                          </div>
                        </div>
                      </td>
                      {/* Email */}
                      <td className={cn("preserve-148")}>
                        <Text className={cn("text-muted!", "preserve-155")}>
                          {u.email}
                        </Text>
                      </td>
                      {/* Role badge */}
                      <td className={cn("preserve-148")}>
                        <span
                          className={cn(
                            u.role === "Admin"
                              ? "bg-shade-eef2ff!"
                              : "bg-neutral-bg!",
                            u.role === "Admin" ? "text-brand!" : "text-body!",
                            "preserve-156",
                          )}
                        >
                          {u.role === "Sales & Lead-Gen" ? "Sales" : u.role}
                        </span>
                      </td>
                      {/* Access */}
                      <td className={cn("preserve-148")}>
                        <div className={cn("preserve-157")}>
                          <div className={cn("bg-border!", "preserve-158")}>
                            <div
                              style={{
                                width: `${(u.access.length / SIDEBAR_SECTIONS.length) * 100}%`,
                              }}
                              className={cn(
                                u.access.length === SIDEBAR_SECTIONS.length
                                  ? "bg-success!"
                                  : "bg-brand!",
                                "preserve-159",
                              )}
                            />
                          </div>
                          <span className={cn("text-muted!", "preserve-160")}>
                            {u.access.length}/{SIDEBAR_SECTIONS.length}
                          </span>
                        </div>
                      </td>
                      {/* Status toggle */}
                      <td className={cn("preserve-148")}>
                        <Toggle
                          on={u.active}
                          onChange={() => {
                            if (u.active)
                              setFlow({ mode: "deactivate", userId: u.id })
                            else setFlow({ mode: "reactivate", userId: u.id })
                          }}
                        />
                      </td>
                      {/* Actions */}
                      <td className={cn("preserve-148")}>
                        <div className={cn("preserve-157")}>
                          <Button
                            onClick={() =>
                              setFlow({
                                mode: "edit",
                                userId: u.id,
                                access: [...u.access],
                              })
                            }
                            className={cn(
                              "bg-neutral-bg!",
                              "text-body!",
                              "preserve-161",
                            )}
                          >
                            Edit
                          </Button>
                          {u.id !== 1 &&
                            (u.active ? (
                              <Button
                                onClick={() =>
                                  setFlow({ mode: "deactivate", userId: u.id })
                                }
                                className={cn(
                                  "bg-shade-fef2f2!",
                                  "text-danger!",
                                  "preserve-161",
                                )}
                              >
                                Deactivate
                              </Button>
                            ) : (
                              <Button
                                onClick={() =>
                                  setFlow({ mode: "reactivate", userId: u.id })
                                }
                                className={cn(
                                  "bg-shade-f0fdf4!",
                                  "text-success!",
                                  "preserve-161",
                                )}
                              >
                                Reactivate
                              </Button>
                            ))}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
          </div>
          </RolesGate>
        )}

        {/* EMAIL */}
        {activeSection === "email" && (
          <div>
            <Text style={heading}>Email Inbox Connection</Text>
            <Text style={subtext}>
              Connect your email inbox to enable reply tracking and
              auto-classification.
            </Text>
            <div className={cn("mt-5", "preserve-162")}>
              <Card className="p-6">
                <div className="flex items-center gap-4 mb-5">
                  <div
                    className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center",
                      "bg-neutral-bg!",
                    )}
                  >
                    <LucideArrowLeft
                      width="24"
                      height="24"
                      color="var(--color-muted)"
                      strokeWidth={1.7}
                    />
                  </div>
                  <div>
                    <Text className={cn("text-heading!", "preserve-163")}>
                      Inbox Status
                    </Text>
                    <Pill variant={inbox ? "success" : "danger"} dot>
                      {inbox ? `Connected · ${inbox}` : "Not Connected"}
                    </Pill>
                  </div>
                </div>
                <Text className={cn("text-muted!", "preserve-164")}>
                  Connect your Google or Microsoft inbox to allow Extria to
                  monitor replies, classify them with AI, and trigger automated
                  follow-up logic.
                </Text>
                {inbox ? (
                  <SecondaryBtn
                    onClick={() => {
                      addAudit("Inbox disconnected", inbox)
                      setInbox(null)
                      notify("Inbox disconnected")
                    }}
                  >
                    Disconnect Inbox
                  </SecondaryBtn>
                ) : (
                  <PrimaryBtn onClick={() => setConnectEmailModal(true)}>
                    Connect Inbox
                  </PrimaryBtn>
                )}
              </Card>
            </div>
          </div>
        )}

        {/* SCORING */}
        {activeSection === "scoring" && (
          <div>
            <Text style={heading}>Scoring Weights</Text>
            <Text style={subtext}>
              Adjust how much each factor contributes to the AI qualification
              score.
            </Text>
            <div className="mt-5 grid grid-cols-2 gap-4">
              <Card className="p-6">
                {[
                  {
                    key: "routeMatch",
                    label: "Route Match",
                    value: scores.routeMatch,
                  },
                  {
                    key: "industryFit",
                    label: "Industry Fit",
                    value: scores.industryFit,
                  },
                  {
                    key: "companySize",
                    label: "Company Size",
                    value: scores.companySize,
                  },
                  {
                    key: "recency",
                    label: "Data Recency",
                    value: scores.recency,
                  },
                ].map((f) => (
                  <div key={f.key} className="mb-5 last:mb-0">
                    <div className="flex justify-between mb-2">
                      <Text className={cn("text-body!", "preserve-165")}>
                        {f.label}
                      </Text>
                      <Text className={cn("text-brand!", "preserve-166")}>
                        {f.value}%
                      </Text>
                    </div>
                    <InputControl
                      type="range"
                      min="5"
                      max="60"
                      value={f.value}
                      onChange={(e) =>
                        setScores((prev) => ({
                          ...prev,
                          [f.key]: parseInt(e.target.value),
                        }))
                      }
                      className={cn(
                        "w-full h-1.5 rounded-full appearance-none cursor-pointer",
                        "preserve-167",
                      )}
                      style={{
                        background: `linear-gradient(to right, var(--color-brand) ${((f.value - 5) / 55) * 100}%, var(--color-border) ${((f.value - 5) / 55) * 100}%)`,
                      }}
                    />
                  </div>
                ))}
                <div className={cn("flex justify-between pt-4", "preserve-65")}>
                  <Text className={cn("text-muted!", "preserve-61")}>
                    Total weight
                  </Text>
                  <Text
                    className={cn(
                      scores.routeMatch +
                        scores.industryFit +
                        scores.companySize +
                        scores.recency ===
                        100
                        ? "text-success!"
                        : "text-danger!",
                      "preserve-168",
                    )}
                  >
                    {scores.routeMatch +
                      scores.industryFit +
                      scores.companySize +
                      scores.recency}
                    %
                  </Text>
                </div>
              </Card>
              <Card className="p-6">
                <Text className={cn("text-body!", "preserve-169")}>
                  Example score preview
                </Text>
                <div
                  className={cn(
                    "rounded-[10px] p-4",
                    "bg-shade-f8f9ff!",
                    "preserve-8",
                  )}
                >
                  <Text className={cn("text-shade-9ca3af!", "preserve-170")}>
                    Maersk Line A/S — Rotterdam → Shanghai
                  </Text>
                  {[
                    {
                      label: "Route match",
                      raw: 0.95,
                      weight: scores.routeMatch,
                    },
                    {
                      label: "Industry fit",
                      raw: 0.9,
                      weight: scores.industryFit,
                    },
                    {
                      label: "Company size",
                      raw: 1.0,
                      weight: scores.companySize,
                    },
                    {
                      label: "Data recency",
                      raw: 0.88,
                      weight: scores.recency,
                    },
                  ].map((f) => (
                    <div key={f.label} className="flex items-center gap-2 mb-2">
                      <Text className={cn("text-muted!", "preserve-171")}>
                        {f.label}
                      </Text>
                      <div
                        className={cn(
                          "flex-1 h-1.5 rounded-full",
                          "bg-border!",
                        )}
                      >
                        <div
                          className={cn("h-1.5 rounded-full", "bg-brand!")}
                          style={{ width: `${f.raw * 100}%` }}
                        />
                      </div>
                      <Text className={cn("text-brand!", "preserve-172")}>
                        {Math.round(f.raw * f.weight)}
                      </Text>
                    </div>
                  ))}
                  <div
                    className={cn(
                      "flex justify-between mt-3 pt-3",
                      "preserve-173",
                    )}
                  >
                    <Text className={cn("text-body!", "preserve-165")}>
                      Total
                    </Text>
                    <Text className={cn("text-brand!", "preserve-136")}>
                      {Math.round(
                        0.95 * scores.routeMatch +
                          0.9 * scores.industryFit +
                          1.0 * scores.companySize +
                          0.88 * scores.recency,
                      )}
                    </Text>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* EXCLUSIONS */}
        {activeSection === "exclusions" && (
          <div>
            <div className="flex items-start justify-between mb-5">
              <div>
                <Text style={heading}>Exclusion Rules</Text>
                <Text style={subtext}>
                  Companies or domains matching these rules are never added as
                  leads.
                </Text>
              </div>
              <PrimaryBtn
                onClick={() => setAddExclusionModal(true)}
                icon={<span>+</span>}
              >
                Add Rule
              </PrimaryBtn>
            </div>
            <Card>
              <Table className="w-full">
                <thead>
                  <tr className={cn("preserve-10")}>
                    {SettingsData4.map((h) => (
                      <th
                        key={h}
                        className={cn(
                          "text-left px-5 py-3",
                          "text-body!",
                          "preserve-174",
                        )}
                      >
                        {h.toUpperCase()}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {exclusions.map((r, i) => (
                    <tr
                      key={i}
                      style={{
                        borderBottom:
                          i < 2
                            ? "1px solid var(--color-shade-f9fafb)"
                            : "none",
                      }}
                    >
                      <td className="px-5 py-4">
                        <Pill variant="neutral">{r.type}</Pill>
                      </td>
                      <td
                        className={cn(
                          "px-5 py-4",
                          "text-body!",
                          "preserve-175",
                        )}
                      >
                        {r.value}
                      </td>
                      <td
                        className={cn(
                          "px-5 py-4",
                          "text-shade-9ca3af!",
                          "preserve-16",
                        )}
                      >
                        {r.added}
                      </td>
                      <td
                        className={cn(
                          "px-5 py-4",
                          "text-muted!",
                          "preserve-61",
                        )}
                      >
                        {r.by}
                      </td>
                      <td className="px-5 py-4">
                        <Button
                          onClick={() => {
                            setExclusions((rows) => rows.filter((x) => x !== r))
                            addAudit("Exclusion rule removed", `${r.type}: ${r.value}`)
                            notify("Rule removed")
                          }}
                          className={cn("text-danger!", "preserve-176")}
                        >
                          Remove
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card>
          </div>
        )}

        {/* INTEGRATIONS */}
        {activeSection === "integrations" && (
          <div>
            <Text style={heading}>Data Sources & Integrations</Text>
            <Text style={subtext}>
              Connected data sources used for lead enrichment and qualification.
            </Text>
            <div className="flex flex-col gap-3 mt-5">
              {sourcesState.map((source) => (
                <Card key={source.name} className="p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className={cn(
                          "w-2.5 h-2.5 rounded-full",
                          source.status === "healthy"
                            ? "bg-success!"
                            : "bg-danger!",
                        )}
                      />
                      <div>
                        <Text className={cn("text-heading!", "preserve-177")}>
                          {source.name}
                        </Text>
                        <Text
                          className={cn("text-shade-9ca3af!", "preserve-178")}
                        >
                          Last sync: {source.lastSync}
                        </Text>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Pill
                        variant={
                          source.status === "healthy" ? "success" : "danger"
                        }
                      >
                        {source.status === "healthy" ? "Connected" : "Error"}
                      </Pill>
                      {source.status === "unhealthy" && (
                        <Button
                          onClick={() => setTroubleshootModal(source.name)}
                          className={cn(
                            "bg-danger-bg!",
                            "text-danger!",
                            "preserve-179",
                          )}
                        >
                          Troubleshoot
                        </Button>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {activeSection === "integrations" && <PhaseTwoIntegrations />}
        {activeSection === "ai" && <AISettings />}
        {activeSection === "automations" && <Automations />}
        {activeSection === "financing" && <FinancingSettings />}
        {activeSection === "documents" && <DocumentRules />}

        {/* SUPPRESSION */}
        {activeSection === "suppression" && (
          <div>
            <Text style={heading}>Suppression List</Text>
            <Text style={subtext}>
              Contacts permanently suppressed from outreach.
            </Text>
            <Card className="mt-5">
              <div className={cn("px-5 py-4", "preserve-10")}>
                <div
                  className={cn(
                    "flex items-center gap-[10px]",
                    "bg-neutral-bg!",
                    "preserve-180",
                  )}
                >
                  <LucideArrowLeft
                    width="14"
                    height="14"
                    strokeWidth={1.7}
                    className={cn("text-shade-9ca3af!", "preserve-69")}
                  />
                  <InputControl
                    placeholder="Search..."
                    className={cn(
                      "flex-1 min-w-0 outline-none bg-transparent",
                      "text-heading!",
                      "preserve-70",
                    )}
                  />
                </div>
              </div>
              <Table className="w-full">
                <thead>
                  <tr className={cn("preserve-10")}>
                    {SettingsData7.map((h) => (
                      <th
                        key={h}
                        className={cn(
                          "text-left px-5 py-3",
                          "text-body!",
                          "preserve-174",
                        )}
                      >
                        {h.toUpperCase()}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {suppressed.map((c, i) => (
                    <tr
                      key={i}
                      style={{
                        borderBottom:
                          i < 2
                            ? "1px solid var(--color-shade-f9fafb)"
                            : "none",
                      }}
                    >
                      <td className="px-5 py-4">
                        <Text className={cn("text-heading!", "preserve-177")}>
                          {c.name}
                        </Text>
                        <Text
                          className={cn("text-shade-9ca3af!", "preserve-178")}
                        >
                          {c.company}
                        </Text>
                      </td>
                      <td
                        className={cn(
                          "px-5 py-4",
                          "text-muted!",
                          "preserve-181",
                        )}
                      >
                        {c.email}
                      </td>
                      <td className="px-5 py-4">
                        <Pill
                          variant={
                            c.reason === "Unsubscribed"
                              ? "warning"
                              : c.reason === "Bounced"
                                ? "neutral"
                                : "danger"
                          }
                        >
                          {c.reason}
                        </Pill>
                      </td>
                      <td
                        className={cn(
                          "px-5 py-4",
                          "text-shade-9ca3af!",
                          "preserve-16",
                        )}
                      >
                        {c.date}
                      </td>
                      <td className="px-5 py-4">
                        <Button
                          onClick={() => {
                            setSuppressed((rows) => rows.filter((x) => x !== c))
                            addAudit("Removed from suppression list", `${c.name} · ${c.email}`)
                            notify(`${c.name} can be contacted again`)
                          }}
                          className={cn("text-danger!", "preserve-176")}
                        >
                          Remove
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card>
          </div>
        )}

        {/* AUDIT */}
        {activeSection === "audit" && (
          <div>
            <Text style={heading}>Audit Log</Text>
            <Text style={subtext}>Every action by people and by the AI. Entries can never be edited or deleted.</Text>
            <div className="mt-5 flex items-center gap-2">
              <input
                value={auditQuery}
                onChange={(e) => setAuditQuery(e.target.value)}
                placeholder="Search, e.g. payout, lead, Maria..."
                aria-label="Search the audit log"
                className="h-9 w-72 rounded-lg border border-border bg-white px-3 text-sm outline-none focus:border-brand"
              />
              <select aria-label="Filter by who" value={auditWho} onChange={(e) => setAuditWho(e.target.value)} className="h-9 rounded-lg border border-border bg-white px-3 text-sm">
                <option>Everyone</option>
                <option>People</option>
                <option>AI Helper</option>
                <option>AI suggested, person changed</option>
              </select>
              <button
                onClick={() => notify("Audit Log exported: audit_log.xlsx")}
                className="ml-auto h-9 rounded-lg border border-border bg-white px-4 text-sm font-semibold text-body hover:border-brand hover:text-brand"
              >
                Export
              </button>
            </div>
            <Card className="mt-3">
              <Table className="w-full">
                <thead>
                  <tr className={cn("preserve-10")}>
                    {SettingsData9.map((h) => (
                      <th
                        key={h}
                        className={cn(
                          "text-left px-5 py-3",
                          "text-body!",
                          "preserve-174",
                        )}
                      >
                        {h.toUpperCase()}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ...securityLog,
                    { ts: "Dec 10, 2026 11:20", user: "Raúl Campos", action: "Changed AI suggestion", detail: "AI suggested Iberia Express Cargo · Raúl chose Lyon Rapide Transport · Reason: customer asked for this carrier", ai: true },
                    { ts: "Dec 10, 2026 10:48", user: "Elena Ruiz", action: "Changed AI suggestion", detail: "AI suggested backup van 7310 HJP · Elena chose GH-588-KL · Reason: arrives 30 min sooner", ai: true },
                    { ts: "Dec 10, 2026 09:05", user: "Sofia Marin", action: "Edited AI message", detail: "AI draft to Valencia Fresh Foods · Sofia removed the new arrival time before sending", ai: true },
                    { ts: "Dec 10, 2026 08:31", user: "David Klein", action: "Financed with Transcash", detail: "AI suggested paying from the EXTRIA balance · David chose Transcash · EX-24078", ai: true },
                    ...auditRows,
                    { ts: "Sep 8, 2026 12:50", user: "AI Helper", action: "Reply classified", detail: "Henrik Sørensen → Interested (96%)" },
                    { ts: "Sep 8, 2026 09:12", user: "AI Helper", action: "Carrier ranked", detail: "EX-24083 · 3 carriers suggested" },
                    { ts: "Sep 8, 2026 03:41", user: "James Okafor", action: "Login from a new country", detail: "Lagos, Nigeria · new device · 2 wrong codes first" },
                    { ts: "Sep 7, 2026 18:02", user: "Sofia Marin", action: "Payout approved", detail: "EX-23977 · Iberia Express Cargo · €1,330" },
                  ]
                    .filter(
                      (r) =>
                        `${r.user} ${r.action} ${r.detail}`.toLowerCase().includes(auditQuery.toLowerCase()) &&
                        (auditWho === "Everyone" || (auditWho === "AI suggested, person changed" ? "ai" in r && r.ai : (auditWho === "AI Helper") === (r.user === "AI Helper"))),
                    )
                    .map((row, i) => (
                    <tr
                      key={i}
                      onClick={() => setAuditOpen(row)}
                      className="cursor-pointer hover:bg-shade-f9fafb"
                      style={{
                        borderBottom:
                          i < 5
                            ? "1px solid var(--color-shade-f9fafb)"
                            : "none",
                      }}
                    >
                      <td
                        className={cn(
                          "px-5 py-4",
                          "text-shade-9ca3af!",
                          "preserve-182",
                        )}
                      >
                        {row.ts}
                      </td>
                      <td
                        className={cn("px-5 py-4", "text-body!", "preserve-61")}
                      >
                        {row.user}
                      </td>
                      <td className="px-5 py-4">
                        <Pill variant="neutral">{row.action}</Pill>
                      </td>
                      <td
                        className={cn(
                          "px-5 py-4",
                          "text-muted!",
                          "preserve-61",
                        )}
                      >
                        {row.detail}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card>
            <Text className="mt-2 text-xs text-muted">Click any line to see who, when, and what changed. Entries can never be edited or deleted.</Text>
            {auditOpen && (
              <P2Modal
                title={auditOpen.action}
                sub={`${auditOpen.user} · ${auditOpen.ts}`}
                width={540}
                onClose={() => setAuditOpen(null)}
                footer={
                  <>
                    {auditOpen.user !== "AI Helper" && auditOpen.user !== "Albert Flores" && (
                      lockedUsers.includes(auditOpen.user) ? (
                        <P2Btn kind="outline" onClick={() => { setLockedUsers((u) => u.filter((x) => x !== auditOpen.user)); addAudit("Account unlocked", auditOpen.user); notify(`${auditOpen.user} can log in again`) }}>Unlock Account</P2Btn>
                      ) : (
                        <P2Btn kind="danger" onClick={() => { setLockedUsers((u) => [...u, auditOpen.user]); addAudit("Account locked", `${auditOpen.user} · after review of "${auditOpen.action}"`); notify(`${auditOpen.user} is locked out. The Admin has been told.`) }}>Lock Account</P2Btn>
                      )
                    )}
                    <P2Btn onClick={() => setAuditOpen(null)}>Close</P2Btn>
                  </>
                }
              >
                <div className="flex flex-col gap-3 text-sm">
                  <div className="grid grid-cols-2 gap-3">
                    {[["Who", auditOpen.user + (lockedUsers.includes(auditOpen.user) ? " · locked" : "")], ["When", auditOpen.ts], ["Type of change", auditOpen.action], ["Where", auditOpen.user === "AI Helper" ? "AI helper (automatic)" : "EXTRIA web platform"]].map(([k, v]) => (
                      <div key={k}><div className="text-xs font-semibold uppercase text-muted">{k}</div><div className="mt-0.5 font-semibold text-heading">{v}</div></div>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-danger-bg/60 p-3"><div className="text-xs font-bold text-danger">BEFORE</div><div className="mt-1 text-body">{/approved|paid/i.test(auditOpen.action) ? "Ready to approve" : /removed|deactivated|locked/i.test(auditOpen.action) ? "Active" : /login/i.test(auditOpen.action) ? "Usual country: Spain" : "—"}</div></div>
                    <div className="rounded-xl bg-success-bg/60 p-3"><div className="text-xs font-bold text-success">AFTER</div><div className="mt-1 text-body">{auditOpen.detail}</div></div>
                  </div>
                  <div className="rounded-lg bg-neutral-bg px-3 py-2 text-xs text-muted">This entry is permanent. Nobody, including the Admin, can edit or delete it.</div>
                </div>
              </P2Modal>
            )}
          </div>
        )}

        {/* EMAIL SEQUENCE */}
        {activeSection === "sequence" && (
          <div>
            <Text style={heading}>Email Sequence</Text>
            <Text style={subtext}>
              Configure the default follow-up sequence applied to each
              opportunity. Changes apply to new sequences only — active ones are
              unaffected.
            </Text>

            <div className={cn("mt-5 grid grid-cols-2 gap-4", "preserve-183")}>
              {/* Steps */}
              <Card className="p-6">
                <Text className={cn("text-body!", "preserve-184")}>
                  SEQUENCE STEPS
                </Text>
                <div className="flex flex-col gap-0">
                  {seqSteps.map((step, i) => (
                    <div key={i} className="flex gap-3">
                      <div className="flex flex-col items-center">
                        <div
                          className={cn(
                            "w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0",
                            "bg-brand-light!",
                            "text-brand!",
                            "preserve-1",
                          )}
                        >
                          {i + 1}
                        </div>
                        {i < seqSteps.length - 1 && (
                          <div
                            className={cn(
                              "w-px flex-1 my-1",
                              "bg-border!",
                              "preserve-185",
                            )}
                          />
                        )}
                      </div>
                      <div className="flex-1 pb-4 pt-0.5">
                        <div
                          className={cn(
                            "rounded-xl p-3",
                            "bg-shade-f8f9ff!",
                            "preserve-36",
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
                              {step.label}
                            </Text>
                            <div className="flex items-center gap-1.5">
                              <span
                                className={cn(
                                  "text-xs font-semibold px-2 py-0.5 rounded-full",
                                  "bg-shade-eef2ff!",
                                  "text-brand!",
                                  "preserve-1",
                                )}
                              >
                                Day {step.day}
                              </span>
                            </div>
                          </div>
                          <Text
                            className={cn(
                              "text-xs",
                              "text-shade-9ca3af!",
                              "preserve-1",
                            )}
                          >
                            {step.subject}
                          </Text>
                          {i > 0 && (
                            <div
                              className={cn(
                                "flex items-center gap-2 mt-2 pt-2",
                                "preserve-102",
                              )}
                            >
                              <span
                                className={cn(
                                  "text-xs",
                                  "text-muted!",
                                  "preserve-1",
                                )}
                              >
                                Send after day:
                              </span>
                              <InputControl
                                type="number"
                                min={i === 1 ? 1 : seqSteps[i - 1].day + 1}
                                max={30}
                                value={step.day}
                                onChange={(e) =>
                                  setSeqSteps((prev) =>
                                    prev.map((s, idx) =>
                                      idx === i
                                        ? {
                                            ...s,
                                            day:
                                              parseInt(e.target.value) || s.day,
                                          }
                                        : s,
                                    ),
                                  )
                                }
                                className={cn(
                                  "w-14 text-center text-xs font-bold rounded-lg px-2 py-1 outline-none",
                                  "bg-white!",
                                  "text-brand!",
                                  "preserve-7",
                                )}
                              />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Rules */}
              <div className="flex flex-col gap-4">
                <Card className="p-5">
                  <Text className={cn("text-body!", "preserve-186")}>
                    AUTO-STOP RULES
                  </Text>
                  <Text className={cn("text-muted!", "preserve-187")}>
                    Sending halts immediately for a contact when any of the
                    following occur:
                  </Text>
                  {SettingsData11.map((rule) => (
                    <div key={rule} className="flex items-center gap-2 py-1.5">
                      <div
                        className={cn(
                          "w-4 h-4 rounded-full flex items-center justify-center shrink-0",
                          "bg-success-bg!",
                        )}
                      >
                        <LucideArrowLeft
                          width="8"
                          height="8"
                          color="var(--color-success)"
                          strokeWidth={1.7}
                        />
                      </div>
                      <Text className={cn("text-body!", "preserve-16")}>
                        {rule}
                      </Text>
                    </div>
                  ))}
                  <div
                    className={cn(
                      "mt-3 rounded-lg p-3",
                      "bg-shade-f0fdf4!",
                      "preserve-3",
                    )}
                  >
                    <Text className={cn("text-success!", "preserve-62")}>
                      These rules are always on and cannot be disabled.
                    </Text>
                  </div>
                </Card>

                <Card className="p-5">
                  <Text className={cn("text-body!", "preserve-186")}>
                    SENDING WINDOW
                  </Text>
                  <div className="flex flex-col gap-3">
                    {SettingsData12.map((optLabel, idx) => (
                      <div
                        key={optLabel}
                        className="flex items-center justify-between"
                      >
                        <Text className={cn("text-body!", "preserve-16")}>
                          {optLabel}
                        </Text>
                        <Button
                          onClick={() =>
                            setSeqWindows((prev) =>
                              prev.map((v, i) => (i === idx ? !v : v)),
                            )
                          }
                          className={cn(
                            "relative rounded-full shrink-0",
                            seqWindows[idx] ? "bg-brand!" : "bg-shade-d1d5db!",
                            "preserve-188",
                          )}
                        >
                          <div
                            className={cn(
                              "absolute top-0.5 w-4 h-4 rounded-full",
                              "bg-white!",
                              "preserve-189",
                            )}
                            style={{ left: seqWindows[idx] ? 18 : 2 }}
                          />
                        </Button>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </div>

            <div className="mt-4">
              <PrimaryBtn
                onClick={() => {
                  addAudit("Email sequence updated", seqSteps.map((x) => `Day ${x.day}`).join(", "))
                  notify("Sequence settings saved. New sequences will use them.")
                }}
              >
                Save Sequence Settings
              </PrimaryBtn>
            </div>
          </div>
        )}

        {/* WORKFLOWS */}
        {activeSection === "workflows" && (
          <div>
            <Button
              type="button"
              className="block text-left"
              style={heading}
              onClick={() => navigate("automation")}
            >
              Workflow Monitoring
            </Button>
            <div className="flex flex-col gap-3 mt-5">
              {jobs.map((job, i) => (
                <Card key={i} className="p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-2.5 h-2.5 rounded-full"
                        style={{
                          background:
                            job.status === "running"
                              ? "var(--color-success)"
                              : job.status === "failed"
                                ? "var(--color-danger)"
                                : "var(--color-warning)",
                        }}
                      />
                      <div>
                        <Text className={cn("text-heading!", "preserve-177")}>
                          {job.name}
                        </Text>
                        <Text
                          className={cn("text-shade-9ca3af!", "preserve-178")}
                        >
                          {job.info} · Last run: {job.lastRun}
                        </Text>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Pill
                        variant={
                          job.status === "running"
                            ? "success"
                            : job.status === "failed"
                              ? "danger"
                              : "warning"
                        }
                      >
                        {job.status.charAt(0).toUpperCase() +
                          job.status.slice(1)}
                      </Pill>
                      {job.status === "failed" && (
                        <Button
                          onClick={() => {
                            setJobs((all) =>
                              all.map((x) =>
                                x === job
                                  ? { ...x, status: "running", lastRun: "just now", info: "Restarted by Albert Flores" }
                                  : x,
                              ),
                            )
                            addAudit("Workflow restarted", job.name)
                            notify(`${job.name} restarted`)
                          }}
                          className={cn(
                            "bg-danger-bg!",
                            "text-danger!",
                            "preserve-179",
                          )}
                        >
                          Retry
                        </Button>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ── ADD TEAM MEMBER WIZARD ─────────────────────────────────────── */}
      {flow.mode === "add" &&
        (() => {
          const { step, data } = flow
          const setData = (patch: Partial<WizardData>) =>
            setFlow((f) =>
              f.mode === "add" ? { ...f, data: { ...f.data, ...patch } } : f,
            )
          const goStep = (s: 1 | 2 | 3 | 4) =>
            setFlow((f) => (f.mode === "add" ? { ...f, step: s } : f))
          const canContinue =
            step === 1
              ? data.name.trim().length > 0
              : step === 2
                ? data.email.trim().length > 0 &&
                  data.password.trim().length > 0
                : true

          const handleCreate = () => {
            const newUser: User = {
              id: Date.now(),
              name: data.name,
              email: data.email,
              role: data.role,
              active: true,
              access: [...data.access],
            }
            setUsersState((prev) => [...prev, newUser])
              addAudit("User created", `${newUser.name} · ${newUser.role}`)
            setFlow({ mode: "success", user: newUser })
          }

          const STEP_LABELS = SettingsData14

          return (
            <div
              className={cn("fixed inset-0 z-50 flex flex-col", "bg-canvas!")}
            >
              {/* Top bar */}
              <div
                className={cn(
                  "shrink-0 px-8 py-4 flex items-center justify-between",
                  "bg-white!",
                  "preserve-5",
                )}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      "w-8 h-8 rounded-lg flex items-center justify-center",
                      "bg-shade-eef2ff!",
                    )}
                  >
                    <LucideArrowLeft
                      width="16"
                      height="16"
                      color="var(--color-brand)"
                      strokeWidth={1.7}
                    />
                  </div>
                  <Text className={cn("text-heading!", "preserve-17")}>
                    Add Team Member
                  </Text>
                </div>
                <Button
                  onClick={() => setFlow({ mode: "none" })}
                  className={cn(
                    "w-8 h-8 flex items-center justify-center rounded-lg",
                    "bg-neutral-bg!",
                    "text-muted!",
                    "preserve-190",
                  )}
                >
                  <LucideX width="14" height="14" strokeWidth={1.7} />
                </Button>
              </div>

              {/* Progress stepper */}
              <div className={cn("bg-white!", "preserve-191")}>
                <div className={cn("preserve-192")}>
                  {STEP_LABELS.map((label, i) => {
                    const idx = i + 1
                    const done = step > idx
                    const active = step === idx
                    return (
                      <div
                        key={label}
                        style={{
                          flex: i < STEP_LABELS.length - 1 ? 1 : "none",
                        }}
                        className={cn("preserve-193")}
                      >
                        <div className={cn("preserve-194")}>
                          <div
                            className={cn(
                              done || active ? "bg-brand!" : "bg-neutral-bg!",
                              "preserve-195",
                            )}
                          >
                            {done ? (
                              <LucideCheck
                                width="11"
                                height="11"
                                color="white"
                                strokeWidth={1.7}
                              />
                            ) : (
                              <span
                                className={cn(
                                  active ? "text-white!" : "text-shade-9ca3af!",
                                  "preserve-196",
                                )}
                              >
                                {idx}
                              </span>
                            )}
                          </div>
                          <span
                            style={{
                              fontWeight: active ? 700 : done ? 500 : 400,
                              color: active
                                ? "var(--color-heading)"
                                : done
                                  ? "var(--color-brand)"
                                  : "var(--color-shade-9ca3af)",
                            }}
                            className={cn("preserve-197")}
                          >
                            {label}
                          </span>
                        </div>
                        {i < STEP_LABELS.length - 1 && (
                          <div
                            className={cn(
                              step > idx ? "bg-brand!" : "bg-border!",
                              "preserve-198",
                            )}
                          />
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Step content */}
              <div className="flex-1 overflow-auto flex items-start justify-center px-8 py-8">
                <div className={cn("preserve-199")}>
                  {/* Step 1 — Basic Information */}
                  {step === 1 && (
                    <div
                      className={cn(
                        "rounded-2xl p-8",
                        "bg-white!",
                        "preserve-200",
                      )}
                    >
                      <Text className={cn("text-heading!", "preserve-201")}>
                        Basic Information
                      </Text>
                      <Text className={cn("text-muted!", "preserve-31")}>
                        Who are you adding to the team?
                      </Text>

                      <div className="flex flex-col gap-5">
                        <div>
                          <Text className={cn("text-body!", "preserve-202")}>
                            FULL NAME
                          </Text>
                          <InputControl
                            type="text"
                            value={data.name}
                            onChange={(e) => setData({ name: e.target.value })}
                            placeholder="e.g. Sophie Bertrand"
                            className={cn(
                              "w-full px-4 py-3 rounded-xl outline-none text-sm",
                              "text-heading!",
                              "bg-shade-fafbff!",
                              "preserve-7",
                            )}
                            onFocus={(e) =>
                              ((e.currentTarget as HTMLElement).style.borderColor =
                                "var(--color-brand)")
                            }
                            onBlur={(e) =>
                              ((e.currentTarget as HTMLElement).style.borderColor =
                                "var(--color-border)")
                            }
                          />
                        </div>

                        <div>
                          <Text className={cn("text-body!", "preserve-202")}>
                            ROLE PRESET
                          </Text>
                          <Text
                            className={cn("text-shade-9ca3af!", "preserve-170")}
                          >
                            This pre-fills sidebar access in step 3. You can
                            still adjust every section individually.
                          </Text>
                          <div className="grid grid-cols-3 gap-3">
                            {SettingsData15.map((role) => {
                              const isActive = data.role === role
                              return (
                                <Button
                                  key={role}
                                  onClick={() =>
                                    setData({
                                      role,
                                      access: defaultAccess(role),
                                    })
                                  }
                                  className={cn(
                                    "rounded-xl p-4 text-left transition-all",
                                    isActive ? "bg-shade-eef2ff!" : "bg-white!",
                                    "preserve-203",
                                  )}
                                  style={{
                                    border: `2px solid ${
                                      isActive
                                        ? "var(--color-brand)"
                                        : "var(--color-border)"
                                    }`,
                                  }}
                                >
                                  <div className="flex items-center justify-between mb-2">
                                    <Text
                                      className={cn(
                                        isActive ? "text-brand!" : "text-body!",
                                        "preserve-168",
                                      )}
                                    >
                                      {role}
                                    </Text>
                                    <div
                                      className={cn(
                                        "w-4 h-4 rounded-full flex items-center justify-center",
                                        isActive
                                          ? "bg-brand!"
                                          : "bg-transparent!",
                                      )}
                                      style={{
                                        border: `2px solid ${
                                          isActive
                                            ? "var(--color-brand)"
                                            : "var(--color-shade-d1d5db)"
                                        }`,
                                      }}
                                    >
                                      {isActive && (
                                        <div
                                          className={cn(
                                            "w-1.5 h-1.5 rounded-full",
                                            "bg-white!",
                                          )}
                                        />
                                      )}
                                    </div>
                                  </div>
                                  <Text
                                    className={cn(
                                      "text-shade-9ca3af!",
                                      "preserve-62",
                                    )}
                                  >
                                    {ROLE_INFO[role].group} ·{" "}
                                    {ROLE_PRESETS[role].length}/
                                    {SIDEBAR_SECTIONS.length} sections
                                  </Text>
                                </Button>
                              )
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 2 — Login Details */}
                  {step === 2 && (
                    <div
                      className={cn(
                        "rounded-2xl p-8",
                        "bg-white!",
                        "preserve-200",
                      )}
                    >
                      <Text className={cn("text-heading!", "preserve-201")}>
                        Login Details
                      </Text>
                      <Text className={cn("text-muted!", "preserve-31")}>
                        Set the credentials {data.name || "this user"} will use
                        to log in.
                      </Text>

                      <div className="flex flex-col gap-5">
                        <div>
                          <Text className={cn("text-body!", "preserve-202")}>
                            EMAIL ADDRESS
                          </Text>
                          <InputControl
                            type="email"
                            value={data.email}
                            onChange={(e) => setData({ email: e.target.value })}
                            placeholder="e.g. sophie@extria.com"
                            className={cn(
                              "w-full px-4 py-3 rounded-xl outline-none text-sm",
                              "text-heading!",
                              "bg-shade-fafbff!",
                              "preserve-7",
                            )}
                            onFocus={(e) =>
                              ((e.currentTarget as HTMLElement).style.borderColor =
                                "var(--color-brand)")
                            }
                            onBlur={(e) =>
                              ((e.currentTarget as HTMLElement).style.borderColor =
                                "var(--color-border)")
                            }
                          />
                        </div>

                        <div>
                          <Text className={cn("text-body!", "preserve-202")}>
                            PASSWORD
                          </Text>
                          <div className="flex gap-2 mb-3">
                            <div className="flex-1 relative">
                              <InputControl
                                type="text"
                                value={data.password}
                                onChange={(e) =>
                                  setData({ password: e.target.value })
                                }
                                placeholder="Type or generate a password"
                                className={cn(
                                  "w-full px-4 py-3 rounded-xl outline-none text-sm",
                                  "text-heading!",
                                  "bg-shade-fafbff!",
                                  "preserve-204",
                                )}
                                style={{
                                  letterSpacing: data.password
                                    ? "0.06em"
                                    : "normal",
                                }}
                                onFocus={(e) =>
                                  ((e.currentTarget as HTMLElement).style.borderColor =
                                    "var(--color-brand)")
                                }
                                onBlur={(e) =>
                                  ((e.currentTarget as HTMLElement).style.borderColor =
                                    "var(--color-border)")
                                }
                              />
                            </div>
                            {data.password && (
                              <Button
                                onClick={() => {
                                  navigator.clipboard?.writeText(data.password)
                                }}
                                className={cn(
                                  "px-3 rounded-xl flex items-center gap-1.5 text-xs font-semibold",
                                  "bg-neutral-bg!",
                                  "text-body!",
                                  "preserve-205",
                                )}
                              >
                                <LucideCopy
                                  width="12"
                                  height="12"
                                  strokeWidth={1.7}
                                />
                                Copy
                              </Button>
                            )}
                          </div>
                          <Button
                            onClick={() => setData({ password: genPassword() })}
                            className={cn(
                              "flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold",
                              "bg-shade-eef2ff!",
                              "text-brand!",
                              "preserve-206",
                            )}
                          >
                            <LucideArrowLeft
                              width="13"
                              height="13"
                              strokeWidth={1.7}
                            />
                            Generate Secure Password
                          </Button>

                          <div
                            className={cn(
                              "mt-4 rounded-xl p-3.5 flex items-start gap-2.5",
                              "bg-shade-f0f6ff!",
                              "preserve-207",
                            )}
                          >
                            <LucideArrowLeft
                              width="14"
                              height="14"
                              className="shrink-0 mt-0.5"
                              color="var(--color-brand)"
                              strokeWidth={1.7}
                            />
                            <Text
                              className={cn(
                                "text-shade-1d4ed8!",
                                "preserve-208",
                              )}
                            >
                              Share these login details with{" "}
                              <strong>{data.name || "this user"}</strong>{" "}
                              directly — they'll use this email and password to
                              sign in.
                            </Text>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 3 — Sidebar Access */}
                  {step === 3 && (
                    <div
                      className={cn(
                        "rounded-2xl overflow-hidden",
                        "bg-white!",
                        "preserve-200",
                      )}
                    >
                      <div className="px-8 pt-8 pb-5">
                        <Text className={cn("text-heading!", "preserve-201")}>
                          Sidebar Access
                        </Text>
                        <Text className={cn("text-muted!", "preserve-209")}>
                          Choose which sections {data.name || "this user"} can
                          see. A disabled section won't appear in their sidebar
                          at all.
                        </Text>
                      </div>

                      {/* Controls bar */}
                      <div
                        className={cn(
                          "flex items-center justify-between px-8 py-3",
                          "bg-shade-fafbff!",
                          "preserve-210",
                        )}
                      >
                        <Text className={cn("text-body!", "preserve-211")}>
                          <span className={cn("text-brand!")}>
                            {data.access.length}
                          </span>
                          <span className={cn("text-shade-9ca3af!")}>
                            {" "}
                            / {SIDEBAR_SECTIONS.length} sections enabled
                          </span>
                        </Text>
                        <div className="flex items-center gap-3">
                          <Button
                            onClick={() => setData({ access: [...ALL_ACCESS] })}
                            className={cn("text-brand!", "preserve-212")}
                          >
                            Enable All
                          </Button>
                          <span className={cn("text-border!")}>|</span>
                          <Button
                            onClick={() => setData({ access: [] })}
                            className={cn("text-shade-9ca3af!", "preserve-212")}
                          >
                            Clear All
                          </Button>
                        </div>
                      </div>

                      {/* Section rows */}
                      <div>
                        {SIDEBAR_SECTIONS.map((sec, i) => {
                          const on = data.access.includes(sec.id)
                          return (
                            <div
                              key={sec.id}
                              className="flex items-center gap-4 px-8 py-4"
                              style={{
                                borderBottom:
                                  i < SIDEBAR_SECTIONS.length - 1
                                    ? "1px solid var(--color-shade-f9fafb)"
                                    : "none",
                              }}
                            >
                              <div
                                className={cn(
                                  "w-8 h-8 rounded-lg flex items-center justify-center shrink-0",
                                  on ? "bg-shade-eef2ff!" : "bg-neutral-bg!",
                                  on ? "text-brand!" : "text-shade-9ca3af!",
                                  "preserve-213",
                                )}
                              >
                                <SectionIcon id={sec.id} />
                              </div>
                              <div className="flex-1 min-w-0">
                                <Text
                                  className={cn(
                                    on ? "text-heading!" : "text-shade-9ca3af!",
                                    "preserve-214",
                                  )}
                                >
                                  {sec.label}
                                </Text>
                                <Text
                                  className={cn(
                                    "text-shade-9ca3af!",
                                    "preserve-178",
                                  )}
                                >
                                  {sec.desc}
                                </Text>
                              </div>
                              <Toggle
                                on={on}
                                onChange={(v) =>
                                  setData({
                                    access: v
                                      ? [...data.access, sec.id]
                                      : data.access.filter((x) => x !== sec.id),
                                  })
                                }
                              />
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  )}

                  {/* Step 4 — Review & Create */}
                  {step === 4 && (
                    <div
                      className={cn(
                        "rounded-2xl p-8",
                        "bg-white!",
                        "preserve-200",
                      )}
                    >
                      <Text className={cn("text-heading!", "preserve-201")}>
                        Review & Create
                      </Text>
                      <Text className={cn("text-muted!", "preserve-215")}>
                        Confirm everything looks right before creating the
                        account.
                      </Text>

                      <div
                        className={cn(
                          "rounded-xl overflow-hidden",
                          "preserve-36",
                        )}
                      >
                        {[
                          { label: "Full Name", value: data.name || "—" },
                          { label: "Email", value: data.email || "—" },
                          { label: "Role", value: data.role },
                          {
                            label: "Password",
                            value: data.password ? "••••••••••••••" : "—",
                          },
                        ].map((row, i) => (
                          <div
                            key={row.label}
                            className={cn(
                              "flex items-center px-5 py-3.5",
                              i % 2 === 0 ? "bg-white!" : "bg-shade-fafbff!",
                            )}
                            style={{
                              borderBottom:
                                i < 3
                                  ? "1px solid var(--color-neutral-bg)"
                                  : "none",
                            }}
                          >
                            <Text
                              className={cn(
                                "text-shade-9ca3af!",
                                "preserve-216",
                              )}
                            >
                              {row.label}
                            </Text>
                            <Text className={cn("text-body!", "preserve-217")}>
                              {row.value}
                            </Text>
                          </div>
                        ))}
                      </div>

                      {/* Access chips */}
                      <div className="mt-5">
                        <Text className={cn("text-body!", "preserve-218")}>
                          SIDEBAR ACCESS
                        </Text>
                        <div className="flex flex-wrap gap-2">
                          {SIDEBAR_SECTIONS.map((sec) => {
                            const on = data.access.includes(sec.id)
                            return (
                              <div
                                key={sec.id}
                                className={cn(
                                  "flex items-center gap-1.5 px-3 py-1.5 rounded-lg",
                                  on ? "bg-shade-eef2ff!" : "bg-neutral-bg!",
                                )}
                                style={{
                                  border: `1px solid ${
                                    on
                                      ? "var(--color-shade-c7d7fd)"
                                      : "var(--color-border)"
                                  }`,
                                }}
                              >
                                <div
                                  className={cn(
                                    on ? "text-brand!" : "text-shade-9ca3af!",
                                  )}
                                >
                                  <SectionIcon id={sec.id} />
                                </div>
                                <Text
                                  className={cn(
                                    on ? "text-brand!" : "text-shade-9ca3af!",
                                    "preserve-219",
                                  )}
                                >
                                  {sec.label}
                                </Text>
                                {!on && (
                                  <LucidePlus
                                    width="10"
                                    height="10"
                                    color="var(--color-shade-9ca3af)"
                                    strokeWidth={1.7}
                                  />
                                )}
                              </div>
                            )
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom action bar */}
              <div
                className={cn(
                  "shrink-0 px-8 py-4 flex items-center justify-between",
                  "bg-white!",
                  "preserve-173",
                )}
              >
                <Button
                  onClick={() =>
                    step > 1
                      ? goStep((step - 1) as 1 | 2 | 3 | 4)
                      : setFlow({ mode: "none" })
                  }
                  className={cn(
                    "flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold",
                    "bg-neutral-bg!",
                    "text-body!",
                    "preserve-220",
                  )}
                >
                  <LucideArrowLeft width="14" height="14" strokeWidth={1.7} />
                  {step === 1 ? "Cancel" : "Back"}
                </Button>

                <div className="flex items-center gap-2">
                  {Object.values(settingsForm.formState.errors).map(
                    (error, i) => (
                      <Text
                        key={i}
                        role="alert"
                        className="text-danger text-sm"
                      >
                        {error.message}
                      </Text>
                    ),
                  )}
                  {step === 4 && (
                    <Button
                      onClick={() => setFlow({ mode: "none" })}
                      className={cn(
                        "px-5 py-2.5 rounded-xl text-sm font-semibold",
                        "bg-neutral-bg!",
                        "text-muted!",
                        "preserve-220",
                      )}
                    >
                      Save Draft
                    </Button>
                  )}
                  <Button
                    onClick={() => {
                      if (settingsForm.validate(data, step)) {
                        step < 4
                          ? goStep((step + 1) as 2 | 3 | 4)
                          : handleCreate()
                      }
                    }}
                    disabled={step === 1 && !data.name.trim()}
                    className={cn(
                      "flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold",
                      step === 1 && !data.name.trim()
                        ? "bg-border!"
                        : "bg-brand!",
                      step === 1 && !data.name.trim()
                        ? "text-shade-9ca3af!"
                        : "text-white!",
                      "preserve-221",
                    )}
                    style={{
                      cursor:
                        step === 1 && !data.name.trim() ? "default" : "pointer",
                    }}
                  >
                    {step === 4 ? "Create User" : "Continue"}
                    {step < 4 && (
                      <LucideChevronRight
                        width="14"
                        height="14"
                        strokeWidth={1.7}
                      />
                    )}
                  </Button>
                </div>
              </div>
            </div>
          )
        })()}

      {/* ── DEACTIVATE CONFIRMATION ─────────────────────────────────────── */}
      {flow.mode === "deactivate" &&
        (() => {
          const user = usersState.find((u) => u.id === flow.userId)
          if (!user) return null
          const confirm = () => {
            setUsersState((prev) =>
              prev.map((u) =>
                u.id === flow.userId ? { ...u, active: false } : u,
              ),
            )
            addAudit("User deactivated", user.name)
            setFlow({ mode: "none" })
          }
          return (
            <div className={cn("preserve-222")}>
              <div className={cn("bg-white!", "preserve-223")}>
                {/* Header bar */}
                <div className={cn("preserve-224")}>
                  <div className={cn("preserve-225")}>
                    <div className={cn("bg-shade-fef2f2!", "preserve-226")}>
                      <LucideArrowLeft
                        width="15"
                        height="15"
                        color="var(--color-danger)"
                        strokeWidth={1.7}
                      />
                    </div>
                    <Text className={cn("text-heading!", "preserve-17")}>
                      Deactivate Account
                    </Text>
                  </div>
                  <Button
                    onClick={() => setFlow({ mode: "none" })}
                    className={cn(
                      "bg-neutral-bg!",
                      "text-muted!",
                      "preserve-227",
                    )}
                  >
                    <LucideArrowLeft width="11" height="11" strokeWidth={1.7} />
                  </Button>
                </div>

                {/* User card */}
                <div className={cn("preserve-228")}>
                  <div className={cn("bg-shade-fafbff!", "preserve-229")}>
                    <UserAvatar name={user.name} size={38} />
                    <div className={cn("preserve-230")}>
                      <Text className={cn("text-heading!", "preserve-168")}>
                        {user.name}
                      </Text>
                      <Text className={cn("text-muted!", "preserve-231")}>
                        {user.email}
                      </Text>
                    </div>
                    <div className={cn("preserve-232")}>
                      <span
                        className={cn(
                          user.role === "Admin"
                            ? "bg-shade-eef2ff!"
                            : "bg-neutral-bg!",
                          user.role === "Admin" ? "text-brand!" : "text-body!",
                          "preserve-233",
                        )}
                      >
                        {user.role === "Sales & Lead-Gen" ? "Sales" : user.role}
                      </span>
                      <span
                        className={cn(
                          "bg-success-bg!",
                          "text-shade-16a34a!",
                          "preserve-233",
                        )}
                      >
                        Active
                      </span>
                    </div>
                  </div>
                </div>

                {/* Warning message */}
                <div className={cn("preserve-234")}>
                  <div className={cn("bg-shade-fff7ed!", "preserve-235")}>
                    <LucideArrowLeft
                      width="14"
                      height="14"
                      color="var(--color-shade-d97706)"
                      strokeWidth={1.7}
                      className={cn("preserve-236")}
                    />
                    <Text className={cn("text-shade-92400e!", "preserve-237")}>
                      <strong>{user.name}</strong> will immediately lose all
                      access to Extria. Their data is preserved and the account
                      can be reactivated at any time.
                    </Text>
                  </div>
                </div>

                {/* Footer */}
                <div className={cn("preserve-238")}>
                  <Button
                    onClick={() => setFlow({ mode: "none" })}
                    className={cn(
                      "bg-neutral-bg!",
                      "text-body!",
                      "preserve-239",
                    )}
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={confirm}
                    className={cn("bg-danger!", "text-white!", "preserve-240")}
                  >
                    Yes, Deactivate
                  </Button>
                </div>
              </div>
            </div>
          )
        })()}

      {/* ── REACTIVATE CONFIRMATION ─────────────────────────────────────── */}
      {flow.mode === "reactivate" &&
        (() => {
          const user = usersState.find((u) => u.id === flow.userId)
          if (!user) return null
          const confirm = () => {
            setUsersState((prev) =>
              prev.map((u) =>
                u.id === flow.userId ? { ...u, active: true } : u,
              ),
            )
            addAudit("User reactivated", user.name)
            setFlow({ mode: "none" })
          }
          return (
            <div className={cn("preserve-222")}>
              <div className={cn("bg-white!", "preserve-223")}>
                {/* Header bar */}
                <div className={cn("preserve-224")}>
                  <div className={cn("preserve-225")}>
                    <div className={cn("bg-shade-f0fdf4!", "preserve-226")}>
                      <LucideArrowLeft
                        width="15"
                        height="15"
                        color="var(--color-success)"
                        strokeWidth={1.7}
                      />
                    </div>
                    <Text className={cn("text-heading!", "preserve-17")}>
                      Reactivate Account
                    </Text>
                  </div>
                  <Button
                    onClick={() => setFlow({ mode: "none" })}
                    className={cn(
                      "bg-neutral-bg!",
                      "text-muted!",
                      "preserve-227",
                    )}
                  >
                    <LucideArrowLeft width="11" height="11" strokeWidth={1.7} />
                  </Button>
                </div>
                {/* User card */}
                <div className={cn("preserve-228")}>
                  <div className={cn("bg-shade-fafbff!", "preserve-229")}>
                    <UserAvatar name={user.name} size={38} />
                    <div className={cn("preserve-230")}>
                      <Text className={cn("text-heading!", "preserve-168")}>
                        {user.name}
                      </Text>
                      <Text className={cn("text-muted!", "preserve-231")}>
                        {user.email}
                      </Text>
                    </div>
                    <div className={cn("preserve-232")}>
                      <span
                        className={cn(
                          user.role === "Admin"
                            ? "bg-shade-eef2ff!"
                            : "bg-neutral-bg!",
                          user.role === "Admin" ? "text-brand!" : "text-body!",
                          "preserve-233",
                        )}
                      >
                        {user.role === "Sales & Lead-Gen" ? "Sales" : user.role}
                      </span>
                      <span
                        className={cn(
                          "bg-neutral-bg!",
                          "text-shade-9ca3af!",
                          "preserve-233",
                        )}
                      >
                        Inactive
                      </span>
                    </div>
                  </div>
                </div>
                {/* Info message */}
                <div className={cn("preserve-234")}>
                  <div className={cn("bg-shade-f0fdf4!", "preserve-241")}>
                    <LucideCheck
                      width="14"
                      height="14"
                      color="var(--color-success)"
                      strokeWidth={1.7}
                      className={cn("preserve-236")}
                    />
                    <Text className={cn("text-shade-166534!", "preserve-237")}>
                      <strong>{user.name}</strong> will immediately regain
                      access to Extria with their existing role and sidebar
                      permissions restored.
                    </Text>
                  </div>
                </div>
                {/* Footer */}
                <div className={cn("preserve-238")}>
                  <Button
                    onClick={() => setFlow({ mode: "none" })}
                    className={cn(
                      "bg-neutral-bg!",
                      "text-body!",
                      "preserve-239",
                    )}
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={confirm}
                    className={cn("bg-success!", "text-white!", "preserve-240")}
                  >
                    Yes, Reactivate
                  </Button>
                </div>
              </div>
            </div>
          )
        })()}

      {/* ── Edit Access Screen ── */}
      {flow.mode === "edit" &&
        (() => {
          const user = usersState.find((u) => u.id === flow.userId)
          if (!user) return null
          const setAccess = (access: string[]) =>
            setFlow((f) => (f.mode === "edit" ? { ...f, access } : f))
          const saveAccess = () => {
            setUsersState((prev) =>
              prev.map((u) =>
                u.id === flow.userId ? { ...u, access: [...flow.access] } : u,
              ),
            )
            addAudit("Access changed", `${user.name} · ${flow.access.length} sections`)
            setFlow({ mode: "none" })
          }

          return (
            <div
              className={cn(
                "fixed inset-0 z-50 flex items-center justify-center",
                "preserve-242",
              )}
            >
              <div
                className={cn(
                  "rounded-2xl overflow-hidden",
                  "bg-white!",
                  "preserve-243",
                )}
              >
                {/* Header */}
                <div
                  className={cn(
                    "flex items-center justify-between px-7 py-5",
                    "preserve-10",
                  )}
                >
                  <div className="flex items-center gap-3">
                    <UserAvatar name={user.name} size={36} />
                    <div>
                      <Text className={cn("text-heading!", "preserve-17")}>
                        Edit Access
                      </Text>
                      <Text className={cn("text-muted!", "preserve-16")}>
                        {user.name} · {user.role}
                      </Text>
                    </div>
                  </div>
                  <Button
                    onClick={() => setFlow({ mode: "none" })}
                    className={cn(
                      "w-8 h-8 flex items-center justify-center rounded-lg",
                      "bg-neutral-bg!",
                      "text-muted!",
                      "preserve-190",
                    )}
                  >
                    <LucideArrowLeft width="13" height="13" strokeWidth={1.7} />
                  </Button>
                </div>

                {/* Controls */}
                <div
                  className={cn(
                    "flex items-center justify-between px-7 py-3",
                    "bg-shade-fafbff!",
                    "preserve-10",
                  )}
                >
                  <Text className={cn("text-body!", "preserve-211")}>
                    <span className={cn("text-brand!")}>
                      {flow.access.length}
                    </span>
                    <span className={cn("text-shade-9ca3af!")}>
                      {" "}
                      / {SIDEBAR_SECTIONS.length} sections enabled
                    </span>
                  </Text>
                  <div className="flex items-center gap-3">
                    <Button
                      onClick={() => setAccess([...ALL_ACCESS])}
                      className={cn("text-brand!", "preserve-212")}
                    >
                      Enable All
                    </Button>
                    <span className={cn("text-border!")}>|</span>
                    <Button
                      onClick={() => setAccess([])}
                      className={cn("text-shade-9ca3af!", "preserve-212")}
                    >
                      Clear All
                    </Button>
                  </div>
                </div>

                {/* Rows */}
                <div>
                  {SIDEBAR_SECTIONS.map((sec, i) => {
                    const on = flow.access.includes(sec.id)
                    return (
                      <div
                        key={sec.id}
                        className="flex items-center gap-4 px-7 py-3.5"
                        style={{
                          borderBottom:
                            i < SIDEBAR_SECTIONS.length - 1
                              ? "1px solid var(--color-shade-f9fafb)"
                              : "none",
                        }}
                      >
                        <div
                          className={cn(
                            "w-7 h-7 rounded-lg flex items-center justify-center shrink-0",
                            on ? "bg-shade-eef2ff!" : "bg-neutral-bg!",
                            on ? "text-brand!" : "text-shade-9ca3af!",
                          )}
                        >
                          <SectionIcon id={sec.id} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <Text
                            className={cn(
                              on ? "text-heading!" : "text-shade-9ca3af!",
                              "preserve-217",
                            )}
                          >
                            {sec.label}
                          </Text>
                          <Text
                            className={cn("text-shade-9ca3af!", "preserve-244")}
                          >
                            {sec.desc}
                          </Text>
                        </div>
                        <Toggle
                          on={on}
                          onChange={(v) =>
                            setAccess(
                              v
                                ? [...flow.access, sec.id]
                                : flow.access.filter((x) => x !== sec.id),
                            )
                          }
                        />
                      </div>
                    )
                  })}
                </div>

                {/* Footer */}
                <div
                  className={cn(
                    "flex items-center justify-between px-7 py-4",
                    "preserve-65",
                  )}
                >
                  <Button
                    onClick={() => setFlow({ mode: "none" })}
                    className={cn(
                      "px-5 py-2.5 rounded-xl text-sm font-semibold",
                      "bg-neutral-bg!",
                      "text-muted!",
                      "preserve-220",
                    )}
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={saveAccess}
                    className={cn(
                      "px-6 py-2.5 rounded-xl text-sm font-bold",
                      "bg-brand!",
                      "text-white!",
                      "preserve-220",
                    )}
                  >
                    Save Changes
                  </Button>
                </div>
              </div>
            </div>
          )
        })()}

      {/* ── Success State ── */}
      {flow.mode === "success" &&
        (() => {
          const { user } = flow
          return (
            <div
              className={cn(
                "fixed inset-0 z-50 flex items-center justify-center",
                "preserve-242",
              )}
            >
              <div
                className={cn(
                  "rounded-2xl p-8 text-center",
                  "bg-white!",
                  "preserve-245",
                )}
              >
                {/* Success icon */}
                <div
                  className={cn(
                    "w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5",
                    "bg-shade-f0fdf4!",
                  )}
                >
                  <LucideCheck
                    width="28"
                    height="28"
                    color="var(--color-success)"
                    strokeWidth={1.7}
                  />
                </div>
                <Text className={cn("text-heading!", "preserve-246")}>
                  Account Created!
                </Text>
                <Text className={cn("text-muted!", "preserve-215")}>
                  {user.name} has been added to Extria with {user.access.length}{" "}
                  section{user.access.length !== 1 ? "s" : ""} enabled.
                </Text>

                {/* Login details */}
                <div
                  className={cn(
                    "rounded-xl overflow-hidden mb-5 text-left",
                    "preserve-36",
                  )}
                >
                  <div
                    className={cn(
                      "px-5 py-3",
                      "bg-shade-f8f9ff!",
                      "preserve-5",
                    )}
                  >
                    <Text className={cn("text-shade-9ca3af!", "preserve-247")}>
                      LOGIN DETAILS
                    </Text>
                  </div>
                  {[
                    { label: "Email", value: user.email },
                    { label: "Role", value: user.role },
                    {
                      label: "Access",
                      value: `${user.access.length} of ${SIDEBAR_SECTIONS.length} sections`,
                    },
                  ].map((row, i) => (
                    <div
                      key={row.label}
                      className="flex items-center px-5 py-3"
                      style={{
                        borderBottom:
                          i < 2 ? "1px solid var(--color-neutral-bg)" : "none",
                      }}
                    >
                      <Text
                        className={cn("text-shade-9ca3af!", "preserve-248")}
                      >
                        {row.label}
                      </Text>
                      <Text className={cn("text-body!", "preserve-217")}>
                        {row.value}
                      </Text>
                    </div>
                  ))}
                </div>

                <div className="flex gap-2">
                  <Button
                    onClick={() => {
                      const details = `Email: ${user.email}\nRole: ${user.role}\nAccess: ${user.access.length} of ${SIDEBAR_SECTIONS.length} sections`
                      navigator.clipboard?.writeText(details)
                    }}
                    className={cn(
                      "flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold",
                      "bg-neutral-bg!",
                      "text-body!",
                      "preserve-220",
                    )}
                  >
                    <LucideCopy width="13" height="13" strokeWidth={1.7} />
                    Copy Login Details
                  </Button>
                  <Button
                    onClick={() => setFlow({ mode: "none" })}
                    className={cn(
                      "flex-1 py-2.5 rounded-xl text-sm font-bold",
                      "bg-brand!",
                      "text-white!",
                      "preserve-220",
                    )}
                  >
                    Done
                  </Button>
                </div>
              </div>
            </div>
          )
        })()}

      {connectEmailModal && (
        <Modal onClose={() => setConnectEmailModal(false)}>
          <ModalTitle>Connect Email Inbox</ModalTitle>
          <Text className={cn("text-muted!", "preserve-249")}>
            Choose your email provider to connect via OAuth.
          </Text>
          <div className="flex flex-col gap-3 mb-5">
            {SettingsData16.map((p) => (
              <Button
                key={p.name}
                onClick={() => {
                  setInbox(p.name)
                  setConnectEmailModal(false)
                  addAudit("Inbox connected", p.name)
                  notify(`${p.name} connected`)
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.borderColor =
                    "var(--color-brand)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.borderColor =
                    "var(--color-border)")
                }
                className={cn("bg-shade-f8f9ff!", "text-body!", "preserve-250")}
              >
                <span className={cn("preserve-251")}>{p.icon}</span>
                {p.name}
                <LucidePlus
                  width="14"
                  height="14"
                  strokeWidth={1.7}
                  className={cn("text-shade-9ca3af!", "preserve-252")}
                />
              </Button>
            ))}
          </div>
          <SecondaryBtn
            onClick={() => setConnectEmailModal(false)}
            className="w-full justify-center"
          >
            Cancel
          </SecondaryBtn>
        </Modal>
      )}

      {addExclusionModal && (
        <Modal onClose={() => setAddExclusionModal(false)}>
          <ModalTitle>Add Exclusion Rule</ModalTitle>
          <div className="flex flex-col gap-4 mb-5">
            <Field label="RULE TYPE">
              <DesignSelect value={ruleType} onChange={setRuleType}>
                <option>Domain</option>
                <option>Company Name</option>
                <option>Country</option>
                <option>Industry</option>
              </DesignSelect>
            </Field>
            <Field label="VALUE">
              <DesignInput
                type="text"
                value={ruleValue}
                onChange={setRuleValue}
                placeholder="e.g. @competitor.com"
              />
            </Field>
          </div>
          <ModalActions>
            <PrimaryBtn
              disabled={!ruleValue.trim()}
              onClick={() => {
                setExclusions((rows) => [
                  { type: ruleType, value: ruleValue.trim(), added: "Today", by: "Albert Flores" },
                  ...rows,
                ])
                addAudit("Exclusion rule added", `${ruleType}: ${ruleValue.trim()}`)
                notify("Rule added")
                setRuleValue("")
                setAddExclusionModal(false)
              }}
            >
              Add Rule
            </PrimaryBtn>
            <SecondaryBtn onClick={() => setAddExclusionModal(false)}>
              Cancel
            </SecondaryBtn>
          </ModalActions>
        </Modal>
      )}

      {troubleshootModal && (
        <Modal onClose={() => setTroubleshootModal(null)} width={480}>
          <div className="flex items-center gap-3 mb-4">
            <div
              className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center",
                "bg-danger-bg!",
              )}
            >
              <LucideArrowLeft
                width="18"
                height="18"
                color="var(--color-danger)"
                strokeWidth={1.7}
              />
            </div>
            <div>
              <Text className={cn("text-heading!", "preserve-17")}>
                Connection Error
              </Text>
              <Text className={cn("text-muted!", "preserve-16")}>
                {troubleshootModal}
              </Text>
            </div>
          </div>
          <div
            className={cn(
              "rounded-[10px] p-4 mb-4",
              "bg-shade-fef2f2!",
              "preserve-253",
            )}
          >
            <Text className={cn("text-shade-991b1b!", "preserve-163")}>
              Error: Connection timeout after 30s
            </Text>
            <Text className={cn("text-shade-b91c1c!", "preserve-254")}>
              The API endpoint is not responding. This may be a temporary outage
              or an authentication issue.
            </Text>
          </div>
          <ul className={cn("text-muted!", "preserve-255")}>
            {SettingsData17.map((s) => (
              <li key={s}>• {s}</li>
            ))}
          </ul>
          <ModalActions>
            <PrimaryBtn
              onClick={() => {
                const name = troubleshootModal
                setSourcesState((all) =>
                  all.map((x) => (x.name === name ? { ...x, status: "healthy", lastSync: "just now" } : x)),
                )
                addAudit("Connection restored", name)
                notify(`${name} reconnected`)
                setTroubleshootModal(null)
              }}
            >
              Retry Connection
            </PrimaryBtn>
            <SecondaryBtn onClick={() => setTroubleshootModal(null)}>
              Close
            </SecondaryBtn>
          </ModalActions>
        </Modal>
      )}
    </div>
  )
}
