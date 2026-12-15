import { useSyncExternalStore } from "react"
import { financeSettings, invoices as invoiceSeed, payouts as payoutSeed } from "@/phase2/data"

/**
 * Tiny shared store so a change on one screen shows on every other screen
 * (for example, approving a payout on its page updates the Payments list).
 * Replace with API calls + RTK Query cache when the backend is connected.
 */
function createStore<T>(initial: T) {
  let value = initial
  const subs = new Set<() => void>()
  return {
    get: () => value,
    set: (next: T | ((v: T) => T)) => {
      value = typeof next === "function" ? (next as (v: T) => T)(value) : next
      subs.forEach((f) => f())
    },
    use: () =>
      useSyncExternalStore(
        (f) => {
          subs.add(f)
          return () => subs.delete(f)
        },
        () => value,
      ),
  }
}

export type Payout = (typeof payoutSeed)[number]
export const payoutStore = createStore<Payout[]>(payoutSeed as Payout[])
export const invoiceStore = createStore(invoiceSeed.map((i) => ({ ...i, reminders: 0 })))

export const now = () => new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })
export const financeStore = createStore({ ...financeSettings })

/** Money helpers for early pay. */
export const amountOf = (s: string) => Number(s.replace(/[^0-9.]/g, ""))
export const eur = (n: number) => "€" + n.toLocaleString("en-GB", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })
export const feeOf = (p: Payout) => (amountOf(p.amount) * p.fee) / 100
/** Next step after the payout is approved, based on the carrier's choice and whether the customer has paid. */
export const afterApproval = (p: Payout): Partial<Payout> =>
  p.customerPaid ? { status: "Paid", funding: "Standard", fee: 0 }
  : p.wants === "Pay now" ? { status: "Choose Funding" }
  : { status: "Scheduled" }
