import { useState } from "react"
import { Link } from "react-router-dom"
import type { Course } from "@/types"
import { getStats, isAtRisk } from "@/lib/attendance"
import PageLayout from "@/components/PageLayout"
import StatCard from "@/components/StatCard"
import CourseCard from "@/components/CourseCard"
import { Button } from "@/components/ui/button"

type DashboardProps = {
  courses: Course[]
}

const FILTERS = ["All", "At risk", "Safe"]

export default function Dashboard({ courses }: DashboardProps) {
  const [filter, setFilter] = useState("All")

  // সব course মিলিয়ে মোট উপস্থিতি
  const totalClasses = courses.reduce((sum, c) => sum + getStats(c).total, 0)
  const totalPresent = courses.reduce((sum, c) => sum + getStats(c).present, 0)
  const overall = totalClasses === 0 ? 0 : Math.round((totalPresent / totalClasses) * 1000) / 10
  const riskCount = courses.filter(isAtRisk).length

  const visibleCourses = courses.filter((c) => {
    if (filter === "At risk") return isAtRisk(c)
    if (filter === "Safe") return !isAtRisk(c)
    return true
  })

  return (
    <PageLayout title="My Attendance">
      <div className="grid grid-cols-3 gap-3">
        <StatCard title="Courses" value={courses.length} />
        <StatCard title="Overall" value={`${overall}%`} />
        <StatCard title="At risk" value={riskCount} />
      </div>

      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <Button
            key={f}
            size="sm"
            variant={filter === f ? "default" : "outline"}
            onClick={() => setFilter(f)}
          >
            {f}
          </Button>
        ))}
      </div>

      {visibleCourses.length === 0 ? (
        <p className="py-8 text-center text-muted-foreground">
          কোনো course নেই।{" "}
          <Link to="/add" className="font-medium text-primary underline">
            প্রথম course যোগ করো
          </Link>
        </p>
      ) : (
        <div className="space-y-3">
          {visibleCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </PageLayout>
  )
}
