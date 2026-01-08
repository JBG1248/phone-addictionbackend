"use client"

import { useState, useEffect, useCallback } from "react"
import type { User } from "@/lib/types"
import { getCurrentUser, setCurrentUser, findUser, saveUser } from "@/lib/storage"
import { generateId as genId } from "@/lib/utils"

export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const currentUser = getCurrentUser()
    setUser(currentUser)
    setLoading(false)
  }, [])

  const login = useCallback((email: string, password: string): { success: boolean; error?: string } => {
    const existingUser = findUser(email)
    if (!existingUser) {
      return { success: false, error: "User not found" }
    }
    // In a real app, you'd verify the password hash
    setCurrentUser(existingUser)
    setUser(existingUser)
    return { success: true }
  }, [])

  const signup = useCallback((email: string, password: string, name: string): { success: boolean; error?: string } => {
    const existingUser = findUser(email)
    if (existingUser) {
      return { success: false, error: "User already exists" }
    }

    const newUser: User = {
      id: genId(),
      email,
      name,
      createdAt: new Date(),
    }

    saveUser(newUser)
    setCurrentUser(newUser)
    setUser(newUser)
    return { success: true }
  }, [])

  const logout = useCallback(() => {
    setCurrentUser(null)
    setUser(null)
  }, [])

  return { user, loading, login, signup, logout }
}
