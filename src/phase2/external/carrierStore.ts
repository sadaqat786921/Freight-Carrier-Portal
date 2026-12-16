import { useSyncExternalStore } from "react"

/*
 * Carrier portal sample data, shared by every carrier page so actions carry across screens.
 * Signed in as Lucía Navarro, owner of Iberia Express Cargo. Replace with the carrier API.
 */

export type Site = { name: string; entrance: string; checkin: string; hours: string; safety: string }
export type Msg = { who: string; text: string; time: string }
export type Hist = { when: string; text: string }
export type JobStatus = "Offer" | "Assigned" | "Picked Up" | "On the Road" | "Delivered"
export type Job = {
  id: string; ref: string; from: string; to: string; customer: string; goods: string; category: string; needs: string
  pickup: string; deliverBy: string; price: number; expires?: number; docs: string[]
  van: string; driver: string; status: JobStatus; progress: number; eta: string; risk?: string; problem?: string
  pickupSite: Site; dropSite: Site; room: Msg[]; cmr: [string, string][]; declined?: string; unread?: number
  pod?: { signedBy: string; time: string; photos: number }
  rating?: { stars: number; text: string }
  history: Hist[]
}
export type PayStatus = "Delivery running" | "Upload your invoice" | "Choose how to be paid" | "Waiting for EXTRIA" | "Paid Early" | "Scheduled" | "Being paid" | "Paid" | "On Hold" | "Checking"
export type Payout = {
  id: string; jobId?: string; ref: string; customer: string; amount: number
  terms: "On delivery" | "30 days" | "60 days"; due: string; customerPaid: boolean
  choice: "Not chosen" | "Pay now" | "Wait"; fee: number; status: PayStatus; paidBy?: "EXTRIA" | "Transcash"
  invoice: boolean; proof: boolean; reason?: string; paidOn?: string; history: Hist[]
}
export type Extra = { id: string; ref: string; kind: string; amount: number; text: string; status: "Sent" | "Accepted" | "Rejected"; when: string; answer?: string }
export type Call = { id: string; dir: "Outgoing" | "Incoming" | "Missed"; who: string; topic: string; ref: string; length: string; when: string; summary: string; lines: [string, string][]; actions: string[] }
export type Notif = { id: string; text: string; when: string; link: string; read: boolean }
export type BrandStatus = "Applied" | "Approved" | "Wrap booked" | "Photos sent" | "Branded" | "Declined"
export type BrandApp = { id: string; plate: string; kmMonth: number; status: BrandStatus; applied: string; wrap?: { date: string; place: string }; reason?: string; photos: number; history: Hist[] }
export type BrandStatement = { id: string; month: string; vans: [string, number][]; rate: number; bonus: number; status: "Being paid" | "Paid" | "Disputed" | "Adjusted"; dispute?: string; answer?: string; history: Hist[] }
export type Van = { plate: string; type: string; capacity: string; papers: "Valid" | "Expiring Soon" | "Expired" | "Checking"; expiry: string; branded: boolean; status: "Available" | "On the Road" | "Not available today" | "Maintenance" }
export type Driver = { name: string; phone: string; language: string; licence: string; account: "Active" | "Invited" | "ID Check"; status: "Available" | "On the Road" | "Off today"; trips: number }
export type Login = { name: string; email: string; phone?: string; role: "Owner" | "Carrier dispatcher"; status: "Active" | "Invited" | "Deactivated"; since?: string }
export type Doc = { name: string; expiry: string; status: "Valid" | "Expiring Soon" | "Expired" | "Checking" | "Passed" }

export const FEE = 3 // EXTRIA early-pay fee in %, set in admin Settings › Payments & Financing
export const eur = (n: number) => "€" + n.toLocaleString("en-GB", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })
export const feeOf = (p: Payout) => Math.round(p.amount * p.fee) / 100

const lyon: Site = { name: "Lyon Distribution Centre", entrance: "Front gate on Rue de l’Industrie (back entrance closed for works)", checkin: "Ring the bell at dock 3", hours: "Mon–Sat 06:00–14:00", safety: "Safety shoes required" }
const bcnPharma: Site = { name: "Iberia Pharma Labs · Barcelona warehouse", entrance: "Gate 4 on Carrer de Pallars 12 (side street)", checkin: "Show the delivery number and driver ID at the security booth", hours: "Mon–Fri 07:00–15:00", safety: "Hi-vis vest required" }
const generic = (name: string): Site => ({ name, entrance: "Main gate", checkin: "Ask at reception", hours: "Mon–Fri 08:00–17:00", safety: "No special rules" })

const seedJobs: Job[] = [
  { id: "o1", ref: "EX-24083", from: "Barcelona, ES", to: "Munich, DE", customer: "Barcelona Tech Distribution", goods: "Laptops with lithium batteries · 6 pallets · 1,100 kg", category: "Electronics · Lithium batteries", needs: "Light Commercial",
    pickup: "Tomorrow 09:00", deliverBy: "Thu 18:00", price: 1690, expires: 42, docs: ["Lithium battery declaration (UN3481)", "Commercial invoice", "Packing list"],
    van: "", driver: "", status: "Offer", progress: 0, eta: "", pickupSite: generic("Barcelona Tech · Zona Franca warehouse"), dropSite: generic("Munich Logistics Park, Hall B"), room: [], cmr: [], history: [{ when: "Today 10:12", text: "Offer sent by EXTRIA" }] },
  { id: "o2", ref: "EX-24091", from: "Valencia, ES", to: "Marseille, FR", customer: "Valencia Fresh Foods", goods: "Fresh citrus · 10 pallets · 5,200 kg", category: "Food (chilled, 4–8 °C)", needs: "Refrigerated van",
    pickup: "Wed 06:00", deliverBy: "Wed 18:00", price: 1240, expires: 118, docs: ["Health certificate", "Phytosanitary certificate", "CMR waybill"],
    van: "", driver: "", status: "Offer", progress: 0, eta: "", pickupSite: generic("Valencia Fresh Foods · Packing house"), dropSite: generic("Marché d’Intérêt National, Marseille"), room: [], cmr: [], history: [{ when: "Today 09:40", text: "Offer sent by EXTRIA" }] },
  { id: "d1", unread: 2, ref: "EX-24081", from: "Barcelona, ES", to: "Lyon, FR", customer: "Iberia Pharma Labs", goods: "Medical devices · 4 pallets · 620 kg", category: "Pharma (2–8 °C)", needs: "Refrigerated van",
    pickup: "Today 08:00", deliverBy: "Today 16:30", price: 1190, docs: ["Commercial invoice", "Temperature log", "CMR waybill"],
    van: "7310 HJP", driver: "Carlos Romero", status: "On the Road", progress: 0.62, eta: "Today 16:05", risk: "Heavy traffic near Perpignan · about 25 min late",
    pickupSite: bcnPharma, dropSite: lyon,
    room: [{ who: "AI Helper", text: "Heavy traffic near Perpignan. New arrival time 16:05. The customer has been told.", time: "12:18" }, { who: "Laura Méndez (customer)", text: "Please call the Lyon warehouse 30 minutes before arrival.", time: "12:24" }, { who: "Lucía Navarro (you)", text: "Noted, Carlos will call ahead.", time: "12:26" }],
    cmr: [["Sender (customer)", "Signed"], ["Carrier (you)", "Signed"], ["Receiver", "At delivery"]],
    history: [{ when: "Yesterday 17:02", text: "You accepted the job" }, { when: "Yesterday 17:03", text: "Van 7310 HJP and Carlos Romero added" }, { when: "Today 08:04", text: "Picked up · CMR signed by sender" }, { when: "Today 12:18", text: "Delay warning: about 25 minutes" }] },
  { id: "d7", ref: "EX-24086", from: "Barcelona, ES", to: "Lyon, FR", customer: "Iberia Pharma Labs", goods: "Lab samples · 2 pallets · 240 kg", category: "Pharma (2–8 °C)", needs: "Refrigerated van",
    pickup: "Today 13:00", deliverBy: "Today 20:30", price: 880, docs: ["Commercial invoice", "Temperature log", "CMR waybill"],
    van: "4821 KLM", driver: "", status: "Assigned", progress: 0.03, eta: "Today 20:30", pickupSite: bcnPharma, dropSite: lyon,
    room: [{ who: "AI Helper", text: "Reminder: pickup at 13:00. No driver has been added yet.", time: "09:45" }],
    cmr: [["Sender (customer)", "Waiting"], ["Carrier (you)", "Waiting"], ["Receiver", "At delivery"]],
    history: [{ when: "Today 09:30", text: "You accepted the job with van 4821 KLM" }] },
  { id: "d5", ref: "EX-24078", from: "Barcelona, ES", to: "Toulouse, FR", customer: "Iberia Pharma Labs", goods: "Medical devices · 3 pallets", category: "Pharma (2–8 °C)", needs: "Refrigerated van",
    pickup: "Fri 07:00", deliverBy: "Fri 15:00", price: 560, docs: ["Commercial invoice", "Temperature log", "CMR waybill"],
    van: "7310 HJP", driver: "Andrei Popa", status: "Delivered", progress: 1, eta: "Delivered Fri 14:12", pickupSite: bcnPharma, dropSite: generic("Toulouse Health Hub"),
    room: [{ who: "Andrei Popa (driver)", text: "Delivered. Signed by M. Dubois.", time: "Fri 14:12" }],
    cmr: [["Sender (customer)", "Signed"], ["Carrier (you)", "Signed"], ["Receiver", "Signed"]],
    pod: { signedBy: "M. Dubois", time: "Fri 14:12", photos: 3 }, rating: { stars: 5, text: "On time and very careful with the cold chain." },
    history: [{ when: "Fri 07:02", text: "Picked up" }, { when: "Fri 14:12", text: "Delivered · proof of delivery uploaded by Andrei Popa" }, { when: "Fri 16:40", text: "Customer rated your company ★ 5" }] },
  { id: "d9", ref: "EX-24074", from: "Madrid, ES", to: "Zaragoza, ES", customer: "Andalucía Olive Co.", goods: "Olive oil tins · 8 pallets", category: "Food (dry)", needs: "Light Commercial",
    pickup: "Mon 08:00", deliverBy: "Mon 14:00", price: 640, docs: ["Commercial invoice", "CMR waybill"],
    van: "4821 KLM", driver: "Carlos Romero", status: "Delivered", progress: 1, eta: "Delivered Mon 13:20", pickupSite: generic("Andalucía Olive Co. · Madrid depot"), dropSite: generic("Zaragoza Plaza logistics"),
    room: [], cmr: [["Sender (customer)", "Signed"], ["Carrier (you)", "Signed"], ["Receiver", "Signed"]],
    pod: { signedBy: "J. Lasheras", time: "Mon 13:20", photos: 2 }, rating: { stars: 4, text: "Good, a little late calling ahead." },
    history: [{ when: "Mon 08:05", text: "Picked up" }, { when: "Mon 13:20", text: "Delivered · proof of delivery uploaded by Carlos Romero" }] },
]

const seedPayouts: Payout[] = [
  { id: "p1", jobId: "d5", ref: "EX-24078", customer: "Iberia Pharma Labs", amount: 560, terms: "30 days", due: "9 Jan 2027", customerPaid: false, choice: "Not chosen", fee: FEE, status: "Choose how to be paid", invoice: true, proof: true,
    history: [{ when: "Fri 14:12", text: "Delivered · proof of delivery checked" }, { when: "Fri 16:05", text: "Your invoice was linked to the delivery" }] },
  { id: "p2", jobId: "d9", ref: "EX-24074", customer: "Andalucía Olive Co.", amount: 640, terms: "On delivery", due: "Paid at delivery", customerPaid: true, choice: "Not chosen", fee: 0, status: "Upload your invoice", invoice: false, proof: true,
    history: [{ when: "Mon 13:20", text: "Delivered · proof of delivery checked" }, { when: "Mon 13:25", text: "The customer has paid" }] },
  { id: "p3", jobId: "d1", ref: "EX-24081", customer: "Iberia Pharma Labs", amount: 1190, terms: "30 days", due: "After delivery", customerPaid: false, choice: "Not chosen", fee: FEE, status: "Delivery running", invoice: false, proof: false, history: [] },
  { id: "p4", ref: "EX-24030", customer: "Valencia Fresh Foods", amount: 980, terms: "60 days", due: "27 Jan 2027", customerPaid: false, choice: "Wait", fee: 0, status: "On Hold", invoice: true, proof: false, reason: "The proof of delivery photo is missing the receiver’s signature.",
    history: [{ when: "28 Nov", text: "Delivered" }, { when: "28 Nov", text: "You chose Wait" }, { when: "29 Nov", text: "EXTRIA Finance put the payment on hold" }] },
  { id: "p5", ref: "EX-24012", customer: "Barcelona Tech Distribution", amount: 1420, terms: "60 days", due: "15 Jan 2027", customerPaid: false, choice: "Wait", fee: 0, status: "Scheduled", invoice: true, proof: true,
    history: [{ when: "16 Nov", text: "Delivered" }, { when: "16 Nov", text: "You chose Wait · full amount on 15 Jan 2027" }] },
  { id: "p6", ref: "EX-24005", customer: "Valencia Fresh Foods", amount: 920, terms: "30 days", due: "12 Dec 2026", customerPaid: false, choice: "Pay now", fee: 2.5, status: "Paid Early", paidBy: "Transcash", invoice: true, proof: true, paidOn: "14 Nov",
    history: [{ when: "12 Nov", text: "Delivered" }, { when: "12 Nov", text: "You chose Pay me now" }, { when: "13 Nov", text: "EXTRIA arranged early payment with Transcash · fee 2.5%" }, { when: "14 Nov", text: "€897 paid to your bank account" }] },
  { id: "p7", ref: "EX-23977", customer: "Barcelona Tech Distribution", amount: 1330, terms: "On delivery", due: "Paid at delivery", customerPaid: true, choice: "Not chosen", fee: 0, status: "Paid", invoice: true, proof: true, paidOn: "28 Nov",
    history: [{ when: "27 Nov", text: "Delivered · the customer had already paid" }, { when: "28 Nov", text: "€1,330 paid in full · no fee" }] },
]

const seed = {
  me: "Owner" as "Owner" | "Dispatcher",
  jobs: seedJobs,
  payouts: seedPayouts,
  extras: [
    { id: "x1", ref: "EX-23977", kind: "Waiting time", amount: 80, text: "Driver waited 2 hours at pickup.", status: "Sent", when: "Today" },
    { id: "x2", ref: "EX-23950", kind: "Extra stop", amount: 45, text: "Customer asked for a second drop-off in Girona.", status: "Accepted", when: "2 Dec", answer: "Added to your next payout." },
  ] as Extra[],
  calls: [
    { id: "c1", dir: "Outgoing", who: "David Klein · EXTRIA Finance", topic: "Why is my payout on hold?", ref: "EX-24030", length: "4:40", when: "Today 09:18",
      summary: "You asked why EX-24030 is on hold. David explained the receiver’s signature is missing on the proof of delivery. You will ask the driver to upload the signed copy today.",
      lines: [["System", "This call is recorded."], ["You", "Hola, why is EX-24030 still on hold?"], ["David", "The receiver’s signature is missing on the proof of delivery."], ["You", "I will ask the driver to upload it today."], ["David", "Thank you. We pay as soon as it is checked."]], actions: ["Ask the driver to upload the signed delivery note"] },
    { id: "c2", dir: "Incoming", who: "Raúl Campos · EXTRIA Dispatch", topic: "Backup van for Valencia job", ref: "EX-24060", length: "2:05", when: "Yesterday 16:40",
      summary: "EXTRIA asked if you had a refrigerated van free tomorrow morning. You offered 7310 HJP from 09:00.",
      lines: [["System", "This call is recorded."], ["Raúl", "Hello Lucía, do you have a refrigerated van free tomorrow morning?"], ["You", "Yes, 7310 HJP from 09:00."], ["Raúl", "Perfect, I will send the offer."]], actions: [] },
    { id: "c3", dir: "Missed", who: "EXTRIA Support", topic: "Missed call", ref: "", length: "0:00", when: "Mon 11:02", summary: "EXTRIA Support called and you did not answer. They left a message in your notifications.", lines: [], actions: ["Call EXTRIA back"] },
  ] as Call[],
  notifs: [
    { id: "n1", text: "New job offer: Barcelona → Munich, €1,690", when: "10 min ago", link: "/portal/carrier/jobs/o1", read: false },
    { id: "n2", text: "EX-24078 delivered. Choose how you want to be paid.", when: "Fri", link: "/portal/carrier/payments/p1", read: false },
    { id: "n3", text: "Van 1209 GTR papers expire on 15 Dec. Upload the new ones.", when: "Mon", link: "/portal/carrier/fleet/van/1209-gtr", read: false },
    { id: "n4", text: "EX-24030 payment is on hold. Reply to Finance.", when: "29 Nov", link: "/portal/carrier/payments/p4", read: true },
  ] as Notif[],
  vans: [
    { plate: "4821 KLM", type: "Light Commercial", capacity: "3.5 t", papers: "Valid", expiry: "30 Jun 2027", branded: true, status: "On the Road" },
    { plate: "7310 HJP", type: "Refrigerated van", capacity: "3.5 t · 2–8 °C", papers: "Valid", expiry: "12 Mar 2027", branded: true, status: "On the Road" },
    { plate: "1209 GTR", type: "Van", capacity: "1.2 t", papers: "Expiring Soon", expiry: "15 Dec 2026", branded: false, status: "Available" },
  ] as Van[],
  brandApps: [
    { id: "b1", plate: "1209 GTR", kmMonth: 6500, status: "Wrap booked", applied: "2 Dec 2026", wrap: { date: "Fri 19 Dec, 09:00", place: "SignFleet Wraps, Calle de Alcalá 410, Madrid" }, photos: 0,
      history: [{ when: "2 Dec 10:14", text: "You applied for EXTRIA branding" }, { when: "3 Dec 16:02", text: "Approved by EXTRIA (Elena Ruiz)" }, { when: "3 Dec 16:05", text: "Wrap booked: Fri 19 Dec, 09:00 at SignFleet Wraps, Madrid" }] },
    { id: "b0", plate: "4821 KLM", kmMonth: 9800, status: "Branded", applied: "4 Feb 2026", photos: 4, history: [{ when: "4 Feb", text: "You applied" }, { when: "5 Feb", text: "Approved by EXTRIA" }, { when: "12 Feb", text: "Wrapped, photos sent" }, { when: "13 Feb", text: "Branding confirmed. Kilometres count from today." }] },
    { id: "bx", plate: "7310 HJP", kmMonth: 8600, status: "Branded", applied: "4 Feb 2026", photos: 4, history: [{ when: "4 Feb", text: "You applied" }, { when: "5 Feb", text: "Approved by EXTRIA" }, { when: "12 Feb", text: "Wrapped, photos sent" }, { when: "13 Feb", text: "Branding confirmed. Kilometres count from today." }] },
  ] as BrandApp[],
  brandStatements: [
    { id: "s11", month: "November 2026", vans: [["4821 KLM", 9820], ["7310 HJP", 8600]], rate: 0.04, bonus: 736.8, status: "Being paid", history: [{ when: "1 Dec", text: "Statement sent" }] },
    { id: "s10", month: "October 2026", vans: [["4821 KLM", 9105], ["7310 HJP", 8000]], rate: 0.04, bonus: 684.2, status: "Paid", history: [{ when: "1 Nov", text: "Statement sent" }, { when: "15 Nov", text: "Paid to CaixaBank · 4410" }] },
    { id: "s09", month: "September 2026", vans: [["4821 KLM", 8420], ["7310 HJP", 8247]], rate: 0.04, bonus: 666.68, status: "Adjusted", dispute: "GPS was off on 7310 HJP for two days (12–13 Sep). We drove about 365 km more.", answer: "Checked against the driver app trips. 365 km added (+€14.60).",
      history: [{ when: "1 Oct", text: "Statement sent: €652.08" }, { when: "3 Oct", text: "You disputed: GPS was off on 7310 HJP for two days" }, { when: "6 Oct", text: "EXTRIA adjusted: +365 km, +€14.60. New total €666.68" }, { when: "15 Oct", text: "Paid to CaixaBank · 4410" }] },
  ] as BrandStatement[],
  drivers: [
    { name: "Carlos Romero", phone: "+34 611 204 118", language: "Spanish", licence: "C1 · valid to 2029", account: "Active", status: "On the Road", trips: 64 },
    { name: "Andrei Popa", phone: "+34 622 900 413", language: "Romanian", licence: "C1 · valid to 2028", account: "Active", status: "Available", trips: 51 },
    { name: "Hugo Martín", phone: "+34 633 118 002", language: "Spanish", licence: "B · valid to 2031", account: "Active", status: "Off today", trips: 31 },
  ] as Driver[],
  logins: [
    { name: "Lucía Navarro", email: "lucia@iberiaexpress.es", phone: "+34 600 118 421", role: "Owner", status: "Active", since: "Jan 2026" },
    { name: "Marcos Vidal", email: "dispatch@iberiaexpress.es", phone: "+34 644 310 822", role: "Carrier dispatcher", status: "Active", since: "Mar 2026" },
  ] as Login[],
  docs: [
    { name: "Company registration", expiry: "Checked 11 Sep 2026", status: "Passed" },
    { name: "Transport licence", expiry: "Expires 14 Mar 2028", status: "Valid" },
    { name: "Goods-in-transit insurance", expiry: "Expires 30 Jun 2027", status: "Valid" },
    { name: "Owner ID (Lucía Navarro)", expiry: "Expires 02 Aug 2030", status: "Valid" },
  ] as Doc[],
  bank: { iban: "ES76 •••• •••• 4410", bank: "CaixaBank", owner: "Iberia Express Cargo S.L.", pending: null as null | { iban: string; bank: string; when: string } },
  activity: [] as Hist[],
}

export type CarrierState = typeof seed
let state: CarrierState = seed
const subs = new Set<() => void>()
const subscribe = (f: () => void) => { subs.add(f); return () => { subs.delete(f) } }

export const carrierStore = {
  get: () => state,
  set: (fn: (s: CarrierState) => CarrierState) => { state = fn(state); subs.forEach((f) => f()) },
}
export const useCarrier = () => useSyncExternalStore(subscribe, () => state)

export const now = () => new Date().toTimeString().slice(0, 5)

/** Update one job and add a line to its history. */
export const updateJob = (id: string, patch: Partial<Job>, text?: string) =>
  carrierStore.set((s) => ({ ...s, jobs: s.jobs.map((j) => (j.id === id ? { ...j, ...patch, history: text ? [...j.history, { when: `Today ${now()}`, text }] : j.history } : j)) }))

/** Update one payout and add a line to its history. */
export const updatePayout = (id: string, patch: Partial<Payout>, text?: string) =>
  carrierStore.set((s) => ({ ...s, payouts: s.payouts.map((p) => (p.id === id ? { ...p, ...patch, history: text ? [...p.history, { when: `Today ${now()}`, text }] : p.history } : p)) }))

export const updateBrandApp = (id: string, patch: Partial<BrandApp>, text?: string) =>
  carrierStore.set((s) => ({ ...s, brandApps: s.brandApps.map((b) => (b.id === id ? { ...b, ...patch, history: text ? [...b.history, { when: `Today ${now()}`, text }] : b.history } : b)) }))

export const notify = (text: string, link: string) =>
  carrierStore.set((s) => ({ ...s, notifs: [{ id: "n" + Date.now(), text, when: "Just now", link, read: false }, ...s.notifs] }))
