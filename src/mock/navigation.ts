import {
  LayoutGrid,
  Sun,
  SearchCheck,
  Users,
  Kanban,
  Inbox,
  Building2,
  Truck,
  Package,
  BellRing,
  PhoneCall,
  LifeBuoy,
  Wallet,
  ChartNoAxesColumn,
  Settings,
  MailOpen,
  MapPinned,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"
export interface NavItem { id: string; label: string; icon: LucideIcon }
export const navGroups: { label: string; items: NavItem[] }[] = [
  {
    label: "MAIN MENU",
    items: [
      { id: "dashboard", label: "Dashboard", icon: LayoutGrid },
      { id: "today", label: "Today", icon: Sun },
    ],
  },
  {
    label: "SALES",
    items: [
      { id: "find-leads", label: "Find Leads", icon: SearchCheck },
      { id: "my-leads", label: "My Leads", icon: Users },
      { id: "pipeline", label: "Pipeline", icon: Kanban },
      { id: "messages", label: "Messages", icon: Inbox },
    ],
  },
  {
    label: "NETWORK",
    items: [
      { id: "customers", label: "Customers", icon: Building2 },
      { id: "carriers", label: "Carriers", icon: Truck },
    ],
  },
  {
    label: "OPERATIONS",
    items: [
      { id: "deliveries", label: "Deliveries", icon: Package },
      { id: "email-orders", label: "Email Orders", icon: MailOpen },
      { id: "alerts", label: "Alerts", icon: BellRing },
      { id: "calls", label: "Calls", icon: PhoneCall },
      { id: "support", label: "Support", icon: LifeBuoy },
      { id: "sites", label: "Site Information", icon: MapPinned },
    ],
  },
  {
    label: "FINANCE & ADMIN",
    items: [
      { id: "payments", label: "Payments", icon: Wallet },
      { id: "reports", label: "Reports", icon: ChartNoAxesColumn },
      { id: "settings", label: "Settings", icon: Settings },
    ],
  },
] 
export const navItems: NavItem[] = navGroups.flatMap((g) => g.items)
export const navBadges: Record<string, number> = { messages: 3, alerts: 4, support: 3, "email-orders": 4 }
