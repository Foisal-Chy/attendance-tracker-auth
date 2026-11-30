import { useState } from "react"
import type { FormEvent } from "react"
import { useNavigate, useParams, Link } from "react-router-dom"
import type { Course } from "@/types"
import { getAdvice, getStats, isAtRisk, todayString } from "@/lib/attendance"
import PageLayout from "@/components/PageLayout"
import FormField from "@/components/FormField"
import ProgressBar from "@/components/ProgressBar"
import AlertBox from "@/components/AlertBox"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

type CourseDetailProps = {
  courses: Course[]
  onUpdate: (course: Course) => void
  onDelete: (id: number) => void
}

export default function CourseDetail({ courses, onUpdate, onDelete }: CourseDetailProps) {
  const { id } = useParams() // URL-এর :id অংশ (সবসময় string)
  const navigate = useNavigate()
  const [date, setDate] = useState("")
  const [status, setStatus] = useState("present")
  const [error, setError] = useState("")

  const course = courses.find((c) => c.id === Number(id))

  if (!course) {
    return (
      <PageLayout title="Course not found">
        <p>এই course পাওয়া যায়নি।</p>
        <Link to="/" className="text-primary underline">
          Dashboard-এ ফিরে যাও
        </Link>
      </PageLayout>
    )
  }

  const handleAddRecord = (e: FormEvent) => {
    e.preventDefault()

    if (!date) return setError("তারিখ বেছে নাও")
    if (date > todayString()) return setError("ভবিষ্যতের তারিখ দেওয়া যাবে না")
    if (course.records.some((r) => r.date === date))
      return setError("এই তারিখের ক্লাস আগেই যোগ করা আছে")

    onUpdate({
      ...course,
      records: [...course.records, { id: Date.now(), date, present: status === "present" }],
    })
    setDate("")
    setError("")
  }

  const toggleRecord = (recordId: number) =>
    onUpdate({
      ...course,
      records: course.records.map((r) => (r.id === recordId ? { ...r, present: !r.present } : r)),
    })

  const deleteRecord = (recordId: number) =>
    onUpdate({ ...course, records: course.records.filter((r) => r.id !== recordId) })

  const handleDeleteCourse = () => {
    if (window.confirm(`"${course.name}" মুছে ফেলবে?`)) {
      onDelete(course.id)
      navigate("/")
    }
  }

  const { total, present, absent, percent } = getStats(course)
  const risk = isAtRisk(course)
  // নতুন তারিখ আগে দেখানোর জন্য sort
  const sortedRecords = [...course.records].sort((a, b) => b.date.localeCompare(a.date))

  return (
    <PageLayout title={`${course.code} – ${course.name}`}>
      <Card>
        <CardHeader>
          <CardTitle>
            উপস্থিতি: {percent}% (দরকার {course.requiredPercent}%)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ProgressBar value={percent} danger={risk} />
          <p className="text-sm">
            মোট {total} • উপস্থিত {present} • অনুপস্থিত {absent}
          </p>
          <AlertBox type={risk ? "warning" : "success"}>{getAdvice(course)}</AlertBox>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>ক্লাস যোগ করো</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAddRecord} noValidate className="space-y-3">
            <FormField label="Date" htmlFor="date" error={error}>
              <Input
                id="date"
                type="date"
                value={date}
                max={todayString()}
                onChange={(e) => setDate(e.target.value)}
              />
            </FormField>
            <div className="flex gap-2">
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="h-9 rounded-md border border-input bg-background px-2.5 text-sm"
              >
                <option value="present">Present</option>
                <option value="absent">Absent</option>
              </select>
              <Button type="submit">Add</Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>History</CardTitle>
        </CardHeader>
        <CardContent>
          {sortedRecords.length === 0 && (
            <p className="text-sm text-muted-foreground">এখনো কোনো ক্লাস নেই।</p>
          )}
          {sortedRecords.map((r) => (
            <div key={r.id} className="flex items-center justify-between gap-2">
              <span>
                {r.date}{" "}
                <span className={r.present ? "text-green-700" : "text-red-600"}>
                  {r.present ? "Present" : "Absent"}
                </span>
              </span>
              <div className="flex gap-2">
                <Button variant="outline" size="xs" onClick={() => toggleRecord(r.id)}>
                  Change
                </Button>
                <Button variant="destructive" size="xs" onClick={() => deleteRecord(r.id)}>
                  Delete
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="flex gap-2">
        <Button variant="outline" onClick={() => navigate("/")}>
          Back
        </Button>
        <Button variant="destructive" onClick={handleDeleteCourse}>
          Delete Course
        </Button>
      </div>
    </PageLayout>
  )
}
