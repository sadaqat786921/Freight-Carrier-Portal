import type { DetailTab } from "@/types/ProviderMyLeads"

import type { Provider } from "@/types/ProviderMyLeads"
export const providers: Provider[] = [
  {
    id: 1,
    company: "Iberia Express Cargo",
    location: "Madrid, Spain",
    vehicles: "Van · Light Commercial",
    capacity: "Up to 3.5 tons",
    service: "Express · Cross-border",
    area: "Spain · France · Germany",
    verification: "Verified",
    score: 94,
    contact: "Lucía Navarro",
    role: "Operations Director",
    email: "lucia@iberiaexpress.es",
  },
  {
    id: 2,
    company: "TransEuropa Logistics",
    location: "Barcelona, Spain",
    vehicles: "Van · Refrigerated",
    capacity: "Up to 7.5 tons",
    service: "Standard · Regional",
    area: "Spain · France · Italy",
    verification: "Verified",
    score: 89,
    contact: "Marc Vidal",
    role: "Fleet Manager",
    email: "marc@transeuropa.eu",
  },
  {
    id: 3,
    company: "RhineRoad Transport",
    location: "Cologne, Germany",
    vehicles: "Light Commercial · Flatbed",
    capacity: "Up to 3.5 tons",
    service: "Cross-border · Scheduled",
    area: "Germany · France · Italy",
    verification: "Needs Review",
    score: 76,
    contact: "Jonas Weber",
    role: "Commercial Manager",
    email: "jonas@rhineroad.de",
  },
  {
    id: 4,
    company: "RapidVan Europe",
    location: "Lyon, France",
    vehicles: "Van · Light Commercial",
    capacity: "Up to 2.5 tons",
    service: "Express · Regional",
    area: "France · Spain",
    verification: "Unverified",
    score: 68,
    contact: "Amélie Laurent",
    role: "Managing Director",
    email: "amelie@rapidvan.fr",
  },
  {
    id: 5,
    company: "Danube Fleet SRL",
    location: "Bucharest, Romania",
    vehicles: "Van · Refrigerated",
    capacity: "Up to 3.5 tons",
    service: "Cross-border · Express",
    area: "Romania · Germany · Italy",
    verification: "Verified",
    score: 87,
    contact: "Andrei Popescu",
    role: "Head of Operations",
    email: "andrei@danubefleet.ro",
  },
]
export const facts = [
  [
    "Company description",
    "Independent European road transport provider focused on time-critical freight.",
    "Verified",
  ],
  [
    "Transportation services",
    "Express, cross-border and dedicated vehicle delivery.",
    "Verified",
  ],
  [
    "Vehicle types",
    "Van and light commercial vehicles; refrigerated vehicles on request.",
    "Verified",
  ],
  [
    "Freight capabilities",
    "Palletised goods, urgent components and temperature-controlled freight.",
    "Inferred",
  ],
  [
    "Service areas",
    "Spain, France and Germany, with partner coverage across Italy.",
    "Verified",
  ],
]

export const ProviderMyLeadsData1 = [
  "Provider discovered",
  "Reviewed",
  "Verified",
  "Contact found",
  "Contacted",
  "Replied",
  "Interested",
  "Relationship Established",
]

export const ProviderMyLeadsData2 = [
  "var(--color-shade-eff6ff)",
  "var(--color-brand)",
]
export const ProviderMyLeadsData3 = [
  "var(--color-success-bg)",
  "var(--color-shade-15803d)",
]
export const ProviderMyLeadsData4 = [
  "var(--color-warning-bg)",
  "var(--color-shade-b45309)",
]
export const ProviderMyLeadsData5 = [
  "var(--color-neutral-bg)",
  "var(--color-muted)",
]

export const ProviderMyLeadsData6 = [
  "Suitable vehicle type",
  "Suitable capacity",
  "Operates in required geography",
  "Cross-border capability",
  "Verified contact",
]

export const ProviderMyLeadsData7 = [
  "overview",
  "evidence",
  "contacts",
  "activity",
] as DetailTab[]
export const ProviderMyLeadsData8 = [
  "All Providers",
  "Verified",
  "Needs Review",
  "Unverified",
]
export const ProviderMyLeadsData9 = [
  "Company",
  "Vehicle types",
  "Capacity",
  "Service",
  "Service area",
  "Provider score",
  "Verification",
]
