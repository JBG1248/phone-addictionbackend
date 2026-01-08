"use client"
import type { User } from "@/lib/types"
import { useUsageData } from "@/hooks/use-usage-data"
import { exportToCSV, downloadFile } from "@/lib/utils"
import { DashboardHeader } from "./dashboard-header"
import { AddictionStatus } from "./addiction-status"
import { UsageForm } from "./usage-form"
import { WeeklyChart } from "./weekly-chart"
import { StatsCards } from "./stats-cards"
import { Button } from "@/components/ui/button"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { RotateCcw } from "lucide-react"

interface DashboardProps {
  user: User
  onLogout: () => void
}

export function Dashboard({ user, onLogout }: DashboardProps) {
  const { weeklyData, logUsage, resetWeeklyData, getStats, getAllData } = useUsageData(user.id)
  const stats = getStats()

  const handleExportCSV = () => {
    const allData = getAllData()
    const csv = exportToCSV(allData)
    downloadFile(csv, "phone-usage-data.csv", "text/csv")
  }

  const handleExportPDF = () => {
    // Generate a simple text-based report for PDF-like export
    const allData = getAllData()
    const report = `
PHONE ADDICTION REALITY CHECK - USAGE REPORT
Generated: ${new Date().toLocaleString()}
User: ${user.name} (${user.email})

=== WEEKLY SUMMARY ===
Total Phone Hours: ${stats.totalPhoneHours.toFixed(1)}h
Total Productive Hours: ${stats.totalProductiveHours.toFixed(1)}h
Addiction Level: ${stats.addictionLevel.toUpperCase()}

=== DAILY LOG ===
${allData
  .map(
    (d) => `
${d.date}
  Social Media: ${d.socialMedia}h
  Entertainment: ${d.entertainment}h
  Productive: ${d.productive}h
  Total Phone: ${(d.socialMedia + d.entertainment).toFixed(1)}h
`,
  )
  .join("\n")}

---
Stay mindful of your digital habits!
    `.trim()

    downloadFile(report, "phone-usage-report.txt", "text/plain")
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader user={user} onLogout={onLogout} onExportCSV={handleExportCSV} onExportPDF={handleExportPDF} />

      <main className="container mx-auto max-w-7xl px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Column - Main Content */}
          <div className="flex-1 space-y-6">
            <StatsCards stats={stats} />
            <WeeklyChart data={weeklyData} />

            <div className="flex justify-end">
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="outline" className="gap-2 bg-transparent">
                    <RotateCcw className="w-4 h-4" />
                    Reset Weekly Data
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Reset Weekly Data?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This will clear all your usage data from this week. This action cannot be undone.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={resetWeeklyData}>Reset Data</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </div>

          {/* Right Column - Sidebar */}
          <div className="w-full lg:w-80 space-y-6">
            <AddictionStatus
              level={stats.addictionLevel}
              totalPhoneHours={stats.totalPhoneHours}
              totalProductiveHours={stats.totalProductiveHours}
            />
            <UsageForm onSubmit={logUsage} />
          </div>
        </div>
      </main>
    </div>
  )
}
