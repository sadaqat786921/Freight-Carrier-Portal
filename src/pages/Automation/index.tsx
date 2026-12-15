import AutomationView from "@/components/common/Automation/AutomationView"
import useAutomationData from "@/hooks/useAutomationData"
export default function Automation() {
  const data = useAutomationData()
  return <AutomationView data={data} />
}
