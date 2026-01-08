import type { DailyUsage, User } from "./types"

const USERS_KEY = "phone_addiction_users"
const USAGE_KEY = "phone_addiction_usage"
const CURRENT_USER_KEY = "phone_addiction_current_user"

// User functions
export function getUsers(): User[] {
  if (typeof window === "undefined") return []
  const data = localStorage.getItem(USERS_KEY)
  return data ? JSON.parse(data) : []
}

export function saveUser(user: User): void {
  const users = getUsers()
  users.push(user)
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export function findUser(email: string): User | undefined {
  return getUsers().find((u) => u.email === email)
}

export function getCurrentUser(): User | null {
  if (typeof window === "undefined") return null
  const data = localStorage.getItem(CURRENT_USER_KEY)
  return data ? JSON.parse(data) : null
}

export function setCurrentUser(user: User | null): void {
  if (user) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user))
  } else {
    localStorage.removeItem(CURRENT_USER_KEY)
  }
}

// Usage functions
export function getUsageData(userId: string): DailyUsage[] {
  if (typeof window === "undefined") return []
  const data = localStorage.getItem(`${USAGE_KEY}_${userId}`)
  return data ? JSON.parse(data) : []
}

export function saveUsageData(userId: string, usage: DailyUsage): void {
  const existingData = getUsageData(userId)
  const existingIndex = existingData.findIndex((d) => d.date === usage.date)

  if (existingIndex >= 0) {
    existingData[existingIndex] = usage
  } else {
    existingData.push(usage)
  }

  localStorage.setItem(`${USAGE_KEY}_${userId}`, JSON.stringify(existingData))
}

export function resetWeeklyData(userId: string): void {
  const now = new Date()
  const weekStart = new Date(now)
  weekStart.setDate(now.getDate() - now.getDay())
  weekStart.setHours(0, 0, 0, 0)

  const data = getUsageData(userId)
  const filteredData = data.filter((d) => new Date(d.date) < weekStart)
  localStorage.setItem(`${USAGE_KEY}_${userId}`, JSON.stringify(filteredData))
}

export function getWeeklyData(userId: string): DailyUsage[] {
  const now = new Date()
  const weekStart = new Date(now)
  weekStart.setDate(now.getDate() - 6)
  weekStart.setHours(0, 0, 0, 0)

  const data = getUsageData(userId)
  return data.filter((d) => new Date(d.date) >= weekStart)
}
