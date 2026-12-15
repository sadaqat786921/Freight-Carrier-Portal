import { ALL_ACCESS, ROLE_PRESETS } from "@/mock/Settings"
import type { Role } from "@/types/Settings"
export function defaultAccess(role: Role) {
  return [...(ROLE_PRESETS[role] || ALL_ACCESS)]
}
export function genPassword() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789!@#$"
  return Array.from(
    { length: 14 },
    () => chars[Math.floor(Math.random() * chars.length)],
  ).join("")
}
