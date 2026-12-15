import { useNavigate } from "react-router"
import type { Page } from "@/types/navigation"
import { routes } from "@/router/routes"
export default function useNavigation() {
  const navigate = useNavigate()
  return (page: Page) => navigate(routes[page])
}
