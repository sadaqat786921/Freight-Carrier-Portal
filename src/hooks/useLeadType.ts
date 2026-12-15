import { useLocation, useNavigate } from "react-router"
import { useAppDispatch } from "@/hooks/store"
import { setLeadType } from "@/store/uiSlice"
import type { LeadType } from "@/types/leads"
export default function useLeadType(): [LeadType, (value: LeadType) => void] {
  const { pathname, search } = useLocation()
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const value: LeadType =
    pathname.startsWith("/provider/") ||
    new URLSearchParams(search).get("leadType") === "provider"
      ? "provider"
      : "shipper"
  return [
    value,
    (next) => {
      dispatch(setLeadType(next))
      const screen = pathname.replace(/^\/provider/, "")
      navigate(next === "provider" ? "/provider" + screen : screen)
    },
  ]
}
