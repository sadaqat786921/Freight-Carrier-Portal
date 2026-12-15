import type { Stage, Opp } from "@/types/Pipeline"
export function colMetric(stage: Stage, opps: Opp[]): string {
  const cards = opps.filter((o) => o.stage === stage)
  if (stage === "Engaged" && cards.length > 0) {
    const avg = Math.round(
      cards.reduce((s, o) => s + o.score, 0) / cards.length,
    )
    return `Avg. AI Score: ${avg}`
  }
  if (stage === "Quote / Proposal") {
    const valued = cards.filter((o) => o.value)
    if (valued.length > 0) return `${valued.length} quoted`
  }
  if (stage === "Contacted") return "Awaiting reply"
  return "Ready to contact"
}
