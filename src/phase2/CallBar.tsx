import { useEffect, useState, useSyncExternalStore } from "react"
import { useNavigate } from "react-router"
import { Mic, MicOff, Pause, Phone, PhoneOff, Play } from "lucide-react"
import Text from "@/components/ui/Text"
import { Btn, Initials, Modal, Field, inputCls } from "@/phase2/ui"
import { teamCalls as seed, type TeamCall } from "@/phase2/data"

/*
 * Calls made by people (not the AI). The calling service is a third party connected in Settings › Integrations.
 * Every call says "This call is recorded" at the start; recording, transcript and AI summary are saved.
 * Sample only: replace with the calling provider's SDK and webhooks.
 */
let list: TeamCall[] = seed
type Live = { who: string; org: string; role: string; phone: string; delivery: string; link?: string; started: number }
let live: Live | null = null
const subs = new Set<() => void>()
const emit = () => subs.forEach((f) => f())
const subscribe = (f: () => void) => { subs.add(f); return () => { subs.delete(f) } }
export const useTeamCalls = () => useSyncExternalStore(subscribe, () => list)
const useLive = () => useSyncExternalStore(subscribe, () => live)

/** Start a call from any page. Only the EXTRIA team can start calls; customers and carriers never call each other. */
export function startCall(p: Omit<Live, "started">) { live = { ...p, started: Date.now() }; emit() }

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`

export default function CallBar() {
  const c = useLive()
  const go = useNavigate()
  const [now, setNow] = useState(Date.now())
  const [muted, setMuted] = useState(false)
  const [held, setHeld] = useState(false)
  const [notes, setNotes] = useState("")
  const [notesOpen, setNotesOpen] = useState(false)
  const [saved, setSaved] = useState<string | null>(null)

  useEffect(() => {
    if (!c) return
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [c])

  if (!c && saved) {
    return (
      <div className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-4 rounded-2xl bg-[#0B1020] px-5 py-3 text-white shadow-xl">
        <Text className="text-sm">Call saved in Team Calls with recording, transcript and AI summary.</Text>
        <button className="text-sm font-bold text-shade-c7d7fd" onClick={() => { go(`/calls/${saved}`); setSaved(null) }}>Open</button>
        <button className="text-sm text-shade-9ca3af" onClick={() => setSaved(null)}>Close</button>
      </div>
    )
  }
  if (!c) return null
  const secs = Math.floor((now - c.started) / 1000)
  const connected = secs >= 3

  const end = () => {
    const id = "tc" + (list.length + 1) + "-" + Date.now()
    const length = mmss(Math.max(secs, 1))
    const call: TeamCall = {
      id, kind: "Team", who: c.who, org: c.org, role: c.role, by: "Albert Flores", dir: "Outgoing", via: "Platform",
      topic: notes.trim() ? notes.trim().split("\n")[0].slice(0, 60) : `Call with ${c.who.split(" ")[0]}`,
      delivery: c.delivery, length: connected ? length : "0:00", time: new Date().toTimeString().slice(0, 5), lang: "English",
      outcome: connected ? "Completed" : "No answer",
      summary: connected ? `Albert called ${c.who} (${c.org}).${notes.trim() ? " Notes: " + notes.trim().replace(/[.!?]?$/, ".") : ""} The AI will add the full summary when the transcript is ready.` : `${c.who} did not answer. A missed-call note was saved.`,
      actions: notes.trim() ? ["Follow up on the notes from this call"] : [],
      lines: connected ? [["System", "This call is recorded."], ["Albert", `Hello ${c.who.split(" ")[0]}, this is Albert from EXTRIA.`], [c.who.split(" ")[0], "Hello Albert."]] : [],
      history: [{ when: "Just now", who: "Albert Flores", text: connected ? `Called ${c.who} from the platform (${length})` : `Called ${c.who}. No answer` }],
    }
    list = [call, ...list]
    live = null
    setNotes(""); setMuted(false); setHeld(false)
    setSaved(id)
    emit()
  }

  return (
    <>
      <div className="fixed bottom-6 left-1/2 z-50 flex w-[640px] -translate-x-1/2 items-center gap-4 rounded-2xl bg-[#0B1020] px-5 py-3 text-white shadow-2xl">
        <Initials name={c.who} square={false} size={40} />
        <div className="min-w-0 flex-1">
          <Text className="truncate text-sm font-bold">{c.who} · {c.org}</Text>
          <Text className="text-xs text-shade-9ca3af">{connected ? (held ? "On hold" : `On call · ${mmss(secs)}`) : `Calling ${c.phone}…`} · <span className="text-danger">● This call is recorded</span></Text>
        </div>
        <button aria-label={muted ? "Unmute" : "Mute"} onClick={() => setMuted(!muted)} className={muted ? "grid size-10 place-items-center rounded-full bg-white text-[#0B1020]" : "grid size-10 place-items-center rounded-full bg-white/10"}>{muted ? <MicOff size={17} /> : <Mic size={17} />}</button>
        <button aria-label={held ? "Resume" : "Hold"} disabled={!connected} onClick={() => setHeld(!held)} className={held ? "grid size-10 place-items-center rounded-full bg-white text-[#0B1020]" : "grid size-10 place-items-center rounded-full bg-white/10 disabled:opacity-40"}>{held ? <Play size={17} /> : <Pause size={17} />}</button>
        <button onClick={() => setNotesOpen(true)} className="h-10 rounded-full bg-white/10 px-4 text-sm font-semibold">Call Notes{notes.trim() ? " •" : ""}</button>
        <button aria-label="End call" onClick={end} className="grid size-10 place-items-center rounded-full bg-danger"><PhoneOff size={17} /></button>
      </div>
      {notesOpen && (
        <Modal title="Call notes" sub="Saved with the call. The AI adds them to the summary." onClose={() => setNotesOpen(false)}
          footer={<><Btn kind="outline" onClick={() => setNotesOpen(false)}>Close</Btn><Btn onClick={() => setNotesOpen(false)}>Save Notes</Btn></>}>
          <Field label="Notes"><textarea className={inputCls + " h-32 py-2"} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="What was agreed?" /></Field>
        </Modal>
      )}
    </>
  )
}

/** Small "Call" button for detail pages. */
export function CallButton(p: Omit<Live, "started"> & { label?: string }) {
  const c = useLive()
  return <Btn kind="outline" icon={<Phone size={14} />} disabled={!!c} onClick={() => startCall(p)}>{p.label || "Call"}</Btn>
}
