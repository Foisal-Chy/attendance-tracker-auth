import { useState } from "react"
import { useNavigate } from "react-router-dom"
import PageLayout from "@/components/PageLayout"
import FormField from "@/components/FormField"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"

export default function AddCourse({ courses, onAdd }) {
  const navigate = useNavigate()
  // controlled inputs: প্রতিটা field-এর জন্য একটা state
  const [code, setCode] = useState("")
  const [name, setName] = useState("")
  const [required, setRequired] = useState("75")
  const [errors, setErrors] = useState({})
  const validate = () => {
    const newErrors = {}
    const trimmedCode = code.trim()
    const trimmedName = name.trim()
    if (!trimmedCode) newErrors.code = "Course code লিখতে হবে"
    else if (trimmedCode.length < 3) newErrors.code = "Code কমপক্ষে ৩ অক্ষরের হতে হবে"
    else if (courses.some((c) => c.code.toLowerCase() === trimmedCode.toLowerCase()))
      newErrors.code = "এই code আগেই যোগ করা আছে"
    if (!trimmedName) newErrors.name = "Course-এর নাম লিখতে হবে"
    else if (trimmedName.length < 2) newErrors.name = "নাম কমপক্ষে ২ অক্ষরের হতে হবে"
    const r = Number(required)
    if (!required) newErrors.required = "প্রয়োজনীয় % লিখতে হবে"
    else if (!Number.isInteger(r) || r < 1 || r > 100)
      newErrors.required = "১ থেকে ১০০ এর মধ্যে পূর্ণসংখ্যা দাও"
    return newErrors
  }
  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = validate()
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return // error থাকলে থামো
    const course = {
      id: Date.now(),
      code: code.trim().toUpperCase(),
      name: name.trim(),
      requiredPercent: Number(required),
      records: [],
    }
    onAdd(course)
    navigate(`/courses/${course.id}`)
  }

  return (
    <PageLayout title="Add New Course">
      <Card>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <FormField label="Course code" htmlFor="code" error={errors.code}>
              <Input
                id="code"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="e.g. CSE-2321"
              />
            </FormField>

            <FormField label="Course name" htmlFor="name" error={errors.name}>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Data Structures"
              />
            </FormField>

            <FormField label="Required attendance (%)" htmlFor="required" error={errors.required}>
              <Input
                id="required"
                type="number"
                value={required}
                onChange={(e) => setRequired(e.target.value)}
                placeholder="1 - 100"
              />
            </FormField>

            <div className="flex gap-2">
              <Button type="submit">Save Course</Button>
              <Button type="button" variant="outline" onClick={() => navigate("/")}>
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </PageLayout>
  )
}
