"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { DailyUsage } from "@/lib/types"
import { getDayName } from "@/lib/utils"
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, CartesianGrid } from "recharts"
import { BarChart3 } from "lucide-react"

interface WeeklyChartProps {
  data: DailyUsage[]
}

export function WeeklyChart({ data }: WeeklyChartProps) {
  const chartData = data
    .map((d) => ({
      name: getDayName(d.date),
      "Social Media": d.socialMedia,
      Entertainment: d.entertainment,
      Productive: d.productive,
      "Phone Total": d.socialMedia + d.entertainment,
    }))
    .slice(-7)

  // Fill in missing days
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
  const today = new Date().getDay()
  const last7Days = []
  for (let i = 6; i >= 0; i--) {
    const dayIndex = (today - i + 7) % 7
    const dayName = days[dayIndex]
    const existingData = chartData.find((d) => d.name === dayName)
    last7Days.push(
      existingData || {
        name: dayName,
        "Social Media": 0,
        Entertainment: 0,
        Productive: 0,
        "Phone Total": 0,
      },
    )
  }

  return (
    <Card className="col-span-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BarChart3 className="w-5 h-5" />
          Weekly Overview
        </CardTitle>
        <CardDescription>Your phone usage vs productive time over the last 7 days</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={last7Days} margin={{ top: 20, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border/50" />
              <XAxis
                dataKey="name"
                tick={{ fill: "hsl(var(--muted-foreground))" }}
                axisLine={{ stroke: "hsl(var(--border))" }}
              />
              <YAxis
                tick={{ fill: "hsl(var(--muted-foreground))" }}
                axisLine={{ stroke: "hsl(var(--border))" }}
                label={{ value: "Hours", angle: -90, position: "insideLeft", fill: "hsl(var(--muted-foreground))" }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                  color: "hsl(var(--foreground))",
                }}
              />
              <Legend />
              <Bar dataKey="Social Media" stackId="phone" fill="hsl(var(--chart-1))" radius={[0, 0, 0, 0]} />
              <Bar dataKey="Entertainment" stackId="phone" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Productive" fill="hsl(var(--chart-3))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
