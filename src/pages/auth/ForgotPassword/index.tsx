import ForgotPasswordView from "@/components/common/ForgotPassword/ForgotPasswordView"
import useNavigation from "@/hooks/useNavigation"
export default function ForgotPassword() {
  const onNavigate = useNavigation()
  return <ForgotPasswordView onNavigate={onNavigate} />
}
