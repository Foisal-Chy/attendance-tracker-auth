import { createContext, useContext } from "react"

export const AuthContext = createContext({ user: null, loading: true })
// যেকোনো component-এ useAuth() লিখে user পাওয়া যায়
export function useAuth() {
  return useContext(AuthContext)
}
