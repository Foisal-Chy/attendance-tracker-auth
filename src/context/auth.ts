import { createContext, useContext } from "react"
import type { User } from "firebase/auth"

export type AuthContextType = {
  user: User | null // login থাকলে user, না থাকলে null
  loading: boolean // Firebase-কে জিজ্ঞেস করা শেষ হয়নি
}

export const AuthContext = createContext<AuthContextType>({ user: null, loading: true })

// যেকোনো component-এ useAuth() লিখে user পাওয়া যায়
export function useAuth() {
  return useContext(AuthContext)
}
