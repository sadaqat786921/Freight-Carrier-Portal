import { z } from "zod"

export const settingsSchema = z.object({
  name: z.string().trim().min(1, "Enter a name."),
  role: z.enum(["Admin", "Sales & Lead-Gen", "Dispatcher", "Operations Manager", "Support", "Finance", "AI Admin", "Data Analyst", "Security Admin"]),
  email: z.email("Enter a valid email address."),
  password: z.string().min(1, "Enter a password."),
  access: z.array(z.string()),
})
export const settingsBasicSchema = settingsSchema.pick({
  name: true,
  role: true,
})
export const settingsCredentialsSchema = settingsSchema.pick({
  email: true,
  password: true,
})
export type SettingsValues = z.infer<typeof settingsSchema>
