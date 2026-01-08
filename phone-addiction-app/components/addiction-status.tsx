"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { AddictionLevel } from "@/lib/types"
import { getAddictionMessage } from "@/lib/utils"
import { cn } from "@/lib/utils"
import { Activity, TrendingDown, TrendingUp, Minus } from "lucide-react"

interface AddictionStatusProps {
  level: AddictionLevel
  totalPhoneHours: number
  totalProductiveHours: number
}

export function AddictionStatus({ level, totalPhoneHours, totalProductiveHours }: AddictionStatusProps) {
  const statusConfig = {
    healthy: {
      emoji: "🟢",
      label: "Healthy Use",
      color: "text-success",
      bgColor: "bg-success/10",
      borderColor: "border-success/30",
      icon: TrendingDown,
    },
    warning: {
      emoji: "🟡",
      label: "Warning Zone",
      color: "text-warning",
      bgColor: "bg-warning/10",
      borderColor: "border-warning/30",
      icon: Minus,
    },
    danger: {
      emoji: "🔴",
      label: "Addiction Risk",
      color: "text-destructive",
      bgColor: "bg-destructive/10",
      borderColor: "border-destructive/30",
      icon: TrendingUp,
    },
  }

  const config = statusConfig[level]
  const StatusIcon = config.icon

  return (
    <Card className={cn("border-2", config.borderColor, config.bgColor)}>
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Activity className="w-5 h-5" />
          Addiction Level
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-4">
          <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center text-3xl", config.bgColor)}>
            {config.emoji}
          </div>
          <div>
            <p className={cn("text-xl font-bold", config.color)}>{config.label}</p>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <StatusIcon className="w-4 h-4" />
              <span>Based on your weekly data</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-2">
          <div className="p-3 rounded-lg bg-background/50">
            <p className="text-xs text-muted-foreground mb-1">Phone Time</p>
            <p className="text-lg font-semibold">{totalPhoneHours.toFixed(1)}h</p>
          </div>
          <div className="p-3 rounded-lg bg-background/50">
            <p className="text-xs text-muted-foreground mb-1">Productive</p>
            <p className="text-lg font-semibold">{totalProductiveHours.toFixed(1)}h</p>
          </div>
        </div>

        <p className="text-sm text-muted-foreground pt-2 border-t border-border/50">{getAddictionMessage(level)}</p>
      </CardContent>
    </Card>
  )
}
