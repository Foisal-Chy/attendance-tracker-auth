import { Routes, Route } from "react-router-dom"
import { isFirebaseConfigured } from "@/lib/firebase"
import AuthProvider from "@/context/AuthProvider"
import { ProtectedRoute, PublicOnlyRoute } from "@/components/RouteGuards"
import SetupNeeded from "@/components/SetupNeeded"
import Login from "@/pages/Login"
import Signup from "@/pages/Signup"
import Tracker from "@/Tracker"

export default function App() {
 
  if (!isFirebaseConfigured) return <SetupNeeded />

  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<PublicOnlyRoute><Login /></PublicOnlyRoute>} />
        <Route path="/signup" element={<PublicOnlyRoute><Signup /></PublicOnlyRoute>} />
        {}
        <Route path="/*" element={<ProtectedRoute><Tracker /></ProtectedRoute>} />
      </Routes>
    </AuthProvider>
  )
}
