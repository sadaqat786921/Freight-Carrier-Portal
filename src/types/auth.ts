export interface AuthUser {
  name: string
  email: string
  role: string
}
export interface LoginRequest {
  email: string
  password: string
}
export interface AuthResponse {
  user: AuthUser
  accessToken?: string
}
