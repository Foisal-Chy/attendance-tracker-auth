export type AttendanceRecord = {
  id: number
  date: string // "2026-11-29" format
  present: boolean
}

export type Course = {
  id: number
  code: string
  name: string
  requiredPercent: number // কত % উপস্থিতি লাগবে
  records: AttendanceRecord[]
}
