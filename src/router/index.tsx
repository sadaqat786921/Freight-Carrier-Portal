import { createBrowserRouter, createHashRouter, Navigate } from "react-router"
const createRouter = import.meta.env.VITE_HASH_ROUTER ? createHashRouter : createBrowserRouter

/*
 * EXTRIA Carrier Portal. This repo opens only the carrier side:
 * sign-in, sign-up from the invitation, the carrier website and the carrier phone app.
 * The EXTRIA admin and the other apps live in their own repos.
 */
const C = async () => await import("@/phase2/external/carrier")

export const router = createRouter([
  { path: "/", element: <Navigate to="/portal/carrier/login" replace /> },
  { path: "/portal/carrier/login", lazy: async () => ({ Component: (await C()).CarrierLogin }) },
  { path: "/portal/carrier/forgot", lazy: async () => ({ Component: (await C()).CarrierForgot }) },
  { path: "/portal/carrier/signup", lazy: async () => ({ Component: (await C()).CarrierSignup }) },
  { path: "/portal/carrier-app", lazy: async () => ({ Component: (await import("@/phase2/external/carrierApp")).CarrierApp }) },
  {
    path: "/portal/carrier",
    lazy: async () => ({ Component: (await C()).CarrierLayout }),
    children: [
      { index: true, lazy: async () => ({ Component: (await C()).CarrierHome }) },
      { path: "jobs/:id", lazy: async () => ({ Component: (await C()).CarrierJob }) },
      { path: "offers", lazy: async () => ({ Component: (await C()).CarrierOffers }) },
      { path: "deliveries", lazy: async () => ({ Component: (await C()).CarrierDeliveries }) },
      { path: "rooms", lazy: async () => ({ Component: (await C()).CarrierRooms }) },
      { path: "rooms/:id", lazy: async () => ({ Component: (await C()).CarrierRooms }) },
      { path: "alerts", lazy: async () => ({ Component: (await C()).CarrierAlerts }) },
      { path: "team", lazy: async () => ({ Component: (await C()).CarrierTeam }) },
      { path: "team/driver/new", lazy: async () => ({ Component: (await C()).CarrierAddDriver }) },
      { path: "team/member/:id", lazy: async () => ({ Component: (await C()).CarrierMember }) },
      { path: "team/:kind/:id", lazy: async () => ({ Component: (await C()).CarrierFleetItem }) },
      { path: "branding", lazy: async () => ({ Component: (await C()).CarrierBranding }) },
      { path: "branding/apply", lazy: async () => ({ Component: (await C()).CarrierBrandApply }) },
      { path: "branding/apps/:id", lazy: async () => ({ Component: (await C()).CarrierBrandApp }) },
      { path: "branding/statements/:id", lazy: async () => ({ Component: (await C()).CarrierBrandStatement }) },
      { path: "tracking", lazy: async () => ({ Component: (await C()).CarrierTracking }) },
      { path: "fleet", lazy: async () => ({ Component: (await C()).CarrierFleet }) },
      { path: "fleet/van/new", lazy: async () => ({ Component: (await C()).CarrierAddVan }) },
      { path: "fleet/:kind/:id", lazy: async () => ({ Component: (await C()).CarrierFleetItem }) },
      { path: "payments", lazy: async () => ({ Component: (await C()).CarrierPayments }) },
      { path: "payments/:id", lazy: async () => ({ Component: (await C()).CarrierPayout }) },
      { path: "report", lazy: async () => ({ Component: (await C()).CarrierReport }) },
      { path: "calls", lazy: async () => ({ Component: (await C()).CarrierCalls }) },
      { path: "calls/:id", lazy: async () => ({ Component: (await C()).CarrierCallDetail }) },
      { path: "account", lazy: async () => ({ Component: (await C()).CarrierAccount }) },
    ],
  },
  { path: "*", element: <Navigate to="/portal/carrier/login" replace /> },
])
