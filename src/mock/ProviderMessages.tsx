import type { Classification, ProviderMessage } from "@/types/ProviderMessages"
export const messages: ProviderMessage[] = [
  {
    id: 1,
    sender: "Andrei Popescu",
    company: "Danube Fleet SRL",
    subject: "Re: European transport provider network",
    preview:
      "Yes, we'd be interested in discussing urgent cross-border work across Germany and Italy.",
    time: "18m ago",
    unread: true,
    classification: "Interested",
    confidence: 96,
    body: "Hi Albert,\n\nThanks for getting in touch. Yes, we'd be interested in discussing urgent cross-border work across Germany and Italy. We currently have 18 light commercial vehicles available and can normally respond within one hour.\n\nHappy to complete your capability form.\n\nBest,\nAndrei",
    reasoning:
      "The provider explicitly expresses interest, confirms relevant fleet availability, and volunteers to complete the capability form.",
  },
  {
    id: 2,
    sender: "Claire Dubois",
    company: "HexaRoute Express",
    subject: "Re: Provider capability inquiry",
    preview:
      "I manage finance rather than fleet operations. Please contact Marc in operations.",
    time: "1h ago",
    unread: true,
    classification: "Wrong Contact",
    confidence: 94,
    body: "Hello Albert,\n\nI manage finance rather than fleet operations, so I'm not the right person for this. Please contact Marc Renard in operations at marc@hexaroute.fr.\n\nRegards,\nClaire",
    reasoning:
      "The sender identifies a role mismatch and supplies the correct operational contact.",
  },
  {
    id: 3,
    sender: "auto-reply",
    company: "RapidVan Europe",
    subject: "Out of office: Amélie Laurent",
    preview: "I am away until 16 September with limited email access.",
    time: "2h ago",
    unread: false,
    classification: "Out of Office",
    confidence: 99,
    body: "I am away until 16 September with limited email access. For urgent enquiries, please contact dispatch@rapidvan.fr.",
    reasoning:
      "Automatic absence response detected. No relationship decision should be inferred.",
  },
  {
    id: 4,
    sender: "Peter Koch",
    company: "Nordline Road GmbH",
    subject: "Re: Cross-border capacity partnership",
    preview:
      "We only operate domestically at present, so this probably isn't a fit.",
    time: "Yesterday",
    unread: false,
    classification: "Not Suitable",
    confidence: 91,
    body: "Hi Albert,\n\nWe only operate domestically at present and don't have the cross-border permits your request requires, so this probably isn't a fit for us.\n\nBest,\nPeter",
    reasoning:
      "The provider clearly lacks the required cross-border capability. Classified as Not Suitable.",
  },
  {
    id: 5,
    sender: "Giulia Romano",
    company: "Strada Veloce SRL",
    subject: "Re: Fleet availability",
    preview:
      "We might be able to help, although our current availability varies week to week.",
    time: "Yesterday",
    unread: false,
    classification: "Unclear",
    confidence: 57,
    body: "Hi Albert,\n\nWe might be able to help, although our current availability varies week to week. Could you share more about expected volumes?\n\nGiulia",
    reasoning:
      "The response shows possible interest but includes a material availability caveat. Manual review is recommended.",
  },
]
export const badgeTheme: Record<Classification, [string, string]> = {
  Interested: ["var(--color-success-bg)", "var(--color-shade-15803d)"],
  "Not Suitable": ["var(--color-danger-bg)", "var(--color-shade-dc2626)"],
  "Wrong Contact": ["var(--color-shade-fff7ed)", "var(--color-shade-ea580c)"],
  "Out of Office": ["var(--color-neutral-bg)", "var(--color-muted)"],
  Unclear: ["var(--color-warning-bg)", "var(--color-shade-b45309)"],
}

export const ProviderMessagesData1 = [
  ["all", "All"],
  ["unread", "Unread"],
  ["review", "Review"],
] as const
