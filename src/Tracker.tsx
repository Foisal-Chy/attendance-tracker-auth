import { useEffect, useState } from "react"
import { Routes, Route } from "react-router-dom"
import type { Course } from "@/types"
import { useAuth } from "@/context/auth"
import Dashboard from "@/pages/Dashboard"
import AddCourse from "@/pages/AddCourse"
import CourseDetail from "@/pages/CourseDetail"
import NotFound from "@/pages/NotFound"

export default function Tracker() {
  const { user } = useAuth()
  // প্রতিটা user-এর data আলাদা key-তে থাকে (uid দিয়ে)
  const storageKey = `attendance-tracker-${user?.uid}`

  const [courses, setCourses] = useState<Course[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(storageKey) || "[]")
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(courses))
  }, [courses, storageKey])

  const addCourse = (course: Course) => setCourses((prev) => [...prev, course])

  const updateCourse = (updated: Course) =>
    setCourses((prev) => prev.map((c) => (c.id === updated.id ? updated : c)))

  const deleteCourse = (id: number) =>
    setCourses((prev) => prev.filter((c) => c.id !== id))

  return (
    <Routes>
      <Route path="/" element={<Dashboard courses={courses} />} />
      <Route path="/add" element={<AddCourse courses={courses} onAdd={addCourse} />} />
      <Route
        path="/courses/:id"
        element={<CourseDetail courses={courses} onUpdate={updateCourse} onDelete={deleteCourse} />}
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
