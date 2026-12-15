import { Navigate, Outlet, useLocation } from "react-router"
import { useAppSelector } from "@/hooks/store"
import { routes } from "@/router/routes"
export default function ProtectedRoute() {
  const user = useAppSelector((state) => state.auth.user)
  const location = useLocation()
  return user ? (
    <Outlet />
  ) : (
    <Navigate
      to={routes.login}
      replace
      state={{ from: location.pathname + location.search }}
    />
  )
}
