import { useForm } from "react-hook-form"
import {
  settingsSchema,
  settingsBasicSchema,
  settingsCredentialsSchema,
  type SettingsValues,
} from "@/validations/settings"

export default function useSettingsForm() {
  const form = useForm<SettingsValues>()
  const validate = (values: SettingsValues, step: number) => {
    form.reset(values)
    const schema =
      step === 1
        ? settingsBasicSchema
        : step === 2
          ? settingsCredentialsSchema
          : settingsSchema
    const parsed = schema.safeParse(values)
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        form.setError(issue.path[0] as keyof SettingsValues, {
          type: "validate",
          message: issue.message,
        })
      }
      return false
    }
    return true
  }
  return { ...form, validate }
}
