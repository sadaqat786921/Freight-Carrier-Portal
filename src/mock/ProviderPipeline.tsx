import type { DetailTab } from "@/types/ProviderPipeline"

import type { Stage, Provider } from "@/types/ProviderPipeline"
export const initialProviders: Provider[] = [
  {
    id: 1,
    company: "Iberia Express Cargo",
    location: "Madrid, Spain",
    area: "Spain · France · Germany",
    vehicles: "Van · Light Commercial",
    capacity: "Up to 3.5t",
    services: "Express · Cross-border",
    score: 94,
    stage: "Discovered",
    contact: "Lucía Navarro",
    role: "Operations Director",
    email: "lucia@iberiaexpress.es",
    owner: "Albert Flores",
    initials: "AF",
    last: "Approved 25m ago",
    next: "Send email or log first call",
    added: "11 Sep 2026",
    activity: [
      {
        title: "Provider discovered",
        detail: "11 Sep, 09:12 · Extria AI",
        tone: "blue",
      },
      {
        title: "Reviewed and approved",
        detail: "11 Sep, 10:04 · Albert Flores",
        tone: "green",
      },
    ],
  },
  {
    id: 2,
    company: "TransEuropa Logistics",
    location: "Barcelona, Spain",
    area: "Spain · France · Italy",
    vehicles: "Van · Refrigerated",
    capacity: "Up to 7.5t",
    services: "Standard · Regional",
    score: 89,
    stage: "Contacted",
    contact: "Marc Vidal",
    role: "Fleet Manager",
    email: "marc@transeuropa.eu",
    owner: "Albert Flores",
    initials: "AF",
    last: "Call logged 1h ago",
    next: "Await response",
    added: "10 Sep 2026",
    activity: [
      {
        title: "Provider approved",
        detail: "10 Sep, 09:20 · Albert Flores",
        tone: "blue",
      },
      {
        title: "Call logged · Neutral",
        detail:
          "11 Sep, 09:32 · Albert Flores · Discussed regional availability and requested fleet details.",
        tone: "amber",
      },
      {
        title: "Stage changed: Discovered → Contacted",
        detail: "11 Sep, 09:32 · System",
        tone: "gray",
      },
    ],
  },
  {
    id: 3,
    company: "Danube Fleet SRL",
    location: "Bucharest, Romania",
    area: "Romania · Germany · Italy",
    vehicles: "Van · Refrigerated",
    capacity: "Up to 3.5t",
    services: "Express · Cross-border",
    score: 87,
    stage: "Engaged",
    contact: "Andrei Popescu",
    role: "Head of Operations",
    email: "andrei@danubefleet.ro",
    owner: "Sofia Marin",
    initials: "SM",
    last: "Positive reply yesterday",
    next: "Send capability form",
    added: "08 Sep 2026",
    activity: [
      {
        title: "Initial email sent",
        detail: "8 Sep, 11:05 · Sofia Marin",
        tone: "blue",
      },
      {
        title: "Positive reply received",
        detail: "10 Sep, 15:42 · AI classified Interested (96%)",
        tone: "green",
      },
      {
        title: "Stage changed: Contacted → Engaged",
        detail: "10 Sep, 15:43 · System",
        tone: "gray",
      },
    ],
  },
  {
    id: 4,
    company: "RhineRoad Transport",
    location: "Cologne, Germany",
    area: "Germany · France · Italy",
    vehicles: "Light Commercial · Flatbed",
    capacity: "Up to 7.5t",
    services: "Cross-border · Scheduled",
    score: 82,
    stage: "Form Sent",
    contact: "Jonas Weber",
    role: "Commercial Manager",
    email: "jonas@rhineroad.de",
    owner: "Albert Flores",
    initials: "AF",
    last: "Form returned 35m ago",
    next: "Review response & onboard",
    added: "06 Sep 2026",
    formReturned: true,
    response: {
      "Company legal name": "RhineRoad Transport GmbH",
      "HQ / operating country": "Cologne, Germany",
      "Service areas covered": "Germany, France, Italy, Spain",
      "Vehicle types available": "Light Commercial, Flatbed",
      "Vehicle capacity range": "Up to 7.5t",
      "Number of vehicles available": "28",
      "Service types offered": "Cross-border, Scheduled / Recurring",
      "Urgent response time": "Within 60 minutes",
      "Insurance / compliance": "Confirmed · EU Community Licence on file",
      Availability: "Monday–Saturday, 05:00–22:00",
      "Additional notes":
        "Dedicated weekend service available with 24h notice.",
    },
    activity: [
      {
        title: "Capability form sent",
        detail: "9 Sep, 10:20 · Albert Flores",
        tone: "blue",
      },
      {
        title: "Form response received",
        detail: "11 Sep, 10:14 · Jonas Weber",
        tone: "green",
      },
    ],
  },
  {
    id: 5,
    company: "Atlas Courier Network",
    location: "Valencia, Spain",
    area: "Spain · France",
    vehicles: "Van",
    capacity: "Up to 2.5t",
    services: "Express · Regional",
    score: 91,
    stage: "Onboarded",
    contact: "Elena Torres",
    role: "Managing Director",
    email: "elena@atlas-courier.es",
    owner: "Albert Flores",
    initials: "AF",
    last: "Onboarded 09 Sep",
    next: "—",
    added: "04 Sep 2026",
    response: {
      "Company legal name": "Atlas Courier Network SL",
      "Service areas covered": "Spain, France",
      "Vehicle types available": "Van",
      "Vehicle capacity range": "Up to 2.5t",
      "Number of vehicles available": "42",
    },
    activity: [
      {
        title: "Provider marked Onboarded",
        detail: "9 Sep, 14:08 · Albert Flores",
        tone: "green",
      },
    ],
  },
  {
    id: 6,
    company: "Nordline Road GmbH",
    location: "Hamburg, Germany",
    area: "Germany",
    vehicles: "Light Commercial",
    capacity: "Up to 3.5t",
    services: "Regional",
    score: 61,
    stage: "Not Suitable",
    contact: "Peter Koch",
    role: "Sales Manager",
    email: "peter@nordline.de",
    owner: "Sofia Marin",
    initials: "SM",
    last: "Not suitable · Capability mismatch",
    next: "—",
    added: "03 Sep 2026",
    notSuitableReason: "Capability Mismatch",
    activity: [
      {
        title: "Marked Not Suitable · Capability Mismatch",
        detail: "8 Sep, 16:22 · Sofia Marin",
        tone: "gray",
      },
    ],
  },
]
export const activeStages: Stage[] = [
  "Discovered",
  "Contacted",
  "Engaged",
  "Form Sent",
]
export const stageTheme: Record<Stage, [string, string, string]> = {
  Discovered: [
    "var(--color-brand)",
    "var(--color-shade-eff6ff)",
    "var(--color-shade-bfdbfe)",
  ],
  Contacted: [
    "var(--color-purple)",
    "var(--color-shade-f5f3ff)",
    "var(--color-shade-ddd6fe)",
  ],
  Engaged: [
    "var(--color-shade-0891b2)",
    "var(--color-shade-ecfeff)",
    "var(--color-shade-a5f3fc)",
  ],
  "Form Sent": [
    "var(--color-shade-d97706)",
    "var(--color-shade-fffbeb)",
    "var(--color-shade-fde68a)",
  ],
  Onboarded: [
    "var(--color-shade-059669)",
    "var(--color-shade-f0fdf4)",
    "var(--color-shade-a7f3d0)",
  ],
  "Not Suitable": [
    "var(--color-muted)",
    "var(--color-shade-f9fafb)",
    "var(--color-border)",
  ],
}
export const formFields = [
  ["Company legal name", "text"],
  ["HQ location / operating country", "text"],
  ["Service areas covered", "Spain, France, Germany, Italy, Romania, Other"],
  [
    "Vehicle types available",
    "Van, Light Commercial, Refrigerated, Flatbed, Other",
  ],
  ["Vehicle capacity range", "Up to 2.5t, Up to 3.5t, Up to 7.5t, Other"],
  ["Number of vehicles available", "number"],
  [
    "Service types offered",
    "Express / Urgent, Standard, Cross-border, Regional, Scheduled / Recurring",
  ],
  ["Average response time for urgent requests", "text"],
  ["Insurance / compliance confirmation", "Confirmation required"],
  ["Availability (days / hours)", "text"],
  ["Additional notes", "textarea"],
]

export const ProviderPipelineData1 = [
  "Positive",
  "Neutral",
  "No Answer",
  "Not Interested",
]

export const ProviderPipelineData2 = [
  "Suitable vehicle type",
  "Suitable capacity",
  "Operates in required geography",
  "Cross-border capability",
  "Verified contact",
]

export const ProviderPipelineData3 = [
  "No Response",
  "Not Interested",
  "Capability Mismatch",
  "Wrong Fit",
  "Other",
]

export const ProviderPipelineData4 = [
  "Company Name",
  "Service Area",
  "Vehicle Type(s)",
  "Capacity",
  "Contact",
  "Onboarded Date",
]

export const ProviderPipelineData5: [DetailTab, string] = [
  "overview",
  "Overview",
]
export const ProviderPipelineData6 = [
  ["verified", "Verified Profile"] as [DetailTab, string],
]
export const ProviderPipelineData7: [DetailTab, string] = [
  "intelligence",
  "Company Intelligence / Evidence",
]
export const ProviderPipelineData8: [DetailTab, string] = [
  "contacts",
  "Contacts",
]
export const ProviderPipelineData9: [DetailTab, string] = [
  "communication",
  "Communication",
]
export const ProviderPipelineData10: [DetailTab, string] = [
  "activity",
  "Activity Timeline",
]
export const ProviderPipelineData11 = ["Onboarded", "Not Suitable"]

export const ProviderPipelineData12 = [
  {
    title: "Stage changed: Discovered → Contacted",
    detail: "11 Sep 2026, 11:42 · System",
    tone: "gray" as const,
  },
]
