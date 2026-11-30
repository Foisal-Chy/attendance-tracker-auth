import type { Course } from "@/types"

// আজকের তারিখ "YYYY-MM-DD" আকারে (নিজের timezone অনুযায়ী)
export function todayString(): string {
  const d = new Date()
  const mm = String(d.getMonth() + 1).padStart(2, "0")
  const dd = String(d.getDate()).padStart(2, "0")
  return `${d.getFullYear()}-${mm}-${dd}`
}

export function getStats(course: Course) {
  const total = course.records.length
  const present = course.records.filter((r) => r.present).length
  const percent = total === 0 ? 0 : Math.round((present / total) * 1000) / 10
  return { total, present, absent: total - present, percent }
}

// প্রয়োজনীয় % এর নিচে আছে কিনা (পূর্ণসংখ্যা দিয়ে তুলনা, তাই ভুল হয় না)
export function isAtRisk(course: Course): boolean {
  const { total, present } = getStats(course)
  return total > 0 && present * 100 < course.requiredPercent * total
}

export function getAdvice(course: Course): string {
  const { total, present } = getStats(course)
  const req = course.requiredPercent

  if (total === 0) return "এখনো কোনো ক্লাস যোগ করা হয়নি।"

  if (!isAtRisk(course)) {
    const canSkip = Math.floor((present * 100) / req - total)
    return `তুমি নিরাপদ আছো। আরও ${canSkip} টা ক্লাস মিস করলেও ${req}% থাকবে।`
  }

  if (req >= 100) return "১০০% উপস্থিতিতে আর পৌঁছানো সম্ভব না।"
  const need = Math.ceil((req * total - 100 * present) / (100 - req))
  return `ঝুঁকিতে আছো! টানা ${need} টা ক্লাস করলে ${req}% হবে।`
}
