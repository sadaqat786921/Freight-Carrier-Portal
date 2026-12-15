import { useNavigate } from "react-router"
import { routes, providerRoutes } from "@/router/routes"

import FindLeadsView from "@/components/common/FindLeads/FindLeadsView"
import useFindLeadsData from "@/hooks/useFindLeadsData"
import useNavigation from "@/hooks/useNavigation"
import useLeadType from "@/hooks/useLeadType"
export default function FindLeads() {
  const data = useFindLeadsData()
  const navigate = useNavigate()
  const [leadType] = useLeadType()
  return (
    <FindLeadsView
      data={data}
      onViewLeads={() =>
        navigate(
          leadType === "provider" ? providerRoutes.myLeads : routes["my-leads"],
        )
      }
    />
  )
}
