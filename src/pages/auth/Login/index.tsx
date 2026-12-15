import LoginView from "@/components/common/Login/LoginView"
import useNavigation from "@/hooks/useNavigation"
export default function Login() {
  const onNavigate = useNavigation()
  return <LoginView onNavigate={onNavigate} />
}
