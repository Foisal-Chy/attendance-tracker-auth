import { useEffect } from "react"
import type { ReactNode } from "react"
import { Link } from "react-router-dom"
import { signOut } from "firebase/auth"
import { auth } from "@/lib/firebase"
import { useAuth } from "@/context/auth"
import { Button } from "@/components/ui/button"

type PageLayoutProps = {
  title: string
  children: ReactNode
}

export default function PageLayout({ title, children }: PageLayoutProps) {
  const { user } = useAuth()
  useEffect(() => {
    document.title = `${title} | Attendance Tracker`
  }, [title])

  return (
    <div className="min-h-screen bg-muted/40">
      <header className="border-b bg-background">
        <div className="mx-auto flex max-w-3xl items-center justify-between p-4">
          <Link to="/" className="text-lg font-bold">
            📅 Attendance Tracker
          </Link>
          <div className="flex items-center gap-2">
            <span className="hidden text-sm text-muted-foreground sm:inline">{user?.email}</span>
            <Button asChild size="sm">
              <Link to="/add">+ Add Course</Link>
            </Button>
            <Button size="sm" variant="outline" onClick={() => signOut(auth)}>
              Logout
            </Button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-3xl space-y-4 p-4">
        <h1 className="text-2xl font-bold">{title}</h1>
        {children}
      </main>
    </div>
  )
}
