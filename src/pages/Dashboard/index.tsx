import DashboardView from "@/components/common/Dashboard/DashboardView"
import useDashboardData from "@/hooks/useDashboardData"
export default function Dashboard() {
  const data = useDashboardData()
  return <DashboardView data={data} />
}
