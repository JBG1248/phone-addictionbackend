import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { AddictionLevel, DailyUsage } from "./types"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function generateId(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36)
}

export function formatDate(date: Date): string {
  return date.toISOString().split("T")[0]
}

export function getDayName(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString("en-US", { weekday: "short" })
}

export function calculateAddictionLevel(phoneHours: number, productiveHours: number): AddictionLevel {
  // If no data, return healthy
  if (phoneHours === 0 && productiveHours === 0) return "healthy"

  const ratio = productiveHours > 0 ? phoneHours / productiveHours : phoneHours

  // Danger: Phone time is more than 2x productive time, or more than 35 hours/week
  if (ratio > 2 || phoneHours > 35) return "danger"

  // Warning: Phone time is more than productive time, or more than 21 hours/week
  if (ratio > 1 || phoneHours > 21) return "warning"

  // Healthy: Phone time is less than or equal to productive time
  return "healthy"
}

export function getAddictionMessage(level: AddictionLevel): string {
  const messages = {
    healthy: "Great job! You're maintaining a healthy balance between screen time and productivity. Keep it up!",
    warning: "Your phone usage is creeping up. Consider setting boundaries and taking more screen-free breaks.",
    danger:
      "Alert! Your phone usage is significantly higher than productive activities. It's time to take action and reduce screen time.",
  }
  return messages[level]
}

export function exportToCSV(data: DailyUsage[]): string {
  const headers = ["Date", "Social Media (hours)", "Entertainment (hours)", "Productive (hours)", "Total Phone (hours)"]
  const rows = data.map((d) => [
    d.date,
    d.socialMedia.toString(),
    d.entertainment.toString(),
    d.productive.toString(),
    (d.socialMedia + d.entertainment).toString(),
  ])

  return [headers.join(","), ...rows.map((r) => r.join(","))].join("\n")
}

export function downloadFile(content: string, filename: string, type: string): void {
  const blob = new Blob([content], { type })
  const url = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}
