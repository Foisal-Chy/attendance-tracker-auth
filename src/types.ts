export type AttendanceRecord = {
  id: number
  date: string
  present: boolean
}

export type Course = {
  id: number
  code: string
  name: string
  requiredPercent: number 
  records: AttendanceRecord[]
}
