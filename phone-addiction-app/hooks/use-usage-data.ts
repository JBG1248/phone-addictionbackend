"use client"

import { useState, useEffect, useCallback } from "react"
import type { DailyUsage, WeeklyStats } from "@/lib/types"
import { getWeeklyData, saveUsageData, resetWeeklyData as resetData, getUsageData } from "@/lib/storage"
import { calculateAddictionLevel, formatDate, generateId } from "@/lib/utils"

export function useUsageData(userId: string | null) {
  const [weeklyData, setWeeklyData] = useState<DailyUsage[]>([])
  const [loading, setLoading] = useState(true)

  const refreshData = useCallback(() => {
    if (!userId) {
      setWeeklyData([])
      setLoading(false)
      return
    }

    const data = getWeeklyData(userId)
    setWeeklyData(data)
    setLoading(false)
  }, [userId])

  useEffect(() => {
    refreshData()
  }, [refreshData])

  const logUsage = useCallback(
    (socialMedia: number, entertainment: number, productive: number) => {
      if (!userId) return

      const usage: DailyUsage = {
        id: generateId(),
        date: formatDate(new Date()),
        socialMedia,
        entertainment,
        productive,
        userId,
      }

      saveUsageData(userId, usage)
      refreshData()
    },
    [userId, refreshData],
  )

  const resetWeeklyData = useCallback(() => {
    if (!userId) return
    resetData(userId)
    refreshData()
  }, [userId, refreshData])

  const getStats = useCallback((): WeeklyStats => {
    const totalPhoneHours = weeklyData.reduce((sum, d) => sum + d.socialMedia + d.entertainment, 0)
    const totalProductiveHours = weeklyData.reduce((sum, d) => sum + d.productive, 0)

    return {
      totalPhoneHours,
      totalProductiveHours,
      addictionLevel: calculateAddictionLevel(totalPhoneHours, totalProductiveHours),
      dailyData: weeklyData,
    }
  }, [weeklyData])

  const getAllData = useCallback(() => {
    if (!userId) return []
    return getUsageData(userId)
  }, [userId])

  return {
    weeklyData,
    loading,
    logUsage,
    resetWeeklyData,
    getStats,
    getAllData,
    refreshData,
  }
}
