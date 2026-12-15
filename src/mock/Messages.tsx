import type { Classification, Message } from "@/types/Messages"
export const messages: Message[] = [
  {
    id: 1,
    sender: "Henrik Sørensen",
    company: "Maersk Line A/S",
    subject: "Re: Rotterdam–Shanghai freight volumes",
    preview:
      "Thanks for reaching out — we are actively looking for capacity partners on this route.",
    time: "12m ago",
    unread: true,
    classification: "Interested",
    needsReview: false,
    confidence: 96,
    thread: [
      {
        from: "Albert Flores",
        text: "Hi Henrik, I'm reaching out about potential freight partnerships on the Rotterdam–Shanghai corridor. We work with leading shippers to optimize volume allocation. Would you be open to a brief call this week?",
        time: "Sep 9, 10:14 AM",
        outbound: true,
      },
      {
        from: "Henrik Sørensen",
        text: "Thanks for reaching out — we are actively looking for capacity partners on this route. Our volumes have grown significantly in Q3 and we're evaluating new partners. Happy to schedule a call this week.",
        time: "Sep 11, 9:48 AM",
      },
    ],
    aiReasoning:
      "Reply explicitly states interest in capacity partnership, mentions growing volumes in Q3, and proposes a meeting. Classified as Interested with high confidence.",
  },
  {
    id: 2,
    sender: "Sophie Bertrand",
    company: "Hapag-Lloyd AG",
    subject: "Re: Hamburg–Singapore proposal",
    preview:
      "Could you send us a detailed rate sheet for Q4 volumes on this corridor?",
    time: "1h ago",
    unread: true,
    classification: "Quote Requested",
    needsReview: false,
    confidence: 91,
    thread: [
      {
        from: "Albert Flores",
        text: "Hi Sophie, following our initial conversation about Hamburg–Singapore freight. We can offer competitive rates for Q4 volumes — I'd love to share a quick overview.",
        time: "Sep 8, 2:30 PM",
        outbound: true,
      },
      {
        from: "Sophie Bertrand",
        text: "Could you send us a detailed rate sheet for the Q4 volumes on this corridor? We are comparing multiple providers currently.",
        time: "Sep 11, 8:22 AM",
      },
    ],
    aiReasoning:
      "Explicit request for a rate sheet indicates active commercial evaluation. Classified as Quote Requested — recommend sending rate card promptly.",
  },
  {
    id: 3,
    sender: "auto-reply",
    company: "DACHSER SE",
    subject: "Out of Office: Raj Patel",
    preview:
      "I am currently out of the office until September 15th. For urgent inquiries…",
    time: "2h ago",
    unread: false,
    classification: "Out of Office",
    needsReview: false,
    confidence: 99,
    thread: [
      {
        from: "Albert Flores",
        text: "Hi Raj, reaching out about freight solutions on the Hamburg–Dubai route. Would love to explore potential synergies — are you open to a quick call?",
        time: "Sep 8, 3:10 PM",
        outbound: true,
      },
      {
        from: "auto-reply@dachser.com",
        text: "I am currently out of the office until September 15th. For urgent inquiries please contact j.weber@dachser.com.",
        time: "Sep 11, 7:05 AM",
      },
    ],
    aiReasoning:
      "Auto-reply detected via sender address and message pattern. No actionable content. Sequence paused — will resume after September 15th.",
  },
  {
    id: 4,
    sender: "Klaus Müller",
    company: "CMA CGM Group",
    subject: "Re: Freight partnership inquiry",
    preview:
      "I'm not sure this is relevant to our operations, but perhaps someone else in the org…",
    time: "4h ago",
    unread: false,
    classification: "Unclear",
    needsReview: true,
    confidence: 48,
    thread: [
      {
        from: "Albert Flores",
        text: "Hi Klaus, we have a strong track record on the Marseille–Dubai route and would love to explore synergies with CMA CGM.",
        time: "Sep 7, 11:00 AM",
        outbound: true,
      },
      {
        from: "Klaus Müller",
        text: "I'm not sure this is relevant to our current operations, but perhaps someone else in our organization would be better suited. Not quite sure who though.",
        time: "Sep 11, 5:44 AM",
      },
    ],
    aiReasoning:
      "Reply is ambiguous — may indicate wrong contact, partial interest, or an internal referral. Confidence below threshold. Manual review required before any automated action fires.",
  },
  {
    id: 5,
    sender: "Thomas van den Berg",
    company: "Evergreen Marine",
    subject: "Re: Antwerp–Shanghai capacity",
    preview:
      "We are not interested in external freight partnerships at this time.",
    time: "6h ago",
    unread: false,
    classification: "Not Interested",
    needsReview: false,
    confidence: 98,
    thread: [
      {
        from: "Albert Flores",
        text: "Hi Thomas, reaching out about Antwerp–Shanghai capacity partnerships for Q4. Happy to keep it brief.",
        time: "Sep 6, 9:00 AM",
        outbound: true,
      },
      {
        from: "Thomas van den Berg",
        text: "We are not interested in external freight partnerships at this time. Please remove us from your list.",
        time: "Sep 11, 3:30 AM",
      },
    ],
    aiReasoning:
      "Explicit unsubscribe request with clear opt-out language. Contact suppressed from all sequences immediately. No further outreach will be attempted.",
  },
]
export const CLASS_CONFIG: Record<Classification, {
  bg: string
  color: string
  dot: string
  label: string
}> = {
  Interested: {
    bg: "var(--color-shade-f0fdf4)",
    color: "var(--color-shade-059669)",
    dot: "var(--color-shade-10b981)",
    label: "Interested",
  },
  "Quote Requested": {
    bg: "var(--color-shade-eff6ff)",
    color: "var(--color-shade-2563eb)",
    dot: "var(--color-shade-3b82f6)",
    label: "Quote Requested",
  },
  "Not Interested": {
    bg: "var(--color-shade-fef2f2)",
    color: "var(--color-shade-dc2626)",
    dot: "var(--color-shade-ef4444)",
    label: "Not Interested",
  },
  "Out of Office": {
    bg: "var(--color-neutral-bg)",
    color: "var(--color-muted)",
    dot: "var(--color-shade-9ca3af)",
    label: "Out of Office",
  },
  Unclear: {
    bg: "var(--color-shade-fffbeb)",
    color: "var(--color-shade-d97706)",
    dot: "var(--color-shade-f59e0b)",
    label: "Needs Review",
  },
  "Wrong Contact": {
    bg: "var(--color-shade-fff7ed)",
    color: "var(--color-shade-ea580c)",
    dot: "var(--color-shade-f97316)",
    label: "Wrong Contact",
  },
}

export const MessagesData1 = [215, 260, 142, 25, 340, 190]

export const MessagesData2 = [
  ["all", "All"],
  ["unread", "Unread"],
  ["review", "Review"],
] as const
