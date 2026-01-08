"use client"

import { Card, CardContent } from "@/components/ui/card"
import type { WeeklyStats } from "@/lib/types"
import { Smartphone, Clock, Target, TrendingUp } from "lucide-react"

interface StatsCardsProps {
  stats: WeeklyStats
}

export function StatsCards({ stats }: StatsCardsProps) {
  const avgPhoneDaily = stats.dailyData.length > 0 ? (stats.totalPhoneHours / stats.dailyData.length).toFixed(1) : "0"

  const avgProductiveDaily =
    stats.dailyData.length > 0 ? (stats.totalProductiveHours / stats.dailyData.length).toFixed(1) : "0"

  const ratio = stats.totalProductiveHours > 0 ? (stats.totalPhoneHours / stats.totalProductiveHours).toFixed(2) : "∞"

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-chart-1/10 flex items-center justify-center">
              <Smartphone className="w-5 h-5 text-chart-1" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Total Phone</p>
              <p className="text-xl font-bold">{stats.totalPhoneHours.toFixed(1)}h</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-chart-3/10 flex items-center justify-center">
              <Target className="w-5 h-5 text-chart-3" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Productive</p>
              <p className="text-xl font-bold">{stats.totalProductiveHours.toFixed(1)}h</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-chart-4/10 flex items-center justify-center">
              <Clock className="w-5 h-5 text-chart-4" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Daily Avg</p>
              <p className="text-xl font-bold">{avgPhoneDaily}h</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-chart-5/10 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-chart-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Phone:Prod Ratio</p>
              <p className="text-xl font-bold">{ratio}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
