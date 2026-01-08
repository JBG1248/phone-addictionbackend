export interface User {
  id: string
  email: string
  name: string
  createdAt: Date
}

export interface DailyUsage {
  id: string
  date: string
  socialMedia: number
  entertainment: number
  productive: number
  userId: string
}

export interface WeeklyStats {
  totalPhoneHours: number
  totalProductiveHours: number
  addictionLevel: "healthy" | "warning" | "danger"
  dailyData: DailyUsage[]
}

export type AddictionLevel = "healthy" | "warning" | "danger"
