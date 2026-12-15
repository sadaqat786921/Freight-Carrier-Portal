import MyLeadsView from "@/components/common/MyLeads/MyLeadsView"
import useMyLeadsData from "@/hooks/useMyLeadsData"
export default function MyLeads() {
  const data = useMyLeadsData()
  return <MyLeadsView data={data} />
}
