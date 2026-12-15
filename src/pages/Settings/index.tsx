import SettingsView from "@/components/common/Settings/SettingsView"
import useSettingsData from "@/hooks/useSettingsData"
export default function Settings() {
  const data = useSettingsData()
  return <SettingsView data={data} />
}
