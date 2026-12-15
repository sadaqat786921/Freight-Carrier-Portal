import { useEffect, useState } from "react"
import { useNavigate, useParams, useSearchParams } from "react-router"
import { Pause, PhoneIncoming, PhoneMissed, PhoneOutgoing, Play, UserCheck } from "lucide-react"
import Text from "@/components/ui/Text"
import { AIBox, Btn, Chips, DataTable, DetailShell, Initials, KV, Page, PageHead, Row, Stat, Status, Td, Timeline, TwoLine, useToast } from "@/phase2/ui"
import { calls, type TeamCall } from "@/phase2/data"
import { startCall, useTeamCalls } from "@/phase2/CallBar"

const TABS = ["AI Calls", "Team Calls"] as const

export default function Calls() {
  const go = useNavigate()
  const [sp, setSp] = useSearchParams()
  const tab = sp.get("tab") === "team" ? "Team Calls" : "AI Calls"
  const team = useTeamCalls()
  const [who, setWho] = useState<"All" | "Customers" | "Carriers" | "Drivers" | "Missed">("All")
  const shown = team.filter((c) => who === "All" || (who === "Missed" ? c.outcome !== "Completed" : c.role === { Customers: "Customer", Carriers: "Carrier", Drivers: "Driver" }[who]))
  return (
    <Page>
      <PageHead title="Calls" sub="Every call is recorded, written down and summarised by the AI. Callers always hear “This call is recorded”." />
      <Chips options={TABS} value={tab} onChange={(v) => setSp(v === "Team Calls" ? { tab: "team" } : {})} />
      {tab === "Team Calls" ? (
        <>
          <div className="grid grid-cols-4 gap-4">
            <Stat label="Team calls today" value={team.length + 19} sub="Made or answered by people" />
            <Stat label="From the apps" value={team.filter((c) => c.via !== "Platform").length + 9} sub="Customers, carriers and drivers calling EXTRIA" subColor="var(--color-brand)" />
            <Stat label="Missed or no answer" value={team.filter((c) => c.outcome !== "Completed").length} sub="Call-back tasks created" subColor="var(--color-danger)" onClick={() => setWho("Missed")} />
            <Stat label="Average length" value="2:58" sub="minutes" />
          </div>
          <Chips options={["All", "Customers", "Carriers", "Drivers", "Missed"] as const} value={who} onChange={setWho} />
          <DataTable head={["Who", "Direction", "Topic", "EXTRIA person", "From", "Delivery", "Length", "Time", ""]} isEmpty={shown.length === 0} empty="No calls here.">
            {shown.map((c) => (
              <Row key={c.id} onClick={() => go(`/calls/${c.id}`)}>
                <Td><div className="flex items-center gap-3"><Initials name={c.who} square={false} size={32} /><TwoLine top={c.who} bottom={`${c.role} · ${c.org}`} /></div></Td>
                <Td><span className="inline-flex items-center gap-1.5">{c.outcome !== "Completed" ? <PhoneMissed size={14} className="text-danger" /> : c.dir === "Incoming" ? <PhoneIncoming size={14} className="text-success" /> : <PhoneOutgoing size={14} className="text-brand" />}{c.outcome === "Missed" ? "Missed" : c.dir}</span></Td>
                <Td className="font-semibold text-heading">{c.topic}</Td>
                <Td>{c.by}</Td>
                <Td>{c.via}</Td>
                <Td>{c.delivery}</Td>
                <Td>{c.length}</Td>
                <Td>{c.time}</Td>
                <Td>{c.outcome !== "Completed" && <span onClick={(e) => e.stopPropagation()}><Btn kind="soft" onClick={() => { startCall({ who: c.who, org: c.org, role: c.role, phone: "+34 6•• ••• 300", delivery: c.delivery }) }}>Call Back</Btn></span>}</Td>
              </Row>
            ))}
          </DataTable>
        </>
      ) : (
      <>
      <div className="grid grid-cols-4 gap-4">
        <Stat label="Calls today" value="38" sub="31 answered by the AI" subColor="var(--color-success)" />
        <Stat label="Sent to a person" value="5" sub="Address or price changes" subColor="var(--color-shade-d97706)" />
        <Stat label="No answer" value="2" sub="Sent to dispatch" subColor="var(--color-danger)" />
        <Stat label="Average length" value="1:36" sub="minutes" />
      </div>
      <DataTable head={["Who", "Direction", "Topic", "Delivery", "Language", "Length", "Outcome", "Time"]}>
        {calls.map((c) => (
          <Row key={c.id} onClick={() => go(`/calls/${c.id}`)}>
            <Td><div className="flex items-center gap-3"><Initials name={c.who} square={false} size={32} /><TwoLine top={c.who} bottom={c.org} /></div></Td>
            <Td><span className="inline-flex items-center gap-1.5">{c.dir === "Incoming" ? <PhoneIncoming size={14} className="text-success" /> : <PhoneOutgoing size={14} className="text-brand" />}{c.dir}</span></Td>
            <Td className="font-semibold text-heading">{c.topic}</Td>
            <Td>{c.delivery}</Td>
            <Td>{c.lang}</Td>
            <Td>{c.length}</Td>
            <Td><Status value={c.outcome === "Answered by AI" ? "Resolved" : c.outcome === "No answer" ? "Failed" : "Sent to a Person"} dot={false} /> <span className="ml-1 text-xs text-muted">{c.outcome}</span></Td>
            <Td>{c.time}</Td>
          </Row>
        ))}
      </DataTable>
      </>
      )}
    </Page>
  )
}

const refToId: Record<string, string> = { "EX-24081": "d1", "EX-24082": "d2", "EX-24083": "d3", "EX-24084": "d4", "EX-24078": "d5", "EX-24085": "d6", "EX-24086": "d7" }

export function CallDetail() {
  const { id } = useParams()
  const team = useTeamCalls()
  const t = team.find((x) => x.id === id)
  if (t) return <TeamCallDetail c={t} />
  return <AICallDetail id={id} />
}

function TeamCallDetail({ c }: { c: TeamCall }) {
  const go = useNavigate()
  const [tab, setTab] = useState("summary")
  const [playing, setPlaying] = useState(false)
  const [pos, setPos] = useState(0)
  const [done, setDone] = useState<string[]>([])
  const [toast, show] = useToast()
  const total = c.length.split(":").reduce((m, x) => m * 60 + Number(x), 0)
  useEffect(() => {
    if (!playing) return
    const t = window.setInterval(() => setPos((p) => (p + 1 >= total ? (setPlaying(false), total) : p + 1)), 1000)
    return () => window.clearInterval(t)
  }, [playing, total])
  const mmss = (n: number) => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, "0")}`
  const missed = c.outcome !== "Completed"
  return (
    <DetailShell
      backLabel="Team Calls"
      onBack={() => go("/calls?tab=team")}
      crumb={c.topic}
      status={<Status value={missed ? "Failed" : "Resolved"} />}
      tabs={[["summary", "Summary"], ["transcript", "Transcript"], ["history", "History"]]}
      tab={tab}
      setTab={setTab}
      actions={
        <>
          {refToId[c.delivery] && <Btn kind="outline" onClick={() => go(`/deliveries/${refToId[c.delivery]}`)}>Open {c.delivery}</Btn>}
          <Btn onClick={() => startCall({ who: c.who, org: c.org, role: c.role, phone: "+34 6•• ••• 300", delivery: c.delivery })}>{missed ? "Call Back" : "Call Again"}</Btn>
        </>
      }
      header={
        <div className="flex items-center gap-4">
          <Initials name={c.who} square={false} size={52} />
          <div className="flex-1"><TwoLine top={<span className="text-lg">{c.who}</span>} bottom={`${c.role} · ${c.org} · ${c.outcome === "Missed" ? "Missed" : c.dir} call · ${c.time} · ${c.via} · with ${c.by}`} /></div>
          {missed ? (
            <div className="w-[360px] rounded-xl bg-surface p-3 text-center text-sm text-muted">No recording. The call was not answered.</div>
          ) : (
            <div className="flex w-[360px] items-center gap-3 rounded-xl bg-surface p-3">
              <Btn kind="soft" icon={playing ? <Pause size={14} /> : <Play size={14} />} onClick={() => { if (pos >= total) setPos(0); setPlaying(!playing) }}>{playing ? "Pause" : "Play"}</Btn>
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-shade-c7d7fd"><div className="h-full bg-brand transition-all" style={{ width: `${(pos / (total || 1)) * 100}%` }} /></div>
              <Text className="w-16 text-right text-xs text-muted">{mmss(pos)} / {c.length}</Text>
            </div>
          )}
        </div>
      }
    >
      {tab === "summary" && (
        <div className="flex flex-col gap-4">
          <AIBox title="Call summary">{c.summary}</AIBox>
          {c.actions.length > 0 && (
            <div className="rounded-2xl border border-border p-4">
              <Text className="mb-2 text-sm font-bold text-heading">Action points</Text>
              {c.actions.map((a) => (
                <label key={a} className="flex items-center gap-2 py-1 text-sm text-body">
                  <input type="checkbox" checked={done.includes(a)} onChange={() => { const on = done.includes(a); setDone(on ? done.filter((x) => x !== a) : [...done, a]); if (!on) show("Marked as done. Saved in History.") }} /> {a}
                </label>
              ))}
            </div>
          )}
          <KV items={[["Who", `${c.who} (${c.role})`], ["EXTRIA person", c.by], ["Direction", c.outcome === "Missed" ? "Missed" : c.dir], ["Started from", c.via], ["Delivery", c.delivery], ["Length", c.length], ["Language", c.lang], ["Recording", missed ? "None" : "Saved · caller was told the call is recorded"]]} />
        </div>
      )}
      {tab === "transcript" && (
        c.lines.length === 0 ? <Text className="text-sm text-muted">No transcript. The call was not answered.</Text> : (
          <div className="flex flex-col gap-3 text-sm leading-relaxed text-body">
            {c.lines.map(([w, t], i) => (
              w === "System" ? <Text key={i} className="text-center text-xs text-muted">{t}</Text> : (
                <div key={i} className={w === c.by.split(" ")[0] || w === "Albert" ? "max-w-[75%] rounded-2xl border border-shade-c7d7fd bg-shade-f0f4ff px-4 py-2.5" : "ml-auto max-w-[75%] rounded-2xl bg-neutral-bg px-4 py-2.5"}><b>{w}:</b> {t}</div>
              )
            ))}
            {c.lang !== "English" && <Text className="text-xs text-muted">Translated from {c.lang} by the AI. The original is kept.</Text>}
          </div>
        )
      )}
      {tab === "history" && <Timeline items={[...done.map((a) => ({ when: "Just now", who: "Albert Flores", text: `Done: ${a}` })), ...[...c.history].reverse()]} />}
      {toast}
    </DetailShell>
  )
}

function AICallDetail({ id }: { id?: string }) {
  const go = useNavigate()
  const c = calls.find((x) => x.id === id) || calls[0]
  const [tab, setTab] = useState("summary")
  const [playing, setPlaying] = useState(false)
  const [pos, setPos] = useState(0)
  const [outcome, setOutcome] = useState(c.outcome)
  const [toast, show] = useToast()
  const total = c.length.split(":").reduce((m, x) => m * 60 + Number(x), 0) || 1
  useEffect(() => {
    if (!playing) return
    const t = window.setInterval(() => setPos((p) => (p + 1 >= total ? (setPlaying(false), total) : p + 1)), 1000)
    return () => window.clearInterval(t)
  }, [playing, total])
  const mmss = (n: number) => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, "0")}`
  return (
    <DetailShell
      backLabel="AI Calls"
      onBack={() => go("/calls")}
      crumb={c.topic}
      status={<Status value={outcome === "Answered by AI" || outcome === "Handled by a person" ? "Resolved" : outcome === "No answer" ? "Failed" : "Sent to a Person"} />}
      tabs={[["summary", "Summary"], ["transcript", "Transcript"], ["history", "History"]]}
      tab={tab}
      setTab={setTab}
      actions={
        <>
          {refToId[c.delivery] && <Btn kind="outline" onClick={() => go(`/deliveries/${refToId[c.delivery]}`)}>Open {c.delivery}</Btn>}
          {outcome !== "Answered by AI" && outcome !== "Handled by a person" && (
            <Btn icon={<UserCheck size={14} />} onClick={() => { setOutcome("Handled by a person"); show("Marked as handled. Saved in History.") }}>I Handled It</Btn>
          )}
        </>
      }
      header={
        <div className="flex items-center gap-4">
          <Initials name={c.who} square={false} size={52} />
          <div className="flex-1"><TwoLine top={<span className="text-lg">{c.who}</span>} bottom={`${c.org} · ${c.dir} call · ${c.time} · ${c.lang}`} /></div>
          <div className="flex w-[360px] items-center gap-3 rounded-xl bg-surface p-3">
            <Btn kind="soft" icon={playing ? <Pause size={14} /> : <Play size={14} />} onClick={() => { if (pos >= total) setPos(0); setPlaying(!playing) }}>{playing ? "Pause" : "Play"}</Btn>
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-shade-c7d7fd"><div className="h-full bg-brand transition-all" style={{ width: `${(pos / total) * 100}%` }} /></div>
            <Text className="w-16 text-right text-xs text-muted">{mmss(pos)} / {c.length}</Text>
          </div>
        </div>
      }
    >
      {tab === "summary" && (
        <div className="flex flex-col gap-4">
          <AIBox title="Call summary">{c.summary}</AIBox>
          <KV items={[["Direction", c.dir], ["Language", c.lang], ["Outcome", outcome], ["Delivery", c.delivery], ["Length", c.length], ["Time", c.time]]} />
        </div>
      )}
      {tab === "transcript" && (
        <div className="flex flex-col gap-3 text-sm leading-relaxed text-body">
          {[["AI", "Hello, this is EXTRIA. How can I help?"], [c.who.split(" ")[0], `${c.topic}.`], ["AI", c.summary]].map(([w, t], i) => (
            <div key={i} className={w === "AI" ? "max-w-[75%] rounded-2xl border border-shade-c7d7fd bg-shade-f0f4ff px-4 py-2.5" : "ml-auto max-w-[75%] rounded-2xl bg-neutral-bg px-4 py-2.5"}>
              <b>{w}:</b> {t}
            </div>
          ))}
        </div>
      )}
      {tab === "history" && (
        <Timeline items={[
          ...(outcome === "Handled by a person" ? [{ when: "Just now", who: "Albert Flores", text: "Marked the call as handled", color: "var(--color-purple)" }] : []),
          { when: c.time, who: "AI Helper", text: `Call ${c.dir.toLowerCase()} · ${c.outcome}`, color: "var(--color-brand)" },
        ]} />
      )}
      {toast}
    </DetailShell>
  )
}
