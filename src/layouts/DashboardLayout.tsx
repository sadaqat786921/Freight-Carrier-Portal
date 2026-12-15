import { notify } from "@/components/ui/Toaster"
import cn from "@/utils/cn"
import Button from "@/components/ui/Button"
import InputControl from "@/components/ui/InputControl"
import Text from "@/components/ui/Text"
import { Outlet, useLocation, useNavigate } from "react-router"
import { Settings, LogOut, Search, Bell, ChevronDown, Smartphone } from "lucide-react"
import { useAppDispatch, useAppSelector } from "@/hooks/store"
import { signedOut } from "@/store/authSlice"
import { setAccountMenuOpen as toggleAccountMenu, setViewAs } from "@/store/uiSlice"
import { ROLE_PRESETS, SettingsData15 } from "@/mock/Settings"
import { baseApi } from "@/services/baseApi"
import { routes } from "@/router/routes"
import { navGroups, navItems, navBadges } from "@/mock/navigation"

import Logo from "@/components/common/Logo"
import Pill from "@/components/ui/Badge"
import type { Page } from "@/types/navigation"
import CallBar from "@/phase2/CallBar"

export default function DashboardLayout() {
  const location = useLocation()
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const rawPage = location.pathname.replace("/provider/", "/").split("/")[1]
  const currentPage = (rawPage === "drivers" || rawPage === "vans" ? "carriers" : rawPage) as Page
  const onNavigate = (page: Page) => navigate(routes[page])
  const viewAsEarly = useAppSelector((state) => state.ui.viewAs)
  const canSeeEarly = (id: string) => viewAsEarly === "Admin" || (ROLE_PRESETS[viewAsEarly] || []).includes(id)
  const pageTitle =
    currentPage === "automation"
      ? "Automation"
      : navItems.find((item) => item.id === currentPage)?.label || ""
  const pagePill =
    currentPage === "dashboard"
      ? { label: "Live", variant: "brand" as const }
      : undefined
  const topAction =
    currentPage === "dashboard" && canSeeEarly("find-leads") ? (
      <Button
        onClick={() => onNavigate("find-leads")}
        className={cn(
          "flex items-center gap-1.5 px-4 py-2.5 text-sm font-bold rounded-lg transition-all bg-brand text-white hover:bg-brand-hover",
          "preserve-264",
        )}
      >
        <span className="text-base leading-none">+</span> Find Leads
      </Button>
    ) : undefined
  const accountMenuOpen = useAppSelector((state) => state.ui.accountMenuOpen)
  const viewAs = useAppSelector((state) => state.ui.viewAs)
  const allowed = ROLE_PRESETS[viewAs] || []
  const canSee = (id: string) =>
    viewAs === "Admin" ||
    (id === "settings"
      ? allowed.some((a) => a.startsWith("settings-"))
      : allowed.includes(id))
  const setAccountMenuOpen = (open: boolean) =>
    dispatch(toggleAccountMenu(open))
  const logout = () => {
    dispatch(signedOut())
    dispatch(baseApi.util.resetApiState())
    setAccountMenuOpen(false)
    navigate(routes.login)
  }

  return (
    <div className="extria-shell">
      {/* Sidebar */}
      <aside className="extria-sidebar">
        <div className="extria-logo-block">
          <Logo />
        </div>

        <div className="extria-nav-section extria-nav-scroll">
          {navGroups
            .map((g) => ({ ...g, items: g.items.filter((i) => canSee(i.id)) }))
            .filter((g) => g.items.length > 0)
            .map((group) => (
            <div key={group.label} className="extria-nav-group">
              <Text className="extria-nav-label">{group.label}</Text>
              <nav className="extria-nav">
                {group.items.map(({ id, label, icon: Icon }) => {
                  const active = currentPage === id
                  const count = navBadges[id] || 0
                  return (
                    <Button
                      key={id}
                      onClick={() => onNavigate(id as Page)}
                      className={
                        active
                          ? "extria-nav-item extria-nav-item--active"
                          : "extria-nav-item"
                      }
                    >
                      <Icon size={17} />
                      {label}
                      {count > 0 && (
                        <span
                          className={
                            active
                              ? "extria-badge extria-badge--active"
                              : id === "alerts"
                                ? "extria-badge extria-badge--alert"
                                : "extria-badge"
                          }
                        >
                          {count}
                        </span>
                      )}
                    </Button>
                  )
                })}
              </nav>
            </div>
          ))}
        </div>

        {/* Profile card */}
        <div className="extria-profile-area">
          <div className="extria-profile-divider" />
          <Button
            className={
              accountMenuOpen
                ? "extria-profile-btn extria-profile-btn--open"
                : "extria-profile-btn"
            }
            onClick={() => setAccountMenuOpen(!accountMenuOpen)}
          >
            <div className="extria-avatar">AF</div>
            <div className="extria-profile-text">
              <Text className="extria-profile-name">Albert Flores</Text>
              <Text className="extria-profile-role">
                {viewAs === "Admin" ? "Administrator" : `Viewing as ${viewAs}`}
              </Text>
            </div>
            <ChevronDown
              size={14}
              className={`shrink-0 text-white/40 transition-transform ${
                accountMenuOpen ? "rotate-180" : ""
              }`}
            />
          </Button>

          {accountMenuOpen && (
            <div className="extria-account-menu">
              <Button
                className="extria-account-item"
                onClick={() => {
                  onNavigate("settings")
                  setAccountMenuOpen(false)
                }}
              >
                <Settings size={15} /> Settings
              </Button>
              <Button
                className="extria-account-item"
                onClick={() => {
                  navigate("/portal")
                  setAccountMenuOpen(false)
                }}
              >
                <Smartphone size={15} /> Customer, Carrier & Driver apps
              </Button>
              <div className="extria-menu-divider" />
              <Text className="extria-viewas-label">VIEW AS ROLE</Text>
              <div className="extria-viewas-list">
                {SettingsData15.map((r) => (
                  <Button
                    key={r}
                    className={
                      r === viewAs
                        ? "extria-account-item extria-viewas-item--active"
                        : "extria-account-item"
                    }
                    onClick={() => {
                      dispatch(setViewAs(r))
                      setAccountMenuOpen(false)
                      navigate(routes.dashboard)
                    }}
                  >
                    {r}
                  </Button>
                ))}
              </div>
              <div className="extria-menu-divider" />
              <Button
                className="extria-account-item extria-account-item--danger"
                onClick={logout}
              >
                <LogOut size={15} /> Log out
              </Button>
            </div>
          )}
        </div>
      </aside>

      {/* Main area */}
      <div className="extria-main">
        {/* Top bar */}
        <header className="extria-topbar">
          <div className="extria-topbar-title">
            {pageTitle && (
              <Text as="h1" className="extria-page-title">
                {pageTitle}
              </Text>
            )}
            {pagePill && (
              <Pill variant={pagePill.variant || "brand"}>
                {pagePill.label}
              </Pill>
            )}
          </div>
          <div className={cn("preserve-265")} />
          <div className="extria-search-wrap">
            <Search size={14} className="extria-search-icon" />
            <InputControl
              type="text"
              placeholder="Go to a section..."
              aria-label="Go to a section"
              className="extria-search-input"
              onKeyDown={(e) => {
                if (e.key !== "Enter") return
                const q = e.currentTarget.value.trim().toLowerCase()
                const hit = navItems.find(
                  (item) => canSee(item.id) && item.label.toLowerCase().includes(q),
                )
                if (q && hit) {
                  onNavigate(hit.id as Page)
                  e.currentTarget.value = ""
                } else notify("No section matches that. Try Deliveries, Carriers or Pipeline.")
              }}
            />
          </div>
          <Button
            className="extria-bell-btn"
            aria-label="Alerts"
            onClick={() =>
              canSee("alerts") ? onNavigate("alerts" as Page) : notify("No new notifications")
            }
          >
            <Bell size={18} />
            <span className="extria-bell-dot" />
          </Button>
          <Button
            className="extria-topbar-avatar"
            onClick={() => setAccountMenuOpen(!accountMenuOpen)}
          >
            AF
          </Button>
          {topAction && <div className={cn("preserve-266")}>{topAction}</div>}
        </header>

        <main className="extria-content">
          <Outlet />
          <CallBar />
        </main>
      </div>
    </div>
  )
}
