import { FindLeadsData1, FindLeadsData2 } from "@/mock/FindLeads"
import cn from "@/utils/cn"
import {
  ArrowRight as LucideArrowRight,
  Check as LucideCheck,
  ArrowLeft as LucideArrowLeft,
} from "lucide-react"
import Button from "@/components/ui/Button"
import Text from "@/components/ui/Text"
import useLeadType from "@/hooks/useLeadType"
import { useState } from "react"
import Pill from "@/components/ui/Badge"
import Field from "@/components/ui/Field"
import DesignSelect from "@/components/ui/Select"
import ArrowSep from "@/components/ui/ArrowSep"
import Card from "@/components/ui/Card"
import CardHeading from "@/components/ui/CardHeading"
import PrimaryBtn from "@/components/ui/PrimaryButton"
import LeadTypeTabs from "@/components/common/LeadTypeTabs"
import type { JobState } from "@/types/FindLeads"
import ChipField from "@/components/common/FindLeads/ChipField"
import type { FindLeadsData } from "@/types/FindLeadsData"
export default function FindLeadsView({
  onViewLeads,
  data,
}: { onViewLeads: () => void } & { data: FindLeadsData }) {
  const {
    steps,
    ports,
    industries,
    sizes,
    countries,
    vehicleTypes,
    capacities,
    services,
  } = data

  const [jobState, setJobState] = useState<JobState>("idle")
  const [currentStep, setCurrentStep] = useState(0)
  const [from, setFrom] = useState("")
  const [to, setTo] = useState("")
  const [industry, setIndustry] = useState("")
  const [selectedSize, setSelectedSize] = useState<string>("Medium")
  const [jobName, setJobName] = useState("")
  const [leadType, setLeadType] = useLeadType()
  const [location, setLocation] = useState("")
  const [vehicleType, setVehicleType] = useState("Van")
  const [capacity, setCapacity] = useState("Up to 3.5 tons")
  const [service, setService] = useState("Express")
  const [serviceAreas, setServiceAreas] = useState<string[]>(FindLeadsData1)

  const startJob = () => {
    const name =
      leadType === "shipper"
        ? `${from || "Origin"} to ${to || "Destination"}`
        : `${location || "Europe"} · ${vehicleType} providers`
    setJobName(name)
    setJobState("running")
    setCurrentStep(0)
    const advance = (step: number) => {
      if (step >= 3) {
        setCurrentStep(3)
        setJobState("done")
        return
      }
      setTimeout(() => {
        setCurrentStep(step + 1)
        advance(step + 1)
      }, 1200)
    }
    setTimeout(() => advance(0), 800)
  }

  return (
    <div className="p-6 flex flex-col gap-5">
      <LeadTypeTabs
        value={leadType}
        onChange={(value) => {
          setLeadType(value)
          setJobState("idle")
          setCurrentStep(0)
        }}
      />
      {/* Sourcing criteria card */}
      <Card className="p-6">
        {/* Card header */}
        <div className="flex items-center gap-2 mb-5">
          <LucideArrowRight
            width="18"
            height="18"
            color="var(--color-brand)"
            strokeWidth={1.7}
          />
          <CardHeading>Sourcing Criteria</CardHeading>
        </div>

        <div className="flex flex-col gap-5">
          {leadType === "shipper" ? (
            <>
              <div className="flex gap-4 items-end w-full">
                <div className="flex-1 min-w-0">
                  <Field label="FROM">
                    <DesignSelect
                      value={from}
                      onChange={setFrom}
                      placeholder="Select origin port / country"
                    >
                      {ports.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </DesignSelect>
                  </Field>
                </div>
                <ArrowSep />
                <div className="flex-1 min-w-0">
                  <Field label="TO">
                    <DesignSelect
                      value={to}
                      onChange={setTo}
                      placeholder="Select destination port / country"
                    >
                      {ports.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </DesignSelect>
                  </Field>
                </div>
              </div>
              <Field label="INDUSTRY">
                <DesignSelect
                  value={industry}
                  onChange={setIndustry}
                  placeholder="Select industry…"
                >
                  {industries.map((i) => (
                    <option key={i} value={i}>
                      {i}
                    </option>
                  ))}
                </DesignSelect>
              </Field>
              <ChipField
                label="COMPANY SIZE"
                options={sizes}
                value={selectedSize}
                onChange={setSelectedSize}
              />
            </>
          ) : (
            <>
              <Field label="COUNTRY / LOCATION">
                <DesignSelect
                  value={location}
                  onChange={setLocation}
                  placeholder="Select operating country or region"
                >
                  <option value="Iberia">Iberia</option>
                  <option value="Western Europe">Western Europe</option>
                  <option value="Central Europe">Central Europe</option>
                  {countries.map((country) => (
                    <option key={country}>{country}</option>
                  ))}
                </DesignSelect>
              </Field>
              <div className="grid grid-cols-2 gap-5">
                <ChipField
                  label="VEHICLE TYPE"
                  options={vehicleTypes}
                  value={vehicleType}
                  onChange={setVehicleType}
                />
                <ChipField
                  label="CAPACITY"
                  options={capacities}
                  value={capacity}
                  onChange={setCapacity}
                />
                <ChipField
                  label="SERVICE"
                  options={services}
                  value={service}
                  onChange={setService}
                />
                <div className="flex flex-col gap-2">
                  <Text className="text-xs font-semibold tracking-wide text-body">
                    SERVICE AREA
                  </Text>
                  <div className="flex flex-wrap gap-2">
                    {countries.map((country) => {
                      const selected = serviceAreas.includes(country)
                      return (
                        <Button
                          key={country}
                          onClick={() =>
                            setServiceAreas((current) =>
                              selected
                                ? current.filter((x) => x !== country)
                                : [...current, country],
                            )
                          }
                          className={cn(
                            "h-9 rounded-lg border px-3 text-[13px] font-medium transition-all",
                            selected ? "text-brand!" : "text-muted!",
                            selected ? "bg-shade-eff6ff!" : "bg-white!",
                            selected ? "border-brand!" : "border-border!",
                          )}
                        >
                          {selected && <span className="mr-1.5">✓</span>}
                          {country}
                        </Button>
                      )
                    })}
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Footer row */}
          <div className="flex items-center justify-between pt-1">
            <Text className={cn("text-shade-9ca3af!", "preserve-16")}>
              {jobState === "idle"
                ? "Results will appear below after job completes"
                : `Job running for ${jobName}`}
            </Text>
            <PrimaryBtn
              disabled={jobState === "running"}
              onClick={startJob}
              icon={
                <LucideArrowRight
                  width="14"
                  height="14"
                  color="white"
                  strokeWidth={1.7}
                />
              }
            >
              Start Sourcing Job
            </PrimaryBtn>
          </div>
        </div>
      </Card>

      {/* Job status */}
      {jobState !== "idle" && (
        <Card className="p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <Text className={cn("text-heading!", "preserve-17")}>
                Sourcing Job — {jobName}
              </Text>
              <Text className={cn("text-shade-9ca3af!", "preserve-18")}>
                {jobState === "done" ? "Completed" : "Started just now"}
              </Text>
            </div>
            <div className="flex items-center gap-3">
              {jobState === "done" && (
                <Button
                  onClick={onViewLeads}
                  className={cn("bg-white!", "text-body!", "preserve-19")}
                >
                  View in My Leads →
                </Button>
              )}
              <Pill variant={jobState === "done" ? "success" : "warning"}>
                {jobState === "done" ? "Completed" : "Running"}
              </Pill>
            </div>
          </div>

          {/* Step tracker */}
          <div className="flex items-center gap-0 mb-6">
            {steps.map((s, i) => {
              const done = i < currentStep || jobState === "done"
              const active = i === currentStep && jobState === "running"
              return (
                <div key={s.id} className="flex items-center flex-1">
                  <div className="flex flex-col items-center gap-1.5 flex-1">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center"
                      style={{
                        background: done
                          ? "var(--color-success)"
                          : active
                            ? "var(--color-brand)"
                            : "var(--color-neutral-bg)",
                        border: `2px solid ${
                          done
                            ? "var(--color-success)"
                            : active
                              ? "var(--color-brand)"
                              : "var(--color-border)"
                        }`,
                      }}
                    >
                      {done ? (
                        <LucideCheck
                          width="14"
                          height="14"
                          color="white"
                          strokeWidth={1.7}
                        />
                      ) : active ? (
                        <div
                          className={cn(
                            "w-2.5 h-2.5 rounded-full animate-pulse",
                            "bg-white!",
                          )}
                        />
                      ) : (
                        <div
                          className={cn(
                            "w-2 h-2 rounded-full",
                            "bg-shade-d1d5db!",
                          )}
                        />
                      )}
                    </div>
                    <Text
                      style={{
                        fontWeight: done || active ? 600 : 400,
                        color: done
                          ? "var(--color-success)"
                          : active
                            ? "var(--color-brand)"
                            : "var(--color-shade-9ca3af)",
                      }}
                      className={cn("preserve-20")}
                    >
                      {s.label}
                    </Text>
                  </div>
                  {i < steps.length - 1 && (
                    <div
                      className={cn(
                        "h-0.5 flex-1 -mt-5 mx-1",
                        done ? "bg-success!" : "bg-border!",
                      )}
                    />
                  )}
                </div>
              )
            })}
          </div>

          {/* Counters */}
          {jobState === "done" && (
            <div
              className={cn(
                "grid grid-cols-3 gap-px rounded-xl overflow-hidden",
                "preserve-21",
              )}
            >
              {FindLeadsData2.map((c, i) => (
                <div
                  key={i}
                  className={cn(
                    "flex flex-col items-center justify-center py-6 gap-1",
                    "bg-white!",
                  )}
                >
                  <Text
                    style={{ color: c.color }}
                    className={cn("preserve-22")}
                  >
                    {c.value}
                  </Text>
                  <Text className={cn("text-shade-9ca3af!", "preserve-16")}>
                    {c.label}
                  </Text>
                </div>
              ))}
            </div>
          )}
        </Card>
      )}

      {/* Empty state */}
      {jobState === "idle" && (
        <Card className="p-12">
          <div className="flex flex-col items-center text-center">
            <div
              className={cn(
                "w-16 h-16 rounded-2xl flex items-center justify-center mb-5",
                "bg-brand-light!",
              )}
            >
              <LucideArrowLeft
                width="32"
                height="32"
                color="var(--color-brand)"
                strokeWidth={1.7}
              />
            </div>
            <Text className={cn("text-heading!", "preserve-23")}>
              Start your first sourcing job
            </Text>
            <Text className={cn("text-muted!", "preserve-24")}>
              {leadType === "shipper"
                ? 'Set your route and industry criteria above, then click "Start Sourcing Job." Extria will pull and qualify candidates automatically.'
                : "Choose the operating area, fleet, capacity and service criteria. Extria will discover and verify suitable transportation providers."}
            </Text>
          </div>
        </Card>
      )}
    </div>
  )
}
