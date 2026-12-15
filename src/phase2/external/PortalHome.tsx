import { useNavigate } from "react-router"
import { Building2, Truck, Smartphone, Monitor, ArrowRight, ShieldCheck } from "lucide-react"
import Logo from "@/components/common/Logo"
import Text from "@/components/ui/Text"
import Button from "@/components/ui/Button"

const apps = [
  { who: "Customer", icon: Building2, items: [
    ["Website", Monitor, "/portal/customer", "Book, track, documents, invoices"],
    ["Sign-up & KYC / KYB", ShieldCheck, "/portal/customer/signup", "From the invitation link"],
    ["Mobile app", Smartphone, "/portal/customer-app", "Same account on the phone"],
  ] },
  { who: "Carrier", icon: Truck, items: [
    ["Website", Monitor, "/portal/carrier", "Jobs, vans, drivers, payments"],
    ["Sign-up & KYC / KYB", ShieldCheck, "/portal/carrier/signup", "From the invitation link"],
    ["Mobile app", Smartphone, "/portal/carrier-app", "Owner and carrier dispatcher"],
  ] },
  { who: "Driver", icon: Smartphone, items: [
    ["Mobile app", Smartphone, "/portal/driver-app", "Job, trip, chat, proof of delivery"],
  ] },
] as const

export default function PortalHome() {
  const go = useNavigate()
  return (
    <div className="h-full overflow-auto bg-sidebar">
      <div className="mx-auto flex max-w-5xl flex-col gap-8 px-8 py-12">
        <div className="flex items-center justify-between">
          <div className="w-36"><Logo /></div>
          <Button onClick={() => go("/dashboard")} className="rounded-lg border border-white/15 px-4 py-2 text-sm font-semibold text-white/80 hover:text-white">
            ← Back to the EXTRIA team platform
          </Button>
        </div>
        <div>
          <Text as="h1" className="text-3xl font-bold text-white">Apps for people outside EXTRIA</Text>
          <Text className="mt-2 text-base text-white/55">Customers, carriers and drivers each get their own simple login. Pick one to open it.</Text>
        </div>
        <div className="grid grid-cols-3 gap-5">
          {apps.map((a) => (
            <div key={a.who} className="flex flex-col gap-3 rounded-2xl bg-sidebar-hover p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-white"><a.icon size={19} /></div>
                <Text className="text-lg font-bold text-white">{a.who}</Text>
              </div>
              {a.items.map(([name, Icon, to, desc]) => (
                <Button key={to} onClick={() => go(to)} className="group flex items-center gap-3 rounded-xl bg-white/5 px-4 py-3 text-left hover:bg-white/10">
                  <Icon size={17} className="text-white/50" />
                  <div className="flex-1">
                    <Text className="text-sm font-semibold text-white">{name}</Text>
                    <Text className="text-xs text-white/45">{desc}</Text>
                  </div>
                  <ArrowRight size={15} className="text-white/30 group-hover:text-white" />
                </Button>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
