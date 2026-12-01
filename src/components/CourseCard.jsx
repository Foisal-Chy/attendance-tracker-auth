import { Link } from "react-router-dom"
import { getStats, isAtRisk } from "@/lib/attendance"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import ProgressBar from "@/components/ProgressBar"

export default function CourseCard({ course }) {
  const { total, present, percent } = getStats(course)
  const risk = isAtRisk(course)

  return (
    <Link to={`/courses/${course.id}`}>
      <Card className="transition hover:ring-2 hover:ring-primary/30">
        <CardHeader>
          <CardTitle>
            {course.code} – {course.name}
          </CardTitle>
          <p className="text-sm text-muted-foreground">দরকার: {course.requiredPercent}%</p>
        </CardHeader>
        <CardContent>
          <ProgressBar value={percent} danger={risk} />
          <p className={`text-sm font-medium ${risk ? "text-red-600" : ""}`}>
            {present}/{total} ক্লাস • {percent}% {risk && "⚠️ ঝুঁকিতে"}
          </p>
        </CardContent>
      </Card>
    </Link>
  )
}
