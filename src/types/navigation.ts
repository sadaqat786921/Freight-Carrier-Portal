export type Page = "login" | "forgot-password" | "dashboard" | "find-leads" | "my-leads" | "pipeline" | "messages" | "reports" | "settings" | "automation" | "today" | "customers" | "carriers" | "deliveries" | "alerts" | "calls" | "support" | "payments" | "email-orders" | "sites"

export type SettingsSection = "users" | "email" | "scoring" | "exclusions" | "integrations" | "suppression" | "audit" | "workflows" | "sequence" | "ai" | "automations" | "financing" | "documents"

export interface SettingsSectionItem {
  id: SettingsSection
  label: string
}
